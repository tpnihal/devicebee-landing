<?php
/**
 * DeviceBee settings screen (wp-admin > DeviceBee).
 */
defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
	add_menu_page( 'DeviceBee', 'DeviceBee', 'manage_options', 'devicebee', 'dbc_settings_page', 'dashicons-smartphone', 3 );
	add_submenu_page( 'devicebee', __( 'Site settings', 'devicebee' ), __( 'Site settings', 'devicebee' ), 'manage_options', 'devicebee', 'dbc_settings_page' );
} );

add_action( 'admin_init', function () {
	register_setting( 'dbc_settings', 'dbc_options', array(
		'type'              => 'array',
		'sanitize_callback' => 'dbc_sanitize_options',
	) );
} );

function dbc_sanitize_options( $in ) {
	$old = get_option( 'dbc_options', dbc_default_options() );
	$out = is_array( $old ) ? $old : array();
	$text = array( 'company', 'phone', 'whatsapp', 'street', 'city', 'country', 'preview_key' );
	foreach ( $text as $k ) {
		if ( isset( $in[ $k ] ) ) {
			$out[ $k ] = sanitize_text_field( $in[ $k ] );
		}
	}
	foreach ( array( 'email', 'lead_email' ) as $k ) {
		if ( isset( $in[ $k ] ) ) {
			$out[ $k ] = sanitize_email( $in[ $k ] );
		}
	}
	foreach ( array( 'linkedin', 'instagram', 'facebook', 'x' ) as $k ) {
		if ( isset( $in[ $k ] ) ) {
			$out[ $k ] = esc_url_raw( $in[ $k ] );
		}
	}
	foreach ( array( 'header_id', 'footer_id' ) as $k ) {
		if ( isset( $in[ $k ] ) ) {
			$out[ $k ] = absint( $in[ $k ] );
		}
	}
	$out['staging_lock']  = empty( $in['staging_lock'] ) ? 0 : 1;
	$out['show_whatsapp'] = empty( $in['show_whatsapp'] ) ? 0 : 1;
	if ( empty( $out['preview_key'] ) ) {
		$out['preview_key'] = wp_generate_password( 20, false );
	}
	return $out;
}

