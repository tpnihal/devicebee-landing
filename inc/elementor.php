<?php
/**
 * Elementor integration: DeviceBee widget category and widgets.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'elementor/elements/categories_registered', function ( $manager ) {
	$manager->add_category( 'devicebee', array( 'title' => 'DeviceBee', 'icon' => 'eicon-device-mobile' ) );
} );

add_action( 'elementor/widgets/register', function ( $widgets ) {
	require_once DBC_DIR . 'inc/widgets/class-nav-menu.php';
	require_once DBC_DIR . 'inc/widgets/class-projects-grid.php';
	require_once DBC_DIR . 'inc/widgets/class-faq.php';
	require_once DBC_DIR . 'inc/widgets/class-contact-form.php';
	require_once DBC_DIR . 'inc/widgets/class-marquee.php';
	require_once DBC_DIR . 'inc/widgets/class-v3.php';
	foreach ( array( 'Header', 'Showcase', 'Steps', 'Stats', 'Logos', 'Orbit', 'Services', 'Projects_Rail', 'Icon_Tile' ) as $c ) {
		$class = '\\DeviceBee\\Widgets\\' . $c;
		$widgets->register( new $class() );
	}
	$widgets->register( new \DeviceBee\Widgets\Nav_Menu() );
	$widgets->register( new \DeviceBee\Widgets\Projects_Grid() );
	$widgets->register( new \DeviceBee\Widgets\FAQ() );
	$widgets->register( new \DeviceBee\Widgets\Contact_Form() );
	$widgets->register( new \DeviceBee\Widgets\Marquee() );
} );

// Let Elementor edit projects too (optional per project).
add_filter( 'option_elementor_cpt_support', function ( $types ) {
	$types = is_array( $types ) ? $types : array( 'page', 'post' );
	if ( ! in_array( 'project', $types, true ) ) {
		$types[] = 'project';
	}
	return $types;
} );
