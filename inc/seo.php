<?php
/**
 * Structured data that complements Yoast SEO: local business details and project pages.
 */
defined( 'ABSPATH' ) || exit;

function dbc_business_schema() {
	$media = get_option( 'dbc_media', array() );
	$logo  = isset( $media['devicebee-logo'] ) ? $media['devicebee-logo']['url'] : '';
	$same  = array_values( array_filter( array( dbc_opt( 'linkedin' ), dbc_opt( 'instagram' ), dbc_opt( 'facebook' ), dbc_opt( 'x' ) ) ) );
	return array(
		'@context'     => 'https://schema.org',
		'@type'        => 'ProfessionalService',
		'@id'          => home_url( '/#business' ),
		'name'         => dbc_opt( 'company' ),
		'alternateName'=> 'DeviceBee',
		'url'          => home_url( '/' ),
		'logo'         => $logo,
		'image'        => $logo,
		'telephone'    => dbc_opt( 'phone' ),
		'email'        => dbc_opt( 'email' ),
		'priceRange'   => '$$',
		'address'      => array(
			'@type'           => 'PostalAddress',
			'streetAddress'   => dbc_opt( 'street' ),
			'addressLocality' => dbc_opt( 'city' ),
			'addressCountry'  => dbc_opt( 'country' ),
		),
		'areaServed'   => array(
			array( '@type' => 'City', 'name' => 'Dubai' ),
			array( '@type' => 'City', 'name' => 'Abu Dhabi' ),
			array( '@type' => 'City', 'name' => 'Sharjah' ),
			array( '@type' => 'Country', 'name' => 'United Arab Emirates' ),
		),
		'knowsAbout'   => array( 'Mobile app development', 'iOS app development', 'Android app development', 'Flutter', 'React Native', 'AI development', 'Generative AI', 'UI/UX design', 'Web development' ),
		'openingHoursSpecification' => array(
			'@type'     => 'OpeningHoursSpecification',
			'dayOfWeek' => array( 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday' ),
			'opens'     => '09:00',
			'closes'    => '18:00',
		),
		'sameAs'       => $same,
	);
}

add_action( 'wp_head', function () {
	$graph = array();
	if ( is_front_page() || is_page( array( 'contact-us', 'about-us' ) ) ) {
		$graph[] = dbc_business_schema();
	}
	$service = get_post_meta( get_queried_object_id(), '_dbc_service_schema', true );
	if ( is_page() && $service ) {
		$s = json_decode( $service, true );
		if ( is_array( $s ) ) {
			$graph[] = array(
				'@context'    => 'https://schema.org',
				'@type'       => 'Service',
				'name'        => $s['name'],
				'serviceType' => $s['type'],
				'description' => $s['description'],
				'provider'    => array( '@id' => home_url( '/#business' ), '@type' => 'ProfessionalService', 'name' => dbc_opt( 'company' ), 'url' => home_url( '/' ) ),
				'areaServed'  => array( '@type' => 'City', 'name' => $s['area'] ),
				'url'         => get_permalink(),
			);
		}
	}
	if ( is_singular( 'project' ) ) {
		$id = get_the_ID();
		$graph[] = array(
			'@context'    => 'https://schema.org',
			'@type'       => 'CreativeWork',
			'name'        => get_the_title( $id ),
			'description' => wp_strip_all_tags( get_the_excerpt( $id ) ),
			'image'       => get_the_post_thumbnail_url( $id, 'large' ),
			'url'         => get_permalink( $id ),
			'creator'     => array( '@type' => 'Organization', 'name' => dbc_opt( 'company' ), 'url' => home_url( '/' ) ),
		);
	}
	foreach ( $graph as $g ) {
		echo '<script type="application/ld+json">' . wp_json_encode( $g, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
	}
}, 20 );

/* Make the hero image the high-priority LCP image and never lazy-load it. */
add_filter( 'wp_get_attachment_image_attributes', function ( $attr, $attachment ) {
	$media = get_option( 'dbc_media', array() );
	$eager = array();
	foreach ( array( 'hero-phones', 'hero-ai' ) as $k ) {
		if ( isset( $media[ $k ] ) ) {
			$eager[] = (int) $media[ $k ]['id'];
		}
	}
	if ( in_array( (int) $attachment->ID, $eager, true ) ) {
		$attr['loading']       = 'eager';
		$attr['fetchpriority'] = 'high';
		$attr['decoding']      = 'async';
	}
	return $attr;
}, 20, 2 );
