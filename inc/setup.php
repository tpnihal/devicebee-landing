<?php
/**
 * One-click site setup (wp-admin > DeviceBee > Setup).
 * Imports media, global styles, header/footer, pages, menus and sample projects, and applies SEO and speed settings.
 * Safe to run again: existing projects are kept; pages are only replaced when "Overwrite pages" is ticked.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
	add_submenu_page( 'devicebee', __( 'Setup', 'devicebee' ), __( 'Setup', 'devicebee' ), 'manage_options', 'devicebee-setup', 'dbc_setup_screen' );
}, 20 );

function dbc_setup_screen() {
	$log = get_transient( 'dbc_setup_log' );
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'DeviceBee setup', 'devicebee' ); ?></h1>
		<p><?php esc_html_e( 'Installs the DeviceBee design: theme settings, Elementor global colors and fonts, header and footer, pages, menus, sample projects, SEO and speed settings.', 'devicebee' ); ?></p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="dbc_setup">
			<?php wp_nonce_field( 'dbc_setup' ); ?>
			<p><label><input type="checkbox" name="overwrite" value="1" id="dbc-overwrite"> <?php esc_html_e( 'Overwrite pages, header and footer with the DeviceBee versions (your Elementor edits to them will be replaced)', 'devicebee' ); ?></label></p>
			<?php submit_button( __( 'Run setup', 'devicebee' ), 'primary', 'submit', false, array( 'id' => 'dbc-run-setup' ) ); ?>
		</form>
		<?php if ( $log ) : ?>
			<h2><?php esc_html_e( 'Last run', 'devicebee' ); ?></h2>
			<pre id="dbc-setup-log" style="background:#fff;padding:12px;border:1px solid #ddd;max-height:420px;overflow:auto"><?php echo esc_html( implode( "\n", (array) $log ) ); ?></pre>
		<?php endif; ?>
	</div>
	<?php
}

add_action( 'admin_post_dbc_setup', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed' );
	}
	check_admin_referer( 'dbc_setup' );
	$overwrite = ! empty( $_REQUEST['overwrite'] );
	@set_time_limit( 300 ); // phpcs:ignore

	// Phase 1: theme and plugins. Elementor must be loaded before content can be imported, so redirect afterwards.
	if ( empty( $_REQUEST['phase2'] ) ) {
		$log = dbc_setup_phase_one();
		set_transient( 'dbc_setup_log', $log, DAY_IN_SECONDS );
		wp_safe_redirect( admin_url( 'admin-post.php?action=dbc_setup&phase2=1' . ( $overwrite ? '&overwrite=1' : '' ) . '&_wpnonce=' . wp_create_nonce( 'dbc_setup' ) ) );
		exit;
	}

	$log = (array) get_transient( 'dbc_setup_log' );
	if ( ! did_action( 'elementor/loaded' ) ) {
		$log[] = 'ERROR: Elementor is not active. Install Elementor and run setup again.';
		set_transient( 'dbc_setup_log', $log, DAY_IN_SECONDS );
		wp_safe_redirect( admin_url( 'admin.php?page=devicebee-setup&done=1' ) );
		exit;
	}
	try {
		$log = array_merge( $log, dbc_setup_phase_two( $overwrite ) );
	} catch ( \Throwable $e ) {
		$log[] = 'ERROR: ' . $e->getMessage() . ' @ ' . basename( $e->getFile() ) . ':' . $e->getLine();
	}
	set_transient( 'dbc_setup_log', $log, DAY_IN_SECONDS );
	wp_safe_redirect( admin_url( 'admin.php?page=devicebee-setup&done=1' ) );
	exit;
} );

function dbc_setup_phase_one() {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
	$log = array( 'Setup started ' . current_time( 'mysql' ) );

	if ( ! get_option( 'dbc_options' ) ) {
		update_option( 'dbc_options', dbc_default_options() );
	}

	$theme = wp_get_theme( 'hello-elementor' );
	if ( $theme->exists() ) {
		if ( get_stylesheet() !== 'hello-elementor' ) {
			switch_theme( 'hello-elementor' );
		}
		$log[] = 'Theme: Hello Elementor active';
	} else {
		$log[] = 'Theme: Hello Elementor is not installed (install it under Appearance > Themes)';
	}

	foreach ( array( 'elementor/elementor.php', 'wordpress-seo/wp-seo.php', 'litespeed-cache/litespeed-cache.php' ) as $p ) {
		if ( file_exists( WP_PLUGIN_DIR . '/' . $p ) ) {
			if ( ! is_plugin_active( $p ) ) {
				$r = activate_plugin( $p, '', false, true );
				$log[] = 'Plugin ' . dirname( $p ) . ': ' . ( is_wp_error( $r ) ? 'error ' . $r->get_error_message() : 'activated' );
			} else {
				$log[] = 'Plugin ' . dirname( $p ) . ': active';
			}
		} else {
			$log[] = 'Plugin ' . dirname( $p ) . ': not installed';
		}
	}
	update_option( 'elementor_onboarded', true );
	delete_transient( 'elementor_activation_redirect' );
	delete_transient( '_wpseo_activation_redirect' );
	update_option( 'wpseo_activation_redirect', false );
	return $log;
}

function dbc_data( $file ) {
	$path = DBC_DIR . 'data/' . $file;
	if ( ! file_exists( $path ) ) {
		return null;
	}
	return json_decode( file_get_contents( $path ), true ); // phpcs:ignore
}

function dbc_setup_phase_two( $overwrite ) {
	$log = array();

	/* ---------- General options ---------- */
	update_option( 'blogname', 'DeviceBee' );
	update_option( 'blogdescription', 'App Development Company in the UAE' );
	update_option( 'timezone_string', 'Asia/Dubai' );
	update_option( 'date_format', 'F j, Y' );
	update_option( 'permalink_structure', '/%postname%/' );
	update_option( 'blog_public', 0 ); // staging: discourage search engines until launch
	update_option( 'default_comment_status', 'closed' );
	update_option( 'default_ping_status', 'closed' );
	update_option( 'thumbnail_size_w', 400 );
	update_option( 'thumbnail_size_h', 300 );
	update_option( 'medium_size_w', 640 );
	update_option( 'medium_size_h', 0 );
	update_option( 'medium_large_size_w', 800 );
	update_option( 'large_size_w', 1200 );
	update_option( 'large_size_h', 0 );
	foreach ( array( 'hello-world' => 'post', 'sample-page' => 'page' ) as $slug => $type ) {
		$p = get_page_by_path( $slug, OBJECT, $type );
		if ( $p ) {
			wp_delete_post( $p->ID, true );
		}
	}
	$log[] = 'Options: permalinks, timezone, image sizes, comments off, search engines discouraged (staging)';

	/* ---------- Elementor settings ---------- */
	update_option( 'elementor_cpt_support', array( 'page', 'post', 'project' ) );
	update_option( 'elementor_disable_color_schemes', 'yes' );
	update_option( 'elementor_disable_typography_schemes', 'yes' );
	update_option( 'elementor_css_print_method', 'external' );
	update_option( 'elementor_font_display', 'swap' );
	update_option( 'elementor_local_google_fonts', '1' );
	update_option( 'elementor_load_fa4_shim', '' );
	update_option( 'elementor_google_font', '1' );
	update_option( 'elementor_unfiltered_files_upload', '' );
	foreach ( array( 'e_font_icon_svg', 'container', 'e_optimized_markup', 'additional_custom_breakpoints', 'e_lazyload', 'e_element_cache', 'e_local_google_fonts', 'e_dom_optimization', 'e_optimized_assets_loading', 'e_optimized_css_loading', 'nested-elements' ) as $exp ) {
		update_option( 'elementor_experiment-' . $exp, 'active' );
	}
	$log[] = 'Elementor: containers, inline SVG icons, optimized markup, local Google Fonts with swap';

	/* ---------- Media ---------- */
	$media = dbc_import_media( $log );

	/* ---------- Global kit (colors, fonts, buttons, layout) ---------- */
	dbc_setup_kit( $log );

	/* ---------- Projects ---------- */
	dbc_setup_projects( $media, $log, $overwrite );

	/* ---------- Header and footer templates ---------- */
	$opts = get_option( 'dbc_options', dbc_default_options() );
	foreach ( array( 'header' => 'Site Header', 'footer' => 'Site Footer' ) as $key => $title ) {
		$data = dbc_data( $key . '.json' );
		if ( ! $data ) {
			continue;
		}
		$tid = isset( $opts[ $key . '_id' ] ) ? (int) $opts[ $key . '_id' ] : 0;
		if ( $tid && 'elementor_library' === get_post_type( $tid ) && ! $overwrite ) {
			$log[] = ucfirst( $key ) . ': kept existing template #' . $tid;
			continue;
		}
		if ( ! $tid || 'elementor_library' !== get_post_type( $tid ) ) {
			$doc = \Elementor\Plugin::$instance->documents->create( 'section', array( 'post_title' => $title, 'post_status' => 'publish' ) );
			$tid = $doc->get_main_id();
		}
		dbc_save_elementor( $tid, dbc_tokens( $data, $media ), array() );
		$opts[ $key . '_id' ] = $tid;
		$log[] = ucfirst( $key ) . ': template #' . $tid . ' saved';
	}
	update_option( 'dbc_options', $opts );

	/* ---------- Pages ---------- */
	$pages = dbc_data( 'pages.json' );
	$ids   = array();
	foreach ( (array) $pages as $pg ) {
		$parent   = ! empty( $pg['parent'] ) && isset( $ids[ $pg['parent'] ] ) ? (int) $ids[ $pg['parent'] ] : 0;
		$path     = ( $parent ? $pg['parent'] . '/' : '' ) . $pg['slug'];
		$data     = dbc_data( 'page-' . $pg['slug'] . '.json' );
		$existing = get_page_by_path( $path, OBJECT, 'page' );
		// Pages that have no design yet are placeholders: never replace a page someone has since built.
		if ( $existing && ( ! $overwrite || ( ! $data && get_post_meta( $existing->ID, '_elementor_data', true ) ) ) ) {
			$ids[ $pg['slug'] ] = $existing->ID;
			$log[] = 'Page /' . $path . '/: kept';
			continue;
		}
		$id = $existing ? $existing->ID : wp_insert_post( array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_title'   => $pg['title'],
			'post_name'    => $pg['slug'],
			'post_parent'  => $parent,
			'post_content' => isset( $pg['content'] ) ? $pg['content'] : '',
			'menu_order'   => isset( $pg['order'] ) ? (int) $pg['order'] : 0,
		) );
		if ( is_wp_error( $id ) || ! $id ) {
			$log[] = 'Page /' . $pg['slug'] . '/: could not create';
			continue;
		}
		wp_update_post( array( 'ID' => $id, 'post_title' => $pg['title'], 'post_status' => 'publish' ) );
		update_post_meta( $id, '_wp_page_template', 'elementor_header_footer' );
		if ( $data ) {
			dbc_save_elementor( $id, dbc_tokens( $data, $media ), array( 'template' => 'elementor_header_footer' ) );
		}
		// Yoast SEO.
		update_post_meta( $id, '_yoast_wpseo_title', $pg['seo']['title'] );
		update_post_meta( $id, '_yoast_wpseo_metadesc', $pg['seo']['desc'] );
		update_post_meta( $id, '_yoast_wpseo_focuskw', $pg['seo']['keyword'] );
		if ( ! empty( $pg['image'] ) && isset( $media[ $pg['image'] ] ) ) {
			set_post_thumbnail( $id, $media[ $pg['image'] ]['id'] );
			update_post_meta( $id, '_yoast_wpseo_opengraph-image', $media[ $pg['image'] ]['url'] );
			update_post_meta( $id, '_yoast_wpseo_opengraph-image-id', $media[ $pg['image'] ]['id'] );
		}
		if ( ! empty( $pg['service'] ) ) {
			update_post_meta( $id, '_dbc_service_schema', wp_slash( wp_json_encode( $pg['service'] ) ) );
		}
		$ids[ $pg['slug'] ] = $id;
		$log[] = 'Page /' . $pg['slug'] . '/: saved (#' . $id . ')';
	}

	if ( isset( $ids['home'] ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $ids['home'] );
		$log[] = 'Front page: Home';
	}

	/* ---------- Menu ---------- */
	dbc_setup_menu( $ids, $log );

	/* ---------- SEO and cache plugins ---------- */
	dbc_setup_yoast( $media, $log );
	dbc_setup_litespeed( $log );

	/* ---------- Remove leftover files from the old static demo ---------- */
	foreach ( array( 'index.html', 'devicebee-logo.png', 'devicebee-logo-white.png', 'robots.txt', 'llms.txt' ) as $f ) {
		if ( file_exists( ABSPATH . $f ) && is_writable( ABSPATH . $f ) ) {
			wp_delete_file( ABSPATH . $f );
			$log[] = 'Removed old demo file ' . $f;
		}
	}
	$assets = ABSPATH . 'assets';
	if ( is_dir( $assets ) && glob( $assets . '/index-*.js' ) ) {
		foreach ( glob( $assets . '/*' ) as $f ) {
			wp_delete_file( $f );
		}
		@rmdir( $assets ); // phpcs:ignore
		$log[] = 'Removed old demo assets folder';
	}

	/* ---------- Caches ---------- */
	\Elementor\Plugin::$instance->files_manager->clear_cache();
	flush_rewrite_rules();
	do_action( 'litespeed_purge_all' );
	update_option( 'dbc_setup_done', DBC_VER );
	$log[] = 'Caches cleared. Setup finished ' . current_time( 'mysql' );
	return $log;
}

