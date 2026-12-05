<?php
/**
 * Private staging mode: only logged-in editors/admins (or holders of the preview link) can see the site.
 */
defined( 'ABSPATH' ) || exit;

function dbc_staging_on() {
	return (bool) dbc_opt( 'staging_lock', 1 );
}

function dbc_preview_token() {
	return hash_hmac( 'sha256', 'dbc-preview|' . dbc_opt( 'preview_key' ), wp_salt( 'auth' ) );
}

/** Timed preview pass: "EXPIRY-SIGNATURE". The link and its cookie both stop working at EXPIRY. */
function dbc_timed_pass( $expires ) {
	return (int) $expires . '-' . substr( hash_hmac( 'sha256', 'dbc-pv|' . (int) $expires . '|' . dbc_opt( 'preview_key' ), wp_salt( 'auth' ) ), 0, 32 );
}

function dbc_timed_pass_ok( $pass ) {
	$expires = (int) $pass;
	return $expires > time() && hash_equals( dbc_timed_pass( $expires ), (string) $pass );
}

function dbc_timed_preview_link( $seconds ) {
	return add_query_arg( 'dbc_pv', dbc_timed_pass( time() + (int) $seconds ), home_url( '/' ) );
}

function dbc_can_view_staging() {
	if ( current_user_can( 'edit_pages' ) ) {
		return true;
	}
	if ( isset( $_COOKIE['dbc_pv'] ) && dbc_timed_pass_ok( (string) $_COOKIE['dbc_pv'] ) ) {
		return true;
	}
	return isset( $_COOKIE['dbc_preview'] ) && hash_equals( dbc_preview_token(), (string) $_COOKIE['dbc_preview'] );
}

add_action( 'send_headers', function () {
	if ( dbc_staging_on() ) {
		header( 'X-Robots-Tag: noindex, nofollow', true );
	}
} );

add_action( 'template_redirect', function () {
	if ( ! dbc_staging_on() ) {
		return;
	}
	// Never page-cache anything while the site is private.
	do_action( 'litespeed_control_set_nocache', 'devicebee staging mode' );
	if ( ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true );
	}

	// Preview link: ?dbc_preview=KEY grants a 24 hour cookie.
	if ( isset( $_GET['dbc_preview'] ) && hash_equals( (string) dbc_opt( 'preview_key' ), (string) wp_unslash( $_GET['dbc_preview'] ) ) ) { // phpcs:ignore
		setcookie( 'dbc_preview', dbc_preview_token(), time() + DAY_IN_SECONDS, COOKIEPATH ? COOKIEPATH : '/', COOKIE_DOMAIN, is_ssl(), true );
		$_COOKIE['dbc_preview'] = dbc_preview_token();
		return;
	}

	// Timed link: ?dbc_pv=PASS works, with its cookie, only until the pass expires.
	if ( isset( $_GET['dbc_pv'] ) ) { // phpcs:ignore
		$pass = (string) wp_unslash( $_GET['dbc_pv'] ); // phpcs:ignore
		if ( dbc_timed_pass_ok( $pass ) ) {
			setcookie( 'dbc_pv', $pass, (int) $pass, COOKIEPATH ? COOKIEPATH : '/', COOKIE_DOMAIN, is_ssl(), true );
			$_COOKIE['dbc_pv'] = $pass;
			return;
		}
	}

	if ( dbc_can_view_staging() ) {
		return;
	}

	nocache_headers();
	status_header( 503 );
	header( 'Retry-After: 86400' );
	header( 'Content-Type: text/html; charset=utf-8' );
	$login = wp_login_url( home_url( add_query_arg( array() ) ) );
	?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>DeviceBee &middot; Coming soon</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(120% 90% at 80% 0%,#1b1b72 0%,#0c0c3a 45%,#070726 100%);color:#c9cdea;text-align:center;padding:24px}
h1{color:#fff;font-size:clamp(28px,5vw,44px);margin:0 0 12px;letter-spacing:-.02em}
p{margin:0 0 28px;font-size:17px}
a{display:inline-block;color:#fff;background:linear-gradient(135deg,#1e7bff,#0244d6);padding:13px 24px;border-radius:999px;text-decoration:none;font-weight:700}
</style></head>
<body><main><h1>Something new is coming</h1><p>The new DeviceBee website is being prepared.</p><a href="<?php echo esc_url( $login ); ?>">Team login</a></main></body></html>
	<?php
	exit;
}, 0 );

// Keep search engines away while private.
add_filter( 'wp_robots', function ( $robots ) {
	if ( dbc_staging_on() ) {
		$robots['noindex']  = true;
		$robots['nofollow'] = true;
	}
	return $robots;
} );

add_action( 'admin_bar_menu', function ( $bar ) {
	if ( dbc_staging_on() && current_user_can( 'manage_options' ) ) {
		$bar->add_node( array(
			'id'    => 'dbc-staging',
			'title' => '&#128274; ' . esc_html__( 'Private staging', 'devicebee' ),
			'href'  => admin_url( 'admin.php?page=devicebee' ),
		) );
	}
}, 100 );

/**
 * Pages still being built: only logged-in editors/admins can open them. Everyone else (including people
 * holding the preview link) is sent back to the home page. Remove a slug here when its page is ready.
 */
function dbc_admin_only_slugs() {
	return apply_filters( 'dbc_admin_only_slugs', array( 'services', 'mobile-app-development-company-dubai', 'mobile-app-development-company-in-abudhabi', 'ai-app-development-company-dubai-uae' ) );
}

add_action( 'template_redirect', function () {
	if ( ! is_page() || current_user_can( 'edit_pages' ) ) {
		return;
	}
	$page  = get_queried_object();
	$chain = array_merge( array( $page->ID ), get_post_ancestors( $page ) ); // a service page under /services/ is covered by its parent
	foreach ( $chain as $id ) {
		if ( in_array( get_post_field( 'post_name', $id ), dbc_admin_only_slugs(), true ) ) {
			nocache_headers();
			wp_safe_redirect( home_url( '/#services' ), 302 );
			exit;
		}
	}
}, 1 );

/**
 * Home only: while the inner pages are being designed, visitors (not editors/admins, and that includes people
 * with a preview link) see just the home page. Every link to another page of this site becomes "#"
 * (contact links go to the home page's contact section) and a direct visit to an inner URL returns to the home page.
 * To open the whole site again, return false here (or use the dbc_home_only filter).
 */
function dbc_home_only() {
	return (bool) apply_filters( 'dbc_home_only', true );
}

function dbc_home_only_links( $html ) {
	$home = preg_quote( untrailingslashit( home_url() ), '~' );
	$out  = preg_replace_callback(
		'~(<a\b[^>]*?\shref=)(["\'])(?:' . $home . ')?/(?!/)([^"\'?#][^"\']*)\2~i',
		function ( $m ) {
			if ( preg_match( '~^wp-(?:content|includes|admin|login)~i', $m[3] ) ) {
				return $m[0];
			}
			return $m[1] . $m[2] . ( 0 === strpos( $m[3], 'contact-us' ) ? '#contact' : '#' ) . $m[2];
		},
		$html
	);
	return null === $out ? $html : $out;
}

add_action( 'template_redirect', function () {
	if ( ! dbc_home_only() || current_user_can( 'edit_pages' ) || is_feed() || is_robots() ) {
		return;
	}
	if ( ! is_front_page() ) {
		nocache_headers();
		wp_safe_redirect( home_url( '/' ), 302 );
		exit;
	}
	ob_start( 'dbc_home_only_links' );
}, 2 );
