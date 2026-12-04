<?php
/**
 * Enquiries: stores contact form submissions in wp-admin and emails them.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
	register_post_type( 'dbc_lead', array(
		'labels'          => array(
			'name'          => __( 'Enquiries', 'devicebee' ),
			'singular_name' => __( 'Enquiry', 'devicebee' ),
			'all_items'     => __( 'All Enquiries', 'devicebee' ),
			'edit_item'     => __( 'Enquiry', 'devicebee' ),
			'menu_name'     => __( 'Enquiries', 'devicebee' ),
		),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'menu_icon'       => 'dashicons-email-alt',
		'menu_position'   => 22,
		'supports'        => array( 'title' ),
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap'    => true,
	) );
} );

function dbc_lead_fields() {
	return array(
		'name'    => __( 'Name', 'devicebee' ),
		'email'   => __( 'Email', 'devicebee' ),
		'phone'   => __( 'Phone', 'devicebee' ),
		'company' => __( 'Company', 'devicebee' ),
		'service' => __( 'Service', 'devicebee' ),
		'budget'  => __( 'Budget', 'devicebee' ),
		'message' => __( 'Message', 'devicebee' ),
		'page'    => __( 'Sent from', 'devicebee' ),
	);
}

add_action( 'add_meta_boxes', function () {
	add_meta_box( 'dbc_lead_details', __( 'Enquiry details', 'devicebee' ), function ( $post ) {
		echo '<table class="widefat striped"><tbody>';
		foreach ( dbc_lead_fields() as $key => $label ) {
			$val = get_post_meta( $post->ID, '_lead_' . $key, true );
			if ( 'email' === $key && $val ) {
				$val = '<a href="mailto:' . esc_attr( $val ) . '">' . esc_html( $val ) . '</a>';
			} elseif ( 'page' === $key && $val ) {
				$val = '<a href="' . esc_url( $val ) . '" target="_blank" rel="noopener">' . esc_html( $val ) . '</a>';
			} else {
				$val = nl2br( esc_html( $val ) );
			}
			echo '<tr><th style="width:140px">' . esc_html( $label ) . '</th><td>' . $val . '</td></tr>'; // phpcs:ignore
		}
		echo '</tbody></table>';
	}, 'dbc_lead', 'normal', 'high' );
} );

add_filter( 'manage_dbc_lead_posts_columns', function ( $cols ) {
	return array(
		'cb'           => $cols['cb'],
		'title'        => __( 'Name', 'devicebee' ),
		'dbc_email'    => __( 'Email', 'devicebee' ),
		'dbc_phone'    => __( 'Phone', 'devicebee' ),
		'dbc_service'  => __( 'Service', 'devicebee' ),
		'date'         => $cols['date'],
	);
} );
add_action( 'manage_dbc_lead_posts_custom_column', function ( $col, $id ) {
	$map = array( 'dbc_email' => 'email', 'dbc_phone' => 'phone', 'dbc_service' => 'service' );
	if ( isset( $map[ $col ] ) ) {
		echo esc_html( get_post_meta( $id, '_lead_' . $map[ $col ], true ) );
	}
}, 10, 2 );

function dbc_handle_lead() {
	$p = wp_unslash( $_POST ); // phpcs:ignore WordPress.Security.NonceVerification -- public form on cached pages; protected by honeypot, timing and rate limit.

	// Honeypot and minimum fill time (3 seconds).
	if ( ! empty( $p['website_url'] ) || empty( $p['ts'] ) || ( time() - (int) $p['ts'] ) < 3 ) {
		wp_send_json_error( array( 'message' => __( 'Please try again.', 'devicebee' ) ), 400 );
	}

	// Rate limit: 5 enquiries per IP per hour.
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'dbc_rl_' . md5( $ip );
	$n   = (int) get_transient( $key );
	if ( $n >= 5 ) {
		wp_send_json_error( array( 'message' => __( 'Too many requests. Please call or WhatsApp us instead.', 'devicebee' ) ), 429 );
	}

	$data = array(
		'name'    => sanitize_text_field( isset( $p['name'] ) ? $p['name'] : '' ),
		'email'   => sanitize_email( isset( $p['email'] ) ? $p['email'] : '' ),
		'phone'   => sanitize_text_field( isset( $p['phone'] ) ? $p['phone'] : '' ),
		'company' => sanitize_text_field( isset( $p['company'] ) ? $p['company'] : '' ),
		'service' => sanitize_text_field( isset( $p['service'] ) ? $p['service'] : '' ),
		'budget'  => sanitize_text_field( isset( $p['budget'] ) ? $p['budget'] : '' ),
		'message' => sanitize_textarea_field( isset( $p['message'] ) ? $p['message'] : '' ),
		'page'    => esc_url_raw( isset( $p['page'] ) ? $p['page'] : '' ),
	);

	if ( '' === $data['name'] || ! is_email( $data['email'] ) || '' === $data['message'] ) {
		wp_send_json_error( array( 'message' => __( 'Please fill in your name, a valid email and a short message.', 'devicebee' ) ), 422 );
	}

	$id = wp_insert_post( array(
		'post_type'   => 'dbc_lead',
		'post_status' => 'private',
		'post_title'  => $data['name'] . ( $data['company'] ? ' (' . $data['company'] . ')' : '' ),
	) );
	if ( is_wp_error( $id ) || ! $id ) {
		wp_send_json_error( array( 'message' => __( 'Something went wrong. Please call us instead.', 'devicebee' ) ), 500 );
	}
	foreach ( $data as $k => $v ) {
		update_post_meta( $id, '_lead_' . $k, $v );
	}
	set_transient( $key, $n + 1, HOUR_IN_SECONDS );

	$body = '';
	foreach ( dbc_lead_fields() as $k => $label ) {
		$body .= $label . ': ' . $data[ $k ] . "\n";
	}
	$body .= "\n" . admin_url( 'post.php?post=' . $id . '&action=edit' );
	wp_mail(
		dbc_opt( 'lead_email', get_option( 'admin_email' ) ),
		sprintf( '[DeviceBee] New enquiry from %s', $data['name'] ),
		$body,
		array( 'Reply-To: ' . $data['name'] . ' <' . $data['email'] . '>' )
	);

	wp_send_json_success( array( 'message' => __( 'Thank you! Our team will contact you within one business day.', 'devicebee' ) ) );
}
add_action( 'wp_ajax_dbc_lead', 'dbc_handle_lead' );
add_action( 'wp_ajax_nopriv_dbc_lead', 'dbc_handle_lead' );
