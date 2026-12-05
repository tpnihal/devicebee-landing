<?php
/**
 * Version 3 front end: icons, header with mega menus, phone tab bar and bottom-sheet menu.
 */
defined( 'ABSPATH' ) || exit;

function db_ic( $name, $size = 22 ) {
	$p = array(
		'apple'   => '<path d="M12 7c-1-1.5-3-2-4.5-1.5C5 6.3 4 8.500 4 11c0 4 2.500 9 5 9 1 0 2-.7 3-.7s2 .7 3 .7c2.500 0 5-5 5-9 0-2.500-1-4.700-3.500-5.500C15 5 13 5.500 12 7zM12 7c0-2 1-4 3-4.500"/>',
		'android' => '<path d="M5 16V10a7 7 0 0 1 14 0v6z"/><path d="M5 16h14v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM8 3l1.500 2.500M16 3l-1.500 2.500"/>',
		'flutter' => '<path d="M14 3 5 12l3 3L20 3zM14 12l-6 6 3 3h6l-6-6 3-3z"/>',
		'react'   => '<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
		'bolt'    => '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
		'pen'     => '<path d="M12 19l7-7 3 3-7 7zM18 13l-1.500-7.500L2 2l3.500 14.500L13 18zM2 2l7.600 7.600"/><circle cx="11" cy="11" r="2"/>',
		'web'     => '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 14h4M7 17h8"/>',
		'shield'  => '<path d="M12 2 4 5v6c0 5 3.400 9.400 8 11 4.600-1.600 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
		'spark'   => '<path d="M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900zM19 15l.9 2.100L22 18l-2.100.9L19 21l-.9-2.100L16 18l2.100-.9z"/>',
		'phone'   => '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',
		'home'    => '<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
		'grid'    => '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
		'chat'    => '<path d="M21 12a8 8 0 0 1-11.600 7.100L4 20l1-5A8 8 0 1 1 21 12z"/>',
		'plus'    => '<path d="M12 5v14M5 12h14"/>',
		'menu'    => '<path d="M4 7h16M4 12h16M4 17h10"/>',
		'chev'    => '<path d="m6 9 6 6 6-6"/>',
		'layers'  => '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
		'lock'    => '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
		'chart'   => '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
		'bell'    => '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8zM10 20a2 2 0 0 0 4 0"/>',
		'card'    => '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
		'rocket'  => '<path d="M5 15c-1.5 1.200-2 5-2 5s3.800-.5 5-2M12 15l-3-3a13 13 0 0 1 11-9 13 13 0 0 1-9 11zM9 12H5l3-4h4M12 15v4l4-3v-4"/><circle cx="15" cy="9" r="1.500"/>',
		'code'    => '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
		'users'   => '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14a7 7 0 0 1 4 7"/>',
		'pin'     => '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
	);
	$d = isset( $p[ $name ] ) ? $p[ $name ] : $p['spark'];
	$d = preg_replace( '/(\.\d)00/', '$1', $d );
	return '<svg width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $d . '</svg>';
}

function db_icon_options() {
	return array( 'apple' => 'Apple / iOS', 'android' => 'Android', 'flutter' => 'Flutter', 'react' => 'React', 'spark' => 'AI / spark', 'bolt' => 'Automation', 'pen' => 'Design', 'web' => 'Web', 'shield' => 'Support / security', 'phone' => 'Phone', 'layers' => 'Layers', 'lock' => 'Lock', 'chart' => 'Chart', 'bell' => 'Notifications', 'card' => 'Payments', 'rocket' => 'Launch', 'code' => 'Code', 'users' => 'People', 'pin' => 'Location' );
}