function dbc_settings_page() {
	$o = wp_parse_args( get_option( 'dbc_options', array() ), dbc_default_options() );
	$templates = get_posts( array( 'post_type' => 'elementor_library', 'numberposts' => 100, 'post_status' => 'publish' ) );
	$field = function ( $key, $label, $type = 'text', $help = '' ) use ( $o ) {
		echo '<tr><th scope="row"><label for="dbc_' . esc_attr( $key ) . '">' . esc_html( $label ) . '</label></th><td>';
		echo '<input class="regular-text" type="' . esc_attr( $type ) . '" id="dbc_' . esc_attr( $key ) . '" name="dbc_options[' . esc_attr( $key ) . ']" value="' . esc_attr( $o[ $key ] ) . '">';
		if ( $help ) {
			echo '<p class="description">' . wp_kses_post( $help ) . '</p>';
		}
		echo '</td></tr>';
	};
	$select = function ( $key, $label ) use ( $o, $templates ) {
		echo '<tr><th scope="row">' . esc_html( $label ) . '</th><td><select name="dbc_options[' . esc_attr( $key ) . ']"><option value="0">&mdash; ' . esc_html__( 'Built-in fallback', 'devicebee' ) . ' &mdash;</option>';
		foreach ( $templates as $t ) {
			echo '<option value="' . (int) $t->ID . '" ' . selected( (int) $o[ $key ], $t->ID, false ) . '>' . esc_html( $t->post_title ) . '</option>';
		}
		echo '</select>';
		if ( $o[ $key ] ) {
			echo ' <a class="button" href="' . esc_url( admin_url( 'post.php?post=' . (int) $o[ $key ] . '&action=elementor' ) ) . '">' . esc_html__( 'Edit with Elementor', 'devicebee' ) . '</a>';
		}
		echo '</td></tr>';
	};
	$preview = add_query_arg( 'dbc_preview', rawurlencode( $o['preview_key'] ), home_url( '/' ) );
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'DeviceBee site settings', 'devicebee' ); ?></h1>
		<form method="post" action="options.php">
			<?php settings_fields( 'dbc_settings' ); ?>
			<h2><?php esc_html_e( 'Staging', 'devicebee' ); ?></h2>
			<table class="form-table" role="presentation">
				<tr><th scope="row"><?php esc_html_e( 'Private staging mode', 'devicebee' ); ?></th><td>
					<label><input type="checkbox" name="dbc_options[staging_lock]" value="1" <?php checked( $o['staging_lock'], 1 ); ?>> <?php esc_html_e( 'Only logged-in editors and admins can see the site. Visitors get a private "coming soon" page and search engines are told not to index.', 'devicebee' ); ?></label>
				</td></tr>
				<?php $field( 'preview_key', __( 'Preview key', 'devicebee' ), 'text', sprintf( __( 'Share this link to let someone (or Google PageSpeed) view the locked site for 24 hours: %s', 'devicebee' ), '<br><code>' . esc_html( $preview ) . '</code>' ) ); ?>
				<tr><th scope="row"><?php esc_html_e( '1 hour client link', 'devicebee' ); ?></th><td>
					<code id="dbc-pv-1h"><?php echo esc_html( dbc_timed_preview_link( HOUR_IN_SECONDS ) ); ?></code>
					<p class="description"><?php echo esc_html( sprintf( __( 'Stops working at %s. Reload this page for a fresh 1 hour link. Changing the preview key cancels every link.', 'devicebee' ), wp_date( 'H:i', time() + HOUR_IN_SECONDS ) ) ); ?></p>
				</td></tr>
			</table>
			<h2><?php esc_html_e( 'Header and footer', 'devicebee' ); ?></h2>
			<p><?php esc_html_e( 'Pick the Elementor templates used as the site header and footer (Templates > Saved Templates).', 'devicebee' ); ?></p>
			<table class="form-table" role="presentation">
				<?php $select( 'header_id', __( 'Header template', 'devicebee' ) ); ?>
				<?php $select( 'footer_id', __( 'Footer template', 'devicebee' ) ); ?>
			</table>
			<h2><?php esc_html_e( 'Company details (used in schema, WhatsApp button and enquiry emails)', 'devicebee' ); ?></h2>
			<table class="form-table" role="presentation">
				<?php
				$field( 'company', __( 'Company name', 'devicebee' ) );
				$field( 'phone', __( 'Phone', 'devicebee' ) );
				$field( 'whatsapp', __( 'WhatsApp number', 'devicebee' ), 'text', __( 'Digits only with country code, e.g. 971525195366', 'devicebee' ) );
				$field( 'email', __( 'Public email', 'devicebee' ), 'email' );
				$field( 'lead_email', __( 'Send enquiries to', 'devicebee' ), 'email' );
				$field( 'street', __( 'Street address', 'devicebee' ) );
				$field( 'city', __( 'City', 'devicebee' ) );
				$field( 'country', __( 'Country code', 'devicebee' ) );
				$field( 'linkedin', 'LinkedIn', 'url' );
				$field( 'instagram', 'Instagram', 'url' );
				$field( 'facebook', 'Facebook', 'url' );
				$field( 'x', 'X (Twitter)', 'url' );
				?>
				<tr><th scope="row"><?php esc_html_e( 'WhatsApp button', 'devicebee' ); ?></th><td><label><input type="checkbox" name="dbc_options[show_whatsapp]" value="1" <?php checked( $o['show_whatsapp'], 1 ); ?>> <?php esc_html_e( 'Show the floating WhatsApp button', 'devicebee' ); ?></label></td></tr>
			</table>
			<?php submit_button(); ?>
		</form>
	</div>
	<?php
}
