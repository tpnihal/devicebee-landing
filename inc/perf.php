<?php
/**
 * Front-end weight trimming for PageSpeed.
 */
defined( 'ABSPATH' ) || exit;

// Emojis, oEmbed discovery and other head clutter.
add_action( 'init', function () {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
	remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
	remove_action( 'admin_print_styles', 'print_emoji_styles' );
	remove_filter( 'the_content_feed', 'wp_staticize_emoji' );
	remove_filter( 'comment_text_rss', 'wp_staticize_emoji' );
	remove_filter( 'wp_mail', 'wp_staticize_emoji_for_email' );
	add_filter( 'emoji_svg_url', '__return_false' );
	remove_action( 'wp_head', 'wp_oembed_add_discovery_links' );
	remove_action( 'wp_head', 'wp_generator' );
	remove_action( 'wp_head', 'wlwmanifest_link' );
	remove_action( 'wp_head', 'rsd_link' );
	remove_action( 'wp_head', 'wp_shortlink_wp_head' );
	remove_action( 'wp_head', 'feed_links_extra', 3 );
} );

// Block editor styles are not used on Elementor pages.
add_action( 'wp_enqueue_scripts', function () {
	if ( is_admin() ) {
		return;
	}
	foreach ( array( 'wp-block-library', 'wp-block-library-theme', 'global-styles', 'classic-theme-styles', 'hello-elementor-header-footer' ) as $h ) {
		wp_dequeue_style( $h );
	}
	if ( ! is_user_logged_in() ) {
		wp_dequeue_style( 'dashicons' );
	}
}, 100 );
add_filter( 'should_load_separate_core_block_assets', '__return_true' );
remove_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
remove_action( 'wp_body_open', 'wp_global_styles_render_svg_filters' );

// jQuery Migrate is not needed by Elementor 3.x on the front end.
add_action( 'wp_default_scripts', function ( $scripts ) {
	if ( ! is_admin() && isset( $scripts->registered['jquery'] ) ) {
		$scripts->registered['jquery']->deps = array_diff( $scripts->registered['jquery']->deps, array( 'jquery-migrate' ) );
	}
} );

// Heartbeat only where it is needed.
add_action( 'init', function () {
	if ( ! is_admin() ) {
		wp_deregister_script( 'heartbeat' );
	}
}, 1 );

// Fewer revisions keep the database small.
if ( ! defined( 'WP_POST_REVISIONS' ) ) {
	define( 'WP_POST_REVISIONS', 10 );
}

// WordPress prints its block "global styles" in the footer as well when block assets are split; Elementor pages do not use them.
remove_action( 'wp_footer', 'wp_enqueue_global_styles', 1 );

// Visitors: load every script with "defer" so nothing blocks the first paint. Editors and the Elementor editor are left alone.
add_filter( 'script_loader_tag', function ( $tag, $handle, $src ) {
	if ( is_admin() || is_user_logged_in() || isset( $_GET['elementor-preview'] ) || ! $src ) { // phpcs:ignore
		return $tag;
	}
	if ( false !== strpos( $tag, ' defer' ) || false !== strpos( $tag, ' async' ) || false !== strpos( $tag, 'type="module"' ) ) {
		return $tag;
	}
	return str_replace( ' src=', ' defer src=', $tag );
}, 20, 3 );

// Two tiny inline scripts expect their library to be loaded already, which is no longer true once scripts are deferred.
add_action( 'wp_enqueue_scripts', function () {
	if ( is_admin() || is_user_logged_in() || isset( $_GET['elementor-preview'] ) ) { // phpcs:ignore
		return;
	}
	$s = wp_scripts();
	if ( isset( $s->registered['jquery-ui-core'] ) ) {
		unset( $s->registered['jquery-ui-core']->extra['before'] );
		wp_register_script( 'dbc-ui-compat', DBC_URL . 'assets/js/ui-compat.js', array( 'jquery' ), DBC_VER, true );
		$s->registered['jquery-ui-core']->deps[] = 'dbc-ui-compat';
	}
	if ( isset( $s->registered['wp-i18n'] ) && ! is_rtl() ) {
		unset( $s->registered['wp-i18n']->extra['after'] ); // only sets the text direction to "ltr", which is the default
	}
}, 999 );