/** Pick an icon from a menu or service title. */
function db_icon_for( $title ) {
	$t   = strtolower( $title );
	$map = array( 'ios' => 'apple', 'iphone' => 'apple', 'android' => 'android', 'flutter' => 'flutter', 'react' => 'react', 'ai ' => 'spark', 'artificial' => 'spark', 'automation' => 'bolt', 'ui' => 'pen', 'design' => 'pen', 'web' => 'web', 'dashboard' => 'web', 'support' => 'shield', 'maintenance' => 'shield', 'dubai' => 'pin', 'abu dhabi' => 'pin', 'mobile' => 'phone' );
	foreach ( $map as $k => $v ) {
		if ( false !== strpos( $t . ' ', $k ) ) {
			return $v;
		}
	}
	return 'spark';
}

/** The image shown for a project on tinted cards: the transparent app mockup if set, else the cover. */
function db_project_image( $post_id, $size = 'medium_large', $attr = array() ) {
	$mock = (int) get_post_meta( $post_id, '_dbc_mockup', true );
	$id   = $mock ? $mock : get_post_thumbnail_id( $post_id );
	if ( ! $id ) {
		return '';
	}
	$attr = array_merge( array( 'loading' => 'lazy', 'alt' => get_the_title( $post_id ) . ' app developed by DeviceBee', 'class' => $mock ? 'mock' : 'cover' ), $attr );
	return wp_get_attachment_image( $id, $size, false, $attr );
}

function db_project_color( $post_id ) {
	$c = sanitize_hex_color( get_post_meta( $post_id, '_dbc_color', true ) );
	return $c ? $c : '#1e7bff';
}

function db_featured_projects( $n = 4 ) {
	return get_posts( array( 'post_type' => 'project', 'numberposts' => $n, 'orderby' => 'menu_order', 'order' => 'ASC', 'meta_key' => '_dbc_featured', 'meta_value' => '1', 'suppress_filters' => false ) ); // phpcs:ignore
}

function db_menu_tree( $menu_id = 0 ) {
	$locs = get_nav_menu_locations();
	$mid  = $menu_id ? (int) $menu_id : ( isset( $locs['menu-1'] ) ? (int) $locs['menu-1'] : 0 );
	$tree = array();
	if ( ! $mid ) {
		return $tree;
	}
	$items = wp_get_nav_menu_items( $mid );
	foreach ( (array) $items as $it ) {
		if ( ! (int) $it->menu_item_parent ) {
			$tree[ $it->ID ] = array( 'item' => $it, 'kids' => array() );
		}
	}
	foreach ( (array) $items as $it ) {
		$par = (int) $it->menu_item_parent;
		if ( $par && isset( $tree[ $par ] ) ) {
			$tree[ $par ]['kids'][] = $it;
		}
	}
	return $tree;
}

function db_is_portfolio_link( $url ) {
	return false !== strpos( untrailingslashit( (string) $url ), '/portfolio' );
}