/** Replace {{img:key:url}} / "{{img:key:id}}" tokens in imported Elementor data. */
function dbc_tokens( $data, $media ) {
	$json = wp_json_encode( $data );
	$json = preg_replace_callback( '/"\{\{img:([a-z0-9\-]+):id\}\}"/', function ( $m ) use ( $media ) {
		return isset( $media[ $m[1] ] ) ? (string) (int) $media[ $m[1] ]['id'] : '""';
	}, $json );
	$json = preg_replace_callback( '/\{\{img:([a-z0-9\-]+):url\}\}/', function ( $m ) use ( $media ) {
		return isset( $media[ $m[1] ] ) ? str_replace( '/', '\/', $media[ $m[1] ]['url'] ) : '';
	}, $json );
	$json = str_replace( '{{home}}', str_replace( '/', '\/', untrailingslashit( home_url() ) ), $json );
	return json_decode( $json, true );
}

function dbc_save_elementor( $post_id, $elements, $args ) {
	$doc = \Elementor\Plugin::$instance->documents->get( $post_id, false );
	if ( $doc ) {
		$settings = array();
		if ( ! empty( $args['template'] ) ) {
			$settings['template'] = $args['template'];
		}
		$doc->save( array( 'elements' => $elements, 'settings' => $settings ) );
	} else {
		update_post_meta( $post_id, '_elementor_edit_mode', 'builder' );
		update_post_meta( $post_id, '_elementor_version', defined( 'ELEMENTOR_VERSION' ) ? ELEMENTOR_VERSION : '3.0.0' );
		update_post_meta( $post_id, '_elementor_data', wp_slash( wp_json_encode( $elements ) ) );
	}
	delete_post_meta( $post_id, '_elementor_element_cache' );
	if ( class_exists( '\Elementor\Core\Files\CSS\Post' ) ) {
		\Elementor\Core\Files\CSS\Post::create( $post_id )->update();
	}
}

