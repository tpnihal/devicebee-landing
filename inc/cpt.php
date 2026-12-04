<?php
/**
 * Projects (portfolio) post type, its categories and technologies, and the project details box.
 */
defined( 'ABSPATH' ) || exit;

function dbc_project_fields() {
	return array(
		'client'    => array( 'label' => __( 'Client', 'devicebee' ), 'type' => 'text' ),
		'location'  => array( 'label' => __( 'Location / market', 'devicebee' ), 'type' => 'text', 'placeholder' => 'Dubai, UAE' ),
		'platforms' => array( 'label' => __( 'Platforms', 'devicebee' ), 'type' => 'text', 'placeholder' => 'iOS, Android, Web' ),
		'year'      => array( 'label' => __( 'Launch year', 'devicebee' ), 'type' => 'text' ),
		'services'  => array( 'label' => __( 'Services delivered', 'devicebee' ), 'type' => 'text', 'placeholder' => 'UI/UX, Mobile app, Admin dashboard' ),
		'features'  => array( 'label' => __( 'Key features (one per line)', 'devicebee' ), 'type' => 'textarea' ),
		'stats'     => array( 'label' => __( 'Results (one per line, value|label, e.g. 1M+|Downloads)', 'devicebee' ), 'type' => 'textarea' ),
		'appstore'  => array( 'label' => __( 'App Store URL', 'devicebee' ), 'type' => 'url' ),
		'playstore' => array( 'label' => __( 'Google Play URL', 'devicebee' ), 'type' => 'url' ),
		'website'   => array( 'label' => __( 'Website URL', 'devicebee' ), 'type' => 'url' ),
		'mockup'    => array( 'label' => __( 'App mockup image (transparent PNG/WebP of the phone screens, shown on the coloured cards)', 'devicebee' ), 'type' => 'image' ),
		'color'     => array( 'label' => __( 'Card colour', 'devicebee' ), 'type' => 'color' ),
		'featured'  => array( 'label' => __( 'Feature this project on the home and service pages', 'devicebee' ), 'type' => 'checkbox' ),
	);
}

function dbc_register_content_types() {
	register_post_type( 'project', array(
		'labels'        => array(
			'name'               => __( 'Projects', 'devicebee' ),
			'singular_name'      => __( 'Project', 'devicebee' ),
			'add_new'            => __( 'Add Project', 'devicebee' ),
			'add_new_item'       => __( 'Add New Project', 'devicebee' ),
			'edit_item'          => __( 'Edit Project', 'devicebee' ),
			'new_item'           => __( 'New Project', 'devicebee' ),
			'view_item'          => __( 'View Project', 'devicebee' ),
			'search_items'       => __( 'Search Projects', 'devicebee' ),
			'not_found'          => __( 'No projects found', 'devicebee' ),
			'all_items'          => __( 'All Projects', 'devicebee' ),
			'featured_image'     => __( 'Project cover image', 'devicebee' ),
			'set_featured_image' => __( 'Set cover image', 'devicebee' ),
			'menu_name'          => __( 'Projects', 'devicebee' ),
		),
		'public'        => true,
		'has_archive'   => false, // The /projects/ page is an Elementor page with the Projects Grid widget.
		'rewrite'       => array( 'slug' => 'project', 'with_front' => false ),
		'menu_icon'     => 'dashicons-portfolio',
		'menu_position' => 21,
		'show_in_rest'  => true,
		'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'revisions', 'page-attributes', 'custom-fields' ),
	) );

	register_taxonomy( 'project_category', 'project', array(
		'labels'            => array(
			'name'          => __( 'Project Categories', 'devicebee' ),
			'singular_name' => __( 'Project Category', 'devicebee' ),
			'menu_name'     => __( 'Categories', 'devicebee' ),
			'add_new_item'  => __( 'Add New Category', 'devicebee' ),
		),
		'hierarchical'      => true,
		'public'            => true,
		'show_admin_column' => true,
		'show_in_rest'      => true,
		'rewrite'           => array( 'slug' => 'portfolio/category', 'with_front' => false ),
	) );

	register_taxonomy( 'project_tech', 'project', array(
		'labels'            => array(
			'name'          => __( 'Technologies', 'devicebee' ),
			'singular_name' => __( 'Technology', 'devicebee' ),
			'menu_name'     => __( 'Technologies', 'devicebee' ),
			'add_new_item'  => __( 'Add New Technology', 'devicebee' ),
		),
		'hierarchical'      => false,
		'public'            => true,
		'publicly_queryable'=> false,
		'show_admin_column' => true,
		'show_in_rest'      => true,
		'rewrite'           => false,
	) );

	foreach ( dbc_project_fields() as $key => $f ) {
		register_post_meta( 'project', '_dbc_' . $key, array(
			'type'          => 'string',
			'single'        => true,
			'show_in_rest'  => true,
			'auth_callback' => function () { return current_user_can( 'edit_posts' ); },
		) );
	}
}
add_action( 'init', 'dbc_register_content_types' );

/* ---------- Project details meta box ---------- */