/** Header: logo, pill menu with mega panels, call to action, phone menu button. */
function db_header_markup( $args = array() ) {
	$a     = wp_parse_args( $args, array( 'menu' => 0, 'cta_text' => 'Start your project', 'cta_url' => '/contact-us/', 'feat_eyebrow' => 'Most requested', 'feat_title' => 'AI app development in Dubai', 'feat_text' => 'Chatbots, copilots and computer vision on GPT, Claude and Gemini, with Arabic language support.', 'feat_btn' => 'Explore AI', 'feat_url' => '/ai-app-development-company-dubai-uae/', 'logo' => '' ) );
	$media = get_option( 'dbc_media', array() );
	$logo  = $a['logo'] ? $a['logo'] : ( isset( $media['devicebee-logo'] ) ? $media['devicebee-logo']['url'] : '' );
	$o     = '<div class="db-w db-nav" id="db-nav"><div class="db-wrap">';
	$o    .= '<a class="db-logo" href="' . esc_url( home_url( '/' ) ) . '">' . ( $logo ? '<img src="' . esc_url( $logo ) . '" alt="' . esc_attr( dbc_opt( 'company' ) ) . '" width="150" height="39" fetchpriority="high">' : esc_html( dbc_opt( 'company' ) ) ) . '</a>';
	$o    .= '<nav class="db-menu" aria-label="' . esc_attr__( 'Main', 'devicebee' ) . '">';
	foreach ( db_menu_tree( $a['menu'] ) as $node ) {
		$it      = $node['item'];
		$is_port = db_is_portfolio_link( $it->url );
		$mega    = $node['kids'] || $is_port;
		$o      .= '<div class="db-mi"><a href="' . esc_url( $it->url ) . '"' . ( $mega ? ' aria-haspopup="true"' : '' ) . '>' . esc_html( $it->title ) . ( $mega ? db_ic( 'chev', 12 ) : '' ) . '</a>';
		if ( $node['kids'] ) {
			$o .= '<div class="db-mega"><div class="db-mp db-ms-g">';
			$n  = max( 1, (int) ceil( count( $node['kids'] ) / 2 ) );
			foreach ( $node['kids'] as $k ) {
				$o .= '<a class="db-sl" href="' . esc_url( $k->url ) . '"><i>' . db_ic( db_icon_for( $k->title ) ) . '</i><div><b>' . esc_html( $k->title ) . '</b>' . ( $k->description ? '<span>' . esc_html( $k->description ) . '</span>' : '' ) . '</div></a>';
			}
			if ( $a['feat_title'] ) {
				$o .= '<div class="db-feat" style="grid-column:3;grid-row:1/span ' . $n . '"><span class="db-eyebrow">' . esc_html( $a['feat_eyebrow'] ) . '</span><p class="db-feat-t">' . esc_html( $a['feat_title'] ) . '</p><p>' . esc_html( $a['feat_text'] ) . '</p><a class="db-btn db-btn-w" href="' . esc_url( $a['feat_url'] ) . '">' . esc_html( $a['feat_btn'] ) . ' →</a></div>';
			}
			$o .= '</div></div>';
		} elseif ( $is_port ) {
			$o    .= '<div class="db-mega"><div class="db-mp db-mp-g"><div class="db-cats">';
			$total = wp_count_posts( 'project' );
			$o    .= '<a class="on" href="' . esc_url( $it->url ) . '">' . esc_html__( 'All projects', 'devicebee' ) . ' <span>' . (int) $total->publish . '</span></a>';
			$terms = get_terms( array( 'taxonomy' => 'project_category', 'hide_empty' => true, 'orderby' => 'count', 'order' => 'DESC', 'number' => 5 ) );
			if ( ! is_wp_error( $terms ) ) {
				foreach ( $terms as $t ) {
					$o .= '<a href="' . esc_url( get_term_link( $t ) ) . '">' . esc_html( $t->name ) . ' <span>' . (int) $t->count . '</span></a>';
				}
			}
			$o .= '<a class="db-all" href="' . esc_url( $it->url ) . '">' . esc_html__( 'View full portfolio', 'devicebee' ) . ' →</a></div><div class="db-thumbs">';
			foreach ( db_featured_projects( 4 ) as $p ) {
				$terms = get_the_terms( $p->ID, 'project_category' );
				$o    .= '<a class="db-th" href="' . esc_url( get_permalink( $p ) ) . '"><figure style="--c:' . esc_attr( db_project_color( $p->ID ) ) . '">' . db_project_image( $p->ID, 'medium' ) . '</figure><b>' . esc_html( get_the_title( $p ) ) . '</b><span>' . esc_html( $terms && ! is_wp_error( $terms ) ? $terms[0]->name : '' ) . '</span></a>';
			}
			$o .= '</div></div></div>';
		}
		$o .= '</div>';
	}
	$o .= '</nav>';
	if ( $a['cta_text'] ) {
		$o .= '<a class="db-btn db-btn-p db-cta-top" href="' . esc_url( $a['cta_url'] ) . '">' . esc_html( $a['cta_text'] ) . '</a>';
	}
	$o .= '<button class="db-mbtn" id="db-mbtn" type="button" aria-label="' . esc_attr__( 'Open menu', 'devicebee' ) . '" aria-controls="db-sheet" aria-expanded="false">' . db_ic( 'menu', 20 ) . '</button>';
	$o .= '</div></div>';
	return $o;
}