function dbc_import_media( &$log ) {
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$media = get_option( 'dbc_media', array() );
	$list  = dbc_data( 'media.json' );
	$count = 0;
	foreach ( (array) $list as $key => $m ) {
		if ( isset( $media[ $key ] ) && get_post( $media[ $key ]['id'] ) ) {
			continue;
		}
		$src = DBC_DIR . 'assets/img/' . $m['file'];
		if ( ! file_exists( $src ) ) {
			continue;
		}
		$tmp = wp_tempnam( $m['file'] );
		copy( $src, $tmp );
		$id = media_handle_sideload( array( 'name' => $m['file'], 'tmp_name' => $tmp ), 0, $m['title'] );
		if ( is_wp_error( $id ) ) {
			$log[] = 'Media ' . $m['file'] . ': ' . $id->get_error_message();
			wp_delete_file( $tmp );
			continue;
		}
		update_post_meta( $id, '_wp_attachment_image_alt', $m['alt'] );
		$media[ $key ] = array( 'id' => $id, 'url' => wp_get_attachment_url( $id ) );
		$count++;
	}
	update_option( 'dbc_media', $media );
	if ( isset( $media['favicon'] ) ) {
		update_option( 'site_icon', $media['favicon']['id'] );
	}
	$log[] = 'Media: ' . $count . ' new images imported (' . count( $media ) . ' total)';
	return $media;
}