add_action( 'add_meta_boxes', function () {
	add_meta_box( 'dbc_project_details', __( 'Project details', 'devicebee' ), 'dbc_project_box', 'project', 'normal', 'high' );
} );

function dbc_project_box( $post ) {
	wp_nonce_field( 'dbc_project_save', 'dbc_project_nonce' );
	echo '<style>.dbc-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 20px}.dbc-fields p{margin:0}.dbc-fields .wide{grid-column:1/-1}.dbc-fields label{display:block;font-weight:600;margin-bottom:4px}.dbc-fields input[type=text],.dbc-fields input[type=url],.dbc-fields textarea{width:100%}</style>';
	echo '<p class="description" style="margin-bottom:12px">' . esc_html__( 'Short summary goes in the Excerpt box. Cover image is the Featured image. Use Categories to group projects for the filters on the Projects page.', 'devicebee' ) . '</p>';
	echo '<div class="dbc-fields">';
	foreach ( dbc_project_fields() as $key => $f ) {
		$val  = get_post_meta( $post->ID, '_dbc_' . $key, true );
		$id   = 'dbc_' . $key;
		$wide = in_array( $f['type'], array( 'textarea', 'checkbox', 'image' ), true ) ? ' class="wide"' : '';
		echo '<p' . $wide . '>';
		if ( 'image' === $f['type'] ) {
			$src = $val ? wp_get_attachment_image_url( (int) $val, 'thumbnail' ) : '';
			echo '<label>' . esc_html( $f['label'] ) . '</label><input type="hidden" id="' . esc_attr( $id ) . '" name="' . esc_attr( $id ) . '" value="' . esc_attr( $val ) . '">';
			echo '<img class="dbc-pick-prev" src="' . esc_url( $src ) . '" alt="" style="max-height:90px;vertical-align:middle;margin-right:10px;' . ( $src ? '' : 'display:none' ) . '">';
			echo '<button type="button" class="button dbc-pick" data-target="' . esc_attr( $id ) . '">' . esc_html__( 'Choose image', 'devicebee' ) . '</button> <button type="button" class="button-link dbc-pick-clear" data-target="' . esc_attr( $id ) . '">' . esc_html__( 'Remove', 'devicebee' ) . '</button>';
		} elseif ( 'color' === $f['type'] ) {
			echo '<label for="' . esc_attr( $id ) . '">' . esc_html( $f['label'] ) . '</label><input type="color" id="' . esc_attr( $id ) . '" name="' . esc_attr( $id ) . '" value="' . esc_attr( $val ? $val : '#1e7bff' ) . '">';
		} elseif ( 'checkbox' === $f['type'] ) {
			echo '<label><input type="checkbox" name="' . esc_attr( $id ) . '" value="1" ' . checked( $val, '1', false ) . '> ' . esc_html( $f['label'] ) . '</label>';
		} elseif ( 'textarea' === $f['type'] ) {
			echo '<label for="' . esc_attr( $id ) . '">' . esc_html( $f['label'] ) . '</label><textarea rows="5" id="' . esc_attr( $id ) . '" name="' . esc_attr( $id ) . '">' . esc_textarea( $val ) . '</textarea>';
		} else {
			$ph = isset( $f['placeholder'] ) ? $f['placeholder'] : '';
			echo '<label for="' . esc_attr( $id ) . '">' . esc_html( $f['label'] ) . '</label><input type="' . esc_attr( $f['type'] ) . '" id="' . esc_attr( $id ) . '" name="' . esc_attr( $id ) . '" value="' . esc_attr( $val ) . '" placeholder="' . esc_attr( $ph ) . '">';
		}
		echo '</p>';
	}
	echo '</div>';
	wp_enqueue_media();
	?>
	<script>
	jQuery(function($){
		$('.dbc-pick').on('click',function(e){e.preventDefault();var b=$(this),f=wp.media({title:'App mockup',multiple:false,library:{type:'image'}});
			f.on('select',function(){var a=f.state().get('selection').first().toJSON();$('#'+b.data('target')).val(a.id);b.siblings('.dbc-pick-prev').attr('src',(a.sizes&&a.sizes.thumbnail?a.sizes.thumbnail.url:a.url)).show();});f.open();});
		$('.dbc-pick-clear').on('click',function(e){e.preventDefault();$('#'+$(this).data('target')).val('');$(this).siblings('.dbc-pick-prev').hide();});
	});
	</script>
	<?php
}