/** Phone only: floating tab bar and the bottom-sheet menu. */
function db_app_bar() {
	$tree = db_menu_tree( 0 );
	$port = home_url( '/portfolio/' );
	$serv = home_url( '/services/' );
	foreach ( $tree as $node ) {
		if ( db_is_portfolio_link( $node['item']->url ) ) {
			$port = $node['item']->url;
		} elseif ( $node['kids'] ) {
			$serv = $node['item']->url;
		}
	}
	$contact = home_url( '/contact-us/' );
	$wa      = dbc_opt( 'whatsapp' ) ? 'https://wa.me/' . preg_replace( '/\D/', '', dbc_opt( 'whatsapp' ) ) : $contact;
	echo '<nav class="db-w db-tabbar" aria-label="' . esc_attr__( 'App navigation', 'devicebee' ) . '">';
	echo '<a' . ( is_front_page() ? ' class="on"' : '' ) . ' href="' . esc_url( home_url( '/' ) ) . '">' . db_ic( 'home' ) . 'Home</a>';
	echo '<a href="' . esc_url( $serv ) . '">' . db_ic( 'grid' ) . 'Services</a>';
	echo '<a class="db-fab" href="' . esc_url( $contact ) . '" aria-label="' . esc_attr__( 'Get a quote', 'devicebee' ) . '">' . db_ic( 'plus', 24 ) . '</a>';
	echo '<a href="' . esc_url( $port ) . '">' . db_ic( 'phone' ) . 'Work</a>';
	echo '<a href="' . esc_url( $wa ) . '" rel="noopener">' . db_ic( 'chat' ) . 'Chat</a></nav>';

	echo '<div class="db-scrim" id="db-scrim"></div><div class="db-w db-sheet" id="db-sheet" role="dialog" aria-label="' . esc_attr__( 'Menu', 'devicebee' ) . '">';
	$plain = array();
	foreach ( $tree as $node ) {
		if ( $node['kids'] ) {
			echo '<p class="db-sh">' . esc_html( $node['item']->title ) . '</p><div class="db-grp">';
			foreach ( $node['kids'] as $k ) {
				echo '<a href="' . esc_url( $k->url ) . '"><i>' . db_ic( db_icon_for( $k->title ), 18 ) . '</i>' . esc_html( $k->title ) . '</a>';
			}
			echo '</div>';
		} elseif ( db_is_portfolio_link( $node['item']->url ) ) {
			echo '<p class="db-sh">' . esc_html__( 'Latest work', 'devicebee' ) . '</p><div class="db-sw">';
			foreach ( db_featured_projects( 4 ) as $p ) {
				echo '<a href="' . esc_url( get_permalink( $p ) ) . '"><figure style="--c:' . esc_attr( db_project_color( $p->ID ) ) . '">' . db_project_image( $p->ID, 'medium' ) . '</figure><b>' . esc_html( get_the_title( $p ) ) . '</b></a>';
			}
			echo '</div>';
			$plain[] = $node['item'];
		} else {
			$plain[] = $node['item'];
		}
	}
	if ( $plain ) {
		echo '<p class="db-sh">' . esc_html( dbc_opt( 'company' ) ) . '</p><div class="db-grp">';
		foreach ( $plain as $it ) {
			echo '<a href="' . esc_url( $it->url ) . '">' . esc_html( $it->title ) . '</a>';
		}
		echo '</div>';
	}
	echo '<a class="db-btn db-btn-p" style="width:100%;margin-top:18px" href="' . esc_url( $contact ) . '">' . esc_html__( 'Get a free quote', 'devicebee' ) . '</a></div>';
}
add_action( 'wp_footer', 'db_app_bar', 5 );