function dbc_setup_kit( &$log ) {
	$kits = \Elementor\Plugin::$instance->kits_manager;
	$kid  = $kits->get_active_id();
	if ( ! $kid || ! get_post( $kid ) ) {
		$kid = $kits->create_default();
		update_option( 'elementor_active_kit', $kid );
	}
	$kit_data = dbc_data( 'kit.json' );
	if ( $kit_data ) {
		$current = get_post_meta( $kid, '_elementor_page_settings', true );
		$current = is_array( $current ) ? $current : array();
		foreach ( array_keys( $current ) as $k ) {
			if ( false !== strpos( $k, '_typography_' ) || 0 === strpos( $k, 'link_' ) || 0 === strpos( $k, 'button_' ) ) {
				unset( $current[ $k ] ); // fonts come from the plugin's own two font files, not from Google Fonts
			}
		}
		update_post_meta( $kid, '_elementor_page_settings', array_merge( $current, $kit_data ) );
		delete_post_meta( $kid, '_elementor_css' );
		$log[] = 'Global kit #' . $kid . ': brand colors, buttons, 1280px container (Outfit + Inter are served by the plugin)';
	}
}

function dbc_setup_projects( $media, &$log, $overwrite = false ) {
	$data = dbc_data( 'projects.json' );
	if ( ! $data ) {
		return;
	}
	foreach ( $data['categories'] as $slug => $c ) {
		if ( ! term_exists( $slug, 'project_category' ) ) {
			wp_insert_term( $c['name'], 'project_category', array( 'slug' => $slug, 'description' => $c['description'] ) );
		}
	}
	$made = 0;
	foreach ( $data['projects'] as $i => $p ) {
		$old = get_page_by_path( $p['slug'], OBJECT, 'project' );
		if ( $old ) {
			// Existing project: content is never touched. With "Overwrite" the design fields are refreshed.
			if ( $overwrite ) {
				wp_update_post( array( 'ID' => $old->ID, 'menu_order' => $i ) );
				update_post_meta( $old->ID, '_dbc_featured', isset( $p['meta']['featured'] ) ? $p['meta']['featured'] : '' );
				if ( ! empty( $p['meta']['color'] ) ) {
					update_post_meta( $old->ID, '_dbc_color', $p['meta']['color'] );
				}
				if ( ! empty( $p['mockup'] ) && isset( $media[ $p['mockup'] ] ) ) {
					update_post_meta( $old->ID, '_dbc_mockup', $media[ $p['mockup'] ]['id'] );
				}
			}
			continue;
		}
		$id = wp_insert_post( array(
			'post_type'    => 'project',
			'post_status'  => 'publish',
			'post_title'   => $p['title'],
			'post_name'    => $p['slug'],
			'post_excerpt' => $p['excerpt'],
			'post_content' => $p['content'],
			'menu_order'   => $i,
		) );
		if ( is_wp_error( $id ) ) {
			continue;
		}
		wp_set_object_terms( $id, $p['categories'], 'project_category' );
		wp_set_object_terms( $id, $p['tech'], 'project_tech' );
		foreach ( $p['meta'] as $k => $v ) {
			update_post_meta( $id, '_dbc_' . $k, $v );
		}
		if ( isset( $media[ $p['image'] ] ) ) {
			set_post_thumbnail( $id, $media[ $p['image'] ]['id'] );
		}
		if ( ! empty( $p['mockup'] ) && isset( $media[ $p['mockup'] ] ) ) {
			update_post_meta( $id, '_dbc_mockup', $media[ $p['mockup'] ]['id'] );
		}
		$made++;
	}
	$log[] = 'Projects: ' . $made . ' sample projects added, ' . count( $data['categories'] ) . ' categories';
}

