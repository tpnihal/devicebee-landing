<?php
/**
 * Site header and footer: rendered from Elementor templates chosen in DeviceBee > Site settings,
 * with a lightweight built-in fallback. Works with the Hello Elementor theme (its own header/footer is turned off).
 */
defined( 'ABSPATH' ) || exit;

add_filter( 'hello_elementor_header_footer', '__return_false' );
add_filter( 'hello_elementor_page_title', '__return_false' );
add_filter( 'hello_elementor_description_meta_tag', '__return_false' );
add_filter( 'hello_elementor_enqueue_theme_style', '__return_false' ); // theme.css is not needed; reset.css stays.

function dbc_template_ready( $id ) {
	return $id && 'publish' === get_post_status( $id ) && did_action( 'elementor/loaded' );
}

add_action( 'wp_enqueue_scripts', function () {
	// v3 design system (header, footer, home, app bar) loads everywhere; the older inner-page styles only off the home page.
	$v = function ( $f ) { return DBC_VER . '.' . ( (int) @filemtime( DBC_DIR . $f ) % 100000 ); }; // phpcs:ignore
	wp_enqueue_style( 'db3', DBC_URL . 'assets/css/db3.css', wp_style_is( 'elementor-frontend', 'registered' ) ? array( 'elementor-frontend' ) : array(), $v( 'assets/css/db3.css' ) ); // after Elementor's base CSS so the design rules win
	wp_enqueue_script( 'db3', DBC_URL . 'assets/js/db3.js', array(), $v( 'assets/js/db3.js' ), array( 'strategy' => 'defer', 'in_footer' => true ) );
	if ( ! is_front_page() ) {
		wp_enqueue_style( 'devicebee', DBC_URL . 'assets/css/devicebee.css', array( 'db3' ), DBC_VER );
		wp_enqueue_script( 'devicebee', DBC_URL . 'assets/js/devicebee.js', array(), DBC_VER, array( 'strategy' => 'defer', 'in_footer' => true ) );
		wp_localize_script( 'devicebee', 'dbcData', array( 'ajax' => admin_url( 'admin-ajax.php' ) ) );
	}

	// Load the header/footer template CSS in <head> to avoid a flash of unstyled header.
	if ( did_action( 'elementor/loaded' ) && class_exists( '\Elementor\Core\Files\CSS\Post' ) ) {
		foreach ( array( dbc_opt( 'header_id' ), dbc_opt( 'footer_id' ) ) as $tid ) {
			if ( dbc_template_ready( $tid ) ) {
				\Elementor\Core\Files\CSS\Post::create( (int) $tid )->enqueue();
			}
		}
	}
}, 20 );

function dbc_render_template( $id ) {
	if ( ! dbc_template_ready( $id ) ) {
		return '';
	}
	return \Elementor\Plugin::instance()->frontend->get_builder_content_for_display( (int) $id, false );
}

// The two font files are needed for the first paint: fetch them early.
add_action( 'wp_head', function () {
	foreach ( array( 'outfit', 'inter' ) as $f ) {
		echo '<link rel="preload" href="' . esc_url( DBC_URL . 'assets/fonts/' . $f . '.woff2' ) . '" as="font" type="font/woff2" crossorigin>' . "\n";
	}
}, 1 );

add_action( 'wp_body_open', function () {
	echo '<a class="db-skip" href="#content">' . esc_html__( 'Skip to content', 'devicebee' ) . '</a>';
	$html = dbc_render_template( dbc_opt( 'header_id' ) );
	echo '<header id="site-header" class="db-header" role="banner">';
	if ( $html ) {
		echo $html; // phpcs:ignore
	} else {
		dbc_fallback_header();
	}
	echo '</header>';
}, 5 );

add_action( 'get_footer', function () {
	$html = dbc_render_template( dbc_opt( 'footer_id' ) );
	echo '<footer id="site-footer" class="db-footer" role="contentinfo">';
	if ( $html ) {
		echo $html; // phpcs:ignore
	} else {
		echo '<div class="dbc-wrap dbc-footer__fallback"><p>&copy; ' . esc_html( gmdate( 'Y' ) . ' ' . dbc_opt( 'company' ) ) . '</p></div>';
	}
	echo '</footer>';
	if ( dbc_opt( 'show_whatsapp', 1 ) && dbc_opt( 'whatsapp' ) ) {
		echo '<a class="db-wa" href="' . esc_url( 'https://wa.me/' . preg_replace( '/\D/', '', dbc_opt( 'whatsapp' ) ) ) . '" target="_blank" rel="noopener" aria-label="' . esc_attr__( 'Chat with DeviceBee on WhatsApp', 'devicebee' ) . '">' . dbc_icon( 'whatsapp', 28 ) . '</a>'; // phpcs:ignore
	}
} );

function dbc_fallback_header() {
	echo db_header_markup(); // phpcs:ignore
}

/** Navigation markup shared by the Nav Menu widget and the fallback header. */
function dbc_nav_markup( $menu_id = 0, $cta = array() ) {
	$args = array(
		'container'   => false,
		'menu_class'  => 'dbc-nav__list',
		'echo'        => false,
		'fallback_cb' => '__return_empty_string',
		'depth'       => 2,
	);
	if ( $menu_id ) {
		$args['menu'] = (int) $menu_id;
	} else {
		$args['theme_location'] = 'menu-1';
	}
	$menu = wp_nav_menu( $args );
	$uid  = 'dbc-nav-' . wp_unique_id();
	$out  = '<nav class="dbc-nav" aria-label="' . esc_attr__( 'Main', 'devicebee' ) . '">';
	$out .= '<button class="dbc-nav__toggle" type="button" aria-expanded="false" aria-controls="' . esc_attr( $uid ) . '"><span class="screen-reader-text">' . esc_html__( 'Menu', 'devicebee' ) . '</span>' . dbc_icon( 'menu', 24 ) . dbc_icon( 'close', 24 ) . '</button>';
	$out .= '<div class="dbc-nav__panel" id="' . esc_attr( $uid ) . '">' . $menu;
	if ( ! empty( $cta['text'] ) ) {
		$out .= '<a class="dbc-nav__cta" href="' . esc_url( $cta['url'] ) . '">' . esc_html( $cta['text'] ) . '</a>';
	}
	$out .= '</div></nav>';
	return $out;
}

/* Hello Elementor registers "menu-1"; make sure it exists even with another theme. */
add_action( 'after_setup_theme', function () {
	register_nav_menus( array( 'menu-1' => __( 'Header', 'devicebee' ) ) );
}, 20 );

add_action( 'elementor/page_templates/header-footer/before_content', function () {
	echo '<main id="content" class="dbc-main">';
} );
add_action( 'elementor/page_templates/header-footer/after_content', function () {
	echo '</main>';
} );
