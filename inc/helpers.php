<?php
defined( 'ABSPATH' ) || exit;

function dbc_default_options() {
	return array(
		'staging_lock'  => 1,
		'preview_key'   => wp_generate_password( 20, false ),
		'header_id'     => 0,
		'footer_id'     => 0,
		'lead_email'    => get_option( 'admin_email' ),
		'company'       => 'DeviceBee Technologies',
		'phone'         => '+971 52 519 5366',
		'whatsapp'      => '971525195366',
		'email'         => 'info@devicebee.com',
		'street'        => 'Office 817, Building 5, Dubai Outsource City',
		'city'          => 'Dubai',
		'country'       => 'AE',
		'linkedin'      => 'https://www.linkedin.com/company/devicebee',
		'instagram'     => 'https://www.instagram.com/devicebee/',
		'facebook'      => 'https://www.facebook.com/devicebee',
		'x'             => 'https://x.com/devicebee',
		'show_whatsapp' => 1,
	);
}

function dbc_opt( $key, $default = '' ) {
	$opts = get_option( 'dbc_options', array() );
	$defs = dbc_default_options();
	if ( isset( $opts[ $key ] ) && '' !== $opts[ $key ] ) {
		return $opts[ $key ];
	}
	return isset( $defs[ $key ] ) ? $defs[ $key ] : $default;
}

function dbc_phone_link() {
	return 'tel:' . preg_replace( '/[^0-9+]/', '', dbc_opt( 'phone' ) );
}

/** Small inline SVG icon set used by PHP templates and widgets. */
function dbc_icon( $name, $size = 18 ) {
	$paths = array(
		'arrow'  => '<path d="M7 17 17 7M8 7h9v9"/>',
		'right'  => '<path d="M5 12h14M13 6l6 6-6 6"/>',
		'check'  => '<path d="M20 6 9 17l-5-5"/>',
		'phone'  => '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
		'mail'   => '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
		'pin'    => '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
		'menu'   => '<path d="M4 6h16M4 12h16M4 18h16"/>',
		'close'  => '<path d="M18 6 6 18M6 6l12 12"/>',
		'apple'  => '<path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-4zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z" fill="currentColor" stroke="none"/>',
		'play'   => '<path d="M4 3.5v17a1 1 0 0 0 1.5.9l15-8.5a1 1 0 0 0 0-1.8l-15-8.5A1 1 0 0 0 4 3.5z" fill="currentColor" stroke="none"/>',
		'globe'  => '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
		'whatsapp' => '<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7a11.8 11.8 0 0 0 5.7 1.4 11.8 11.8 0 0 0 8.4-20.2z" fill="currentColor" stroke="none"/>',
	);
	if ( ! isset( $paths[ $name ] ) ) {
		return '';
	}
	return '<svg class="dbc-ico" width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $paths[ $name ] . '</svg>';
}