function dbc_setup_menu( $ids, &$log ) {
	$name = 'Main menu';
	$menu = wp_get_nav_menu_object( $name );
	if ( $menu ) {
		foreach ( (array) wp_get_nav_menu_items( $menu->term_id ) as $item ) {
			wp_delete_post( $item->ID, true );
		}
		$mid = $menu->term_id;
	} else {
		$mid = wp_create_nav_menu( $name );
	}
	$add = function ( $title, $slug, $parent = 0, $desc = '' ) use ( $mid, $ids ) {
		$args = array( 'menu-item-title' => $title, 'menu-item-status' => 'publish', 'menu-item-parent-id' => $parent, 'menu-item-description' => $desc );
		$slug = trim( $slug, '/' );
		if ( 'home' === $slug ) {
			$args['menu-item-url']  = home_url( '/' );
			$args['menu-item-type'] = 'custom';
		} elseif ( isset( $ids[ $slug ] ) ) {
			$args['menu-item-object']    = 'page';
			$args['menu-item-object-id'] = $ids[ $slug ];
			$args['menu-item-type']      = 'post_type';
		} else {
			$args['menu-item-url']  = home_url( '/' . $slug . '/' );
			$args['menu-item-type'] = 'custom';
		}
		return wp_update_nav_menu_item( $mid, 0, $args );
	};
	$add( 'Home', 'home' );
	$services = $add( 'Services', 'services' );
	$menu_data = dbc_data( 'menu.json' );
	foreach ( (array) ( $menu_data ? $menu_data['services'] : array() ) as $sv ) {
		$add( $sv['title'], $sv['slug'], $services, $sv['desc'] ); // the description shows under the title in the mega menu
	}
	$add( 'Portfolio', 'portfolio' );
	$add( 'About Us', 'about-us' );
	$add( 'Contact', 'contact-us' );
	$locs           = get_theme_mod( 'nav_menu_locations', array() );
	$locs['menu-1'] = $mid;
	set_theme_mod( 'nav_menu_locations', $locs );
	$log[] = 'Menu: Main menu with service sub-items assigned to the header';
}

