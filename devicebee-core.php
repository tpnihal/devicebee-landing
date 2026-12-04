<?php
/**
 * Plugin Name: DeviceBee Core
 * Description: DeviceBee site features: Projects portfolio (post type + categories), enquiries inbox, Elementor widgets, header/footer from Elementor templates, SEO schema, speed tweaks and staging lock.
 * Version: 1.1.0
 * Author: A1 Rank Digital
 * Requires at least: 6.4
 * Requires PHP: 7.4
 * Text Domain: devicebee
 */

defined( 'ABSPATH' ) || exit;

define( 'DBC_VER', '1.1.0' );
define( 'DBC_FILE', __FILE__ );
define( 'DBC_DIR', plugin_dir_path( __FILE__ ) );
define( 'DBC_URL', plugin_dir_url( __FILE__ ) );

require_once DBC_DIR . 'inc/helpers.php';
require_once DBC_DIR . 'inc/settings.php';
require_once DBC_DIR . 'inc/cpt.php';
require_once DBC_DIR . 'inc/leads.php';
require_once DBC_DIR . 'inc/layout.php';
require_once DBC_DIR . 'inc/v3.php';
require_once DBC_DIR . 'inc/seo.php';
require_once DBC_DIR . 'inc/perf.php';
require_once DBC_DIR . 'inc/staging.php';
require_once DBC_DIR . 'inc/elementor.php';
require_once DBC_DIR . 'inc/setup.php';

register_activation_hook( __FILE__, function () {
	dbc_register_content_types();
	if ( ! get_option( 'dbc_options' ) ) {
		update_option( 'dbc_options', dbc_default_options() );
	}
	flush_rewrite_rules();
} );

register_deactivation_hook( __FILE__, 'flush_rewrite_rules' );