add_action( 'save_post_project', function ( $post_id ) {
	if ( ! isset( $_POST['dbc_project_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['dbc_project_nonce'] ), 'dbc_project_save' ) ) {
		return;
	}
	if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	foreach ( dbc_project_fields() as $key => $f ) {
		$name = 'dbc_' . $key;
		$raw  = isset( $_POST[ $name ] ) ? wp_unslash( $_POST[ $name ] ) : '';
		switch ( $f['type'] ) {
			case 'url':
				$val = esc_url_raw( $raw );
				break;
			case 'textarea':
				$val = sanitize_textarea_field( $raw );
				break;
			case 'checkbox':
				$val = $raw ? '1' : '';
				break;
			case 'image':
				$val = $raw ? (string) absint( $raw ) : '';
				break;
			case 'color':
				$val = (string) sanitize_hex_color( $raw );
				break;
			default:
				$val = sanitize_text_field( $raw );
		}
		update_post_meta( $post_id, '_' . $name, $val );
	}
} );

/* ---------- Admin list columns ---------- */

add_filter( 'manage_project_posts_columns', function ( $cols ) {
	$new = array();
	foreach ( $cols as $k => $v ) {
		if ( 'title' === $k ) {
			$new['dbc_thumb'] = __( 'Cover', 'devicebee' );
		}
		$new[ $k ] = $v;
		if ( 'title' === $k ) {
			$new['dbc_featured'] = __( 'Featured', 'devicebee' );
		}
	}
	return $new;
} );

add_action( 'manage_project_posts_custom_column', function ( $col, $post_id ) {
	if ( 'dbc_thumb' === $col ) {
		echo get_the_post_thumbnail( $post_id, array( 72, 48 ), array( 'style' => 'width:72px;height:48px;object-fit:cover;border-radius:6px' ) );
	}
	if ( 'dbc_featured' === $col ) {
		echo get_post_meta( $post_id, '_dbc_featured', true ) ? '&#9733;' : '&mdash;';
	}
}, 10, 2 );

/* ---------- Helpers used by the templates and the Projects Grid widget ---------- */

function dbc_project_stats( $post_id ) {
	$out = array();
	foreach ( preg_split( '/\r\n|\n/', (string) get_post_meta( $post_id, '_dbc_stats', true ) ) as $line ) {
		$parts = array_map( 'trim', explode( '|', $line ) );
		if ( count( $parts ) >= 2 && '' !== $parts[0] ) {
			$out[] = array( $parts[0], $parts[1] );
		}
	}
	return $out;
}

function dbc_project_lines( $post_id, $key ) {
	return array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\n/', (string) get_post_meta( $post_id, '_dbc_' . $key, true ) ) ) ) );
}

function dbc_project_card( $post_id, $heading = 'h3' ) {
	$terms  = get_the_terms( $post_id, 'project_category' );
	$slugs  = $terms && ! is_wp_error( $terms ) ? wp_list_pluck( $terms, 'slug' ) : array();
	$label  = $terms && ! is_wp_error( $terms ) ? $terms[0]->name : '';
	$url    = get_permalink( $post_id );
	$title  = get_the_title( $post_id );
	$excerpt = get_the_excerpt( $post_id );
	$stats  = array_slice( dbc_project_stats( $post_id ), 0, 3 );
	$heading = in_array( $heading, array( 'h2', 'h3', 'h4' ), true ) ? $heading : 'h3';

	ob_start();
	?>
	<article class="dbc-pcard" data-cats="<?php echo esc_attr( implode( ' ', $slugs ) ); ?>">
		<a class="dbc-pcard__media" href="<?php echo esc_url( $url ); ?>" tabindex="-1" aria-hidden="true">
			<?php
			if ( has_post_thumbnail( $post_id ) ) {
				echo get_the_post_thumbnail( $post_id, 'medium_large', array( 'loading' => 'lazy', 'decoding' => 'async', 'sizes' => '(max-width: 767px) 100vw, 400px' ) );
			}
			?>
		</a>
		<div class="dbc-pcard__body">
			<?php if ( $label ) : ?><span class="dbc-chip"><?php echo esc_html( $label ); ?></span><?php endif; ?>
			<<?php echo $heading; ?> class="dbc-pcard__title"><a href="<?php echo esc_url( $url ); ?>"><?php echo esc_html( $title ); ?></a></<?php echo $heading; ?>>
			<?php if ( $excerpt ) : ?><p class="dbc-pcard__text"><?php echo esc_html( wp_trim_words( $excerpt, 22 ) ); ?></p><?php endif; ?>
			<?php if ( $stats ) : ?>
				<dl class="dbc-pcard__stats">
					<?php foreach ( $stats as $s ) : ?>
						<div><dt><?php echo esc_html( $s[1] ); ?></dt><dd><?php echo esc_html( $s[0] ); ?></dd></div>
					<?php endforeach; ?>
				</dl>
			<?php endif; ?>
			<a class="dbc-pcard__link" href="<?php echo esc_url( $url ); ?>"><?php esc_html_e( 'View case study', 'devicebee' ); ?> <?php echo dbc_icon( 'right', 16 ); // phpcs:ignore ?></a>
		</div>
	</article>
	<?php
	return ob_get_clean();
}

/* ---------- Front-end templates for single projects and project categories ---------- */

add_filter( 'template_include', function ( $template ) {
	if ( is_singular( 'project' ) ) {
		$doc = get_post_meta( get_the_ID(), '_elementor_edit_mode', true );
		if ( 'builder' !== $doc ) {
			return DBC_DIR . 'templates/single-project.php';
		}
	}
	if ( is_tax( 'project_category' ) ) {
		return DBC_DIR . 'templates/taxonomy-project-category.php';
	}
	return $template;
}, 99 );