function dbc_setup_yoast( $media, &$log ) {
	if ( ! defined( 'WPSEO_VERSION' ) ) {
		$log[] = 'Yoast SEO not active: skipped';
		return;
	}
	$t = get_option( 'wpseo_titles', array() );
	$t = is_array( $t ) ? $t : array();
	$t['separator']              = 'sc-pipe';
	$t['company_or_person']      = 'company';
	$t['company_name']           = 'DeviceBee';
	$t['website_name']           = 'DeviceBee';
	if ( isset( $media['devicebee-logo'] ) ) {
		$t['company_logo']    = $media['devicebee-logo']['url'];
		$t['company_logo_id'] = $media['devicebee-logo']['id'];
	}
	$t['title-project']          = '%%title%% | App Case Study %%sep%% DeviceBee';
	$t['metadesc-project']       = '%%excerpt%%';
	$t['title-tax-project_category'] = '%%term_title%% App Projects %%sep%% DeviceBee Portfolio';
	$t['noindex-tax-project_tech']   = true;
	$t['disable-author']         = true;
	$t['disable-date']           = true;
	$t['disable-attachment']     = true;
	$t['noindex-tax-post_format'] = true;
	update_option( 'wpseo_titles', $t );
	$s = get_option( 'wpseo_social', array() );
	$s = is_array( $s ) ? $s : array();
	$s['facebook_site'] = dbc_opt( 'facebook' );
	$s['other_social_urls'] = array_values( array_filter( array( dbc_opt( 'linkedin' ), dbc_opt( 'instagram' ) ) ) );
	update_option( 'wpseo_social', $s );
	$w = get_option( 'wpseo', array() );
	$w = is_array( $w ) ? $w : array();
	$w['show_onboarding_notice'] = false;
	$w['should_redirect_after_install_free'] = false;
	update_option( 'wpseo', $w );
	$log[] = 'Yoast SEO: organization, titles, project templates, archives cleaned up';
}

function dbc_setup_litespeed( &$log ) {
	if ( ! defined( 'LSCWP_V' ) ) {
		$log[] = 'LiteSpeed Cache not active: skipped';
		return;
	}
	$conf = array(
		'cache'                 => true,
		'cache-priv'            => true,
		'cache-browser'         => true,
		'cache-ttl_pub'         => 604800,
		'optm-css_min'          => true,
		'optm-js_min'           => true,
		'optm-html_min'         => true,
		'optm-qs_rm'            => true,
		'optm-emoji_rm'         => true,
		'optm-js_defer'         => 1,
		'optm-js_defer_exc'     => array( 'jquery.min.js', 'jquery.js' ),
		'optm-ggfonts_rm'       => false,
		'optm-css_font_display' => true,
		'media-lazy'            => false, // WordPress and Elementor already lazy-load below-the-fold images.
		'media-add_missing_sizes' => true,
	);
	foreach ( $conf as $k => $v ) {
		update_option( 'litespeed.conf.' . $k, $v );
	}
	$log[] = 'LiteSpeed Cache: page cache, browser cache, CSS/JS/HTML minify, deferred JS';
}
