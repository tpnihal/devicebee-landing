<?php
namespace DeviceBee\Widgets;

use Elementor\Widget_Base;
use Elementor\Controls_Manager;
use Elementor\Repeater;

defined( 'ABSPATH' ) || exit;

abstract class V3_Base extends Widget_Base {
	public function get_categories() { return array( 'devicebee' ); }
	protected function img( $media, $size = 'medium_large', $attr = array() ) {
		if ( ! empty( $media['id'] ) ) {
			return wp_get_attachment_image( (int) $media['id'], $size, false, $attr );
		}
		if ( ! empty( $media['url'] ) ) {
			$a = '';
			foreach ( $attr as $k => $v ) {
				$a .= ' ' . $k . '="' . esc_attr( $v ) . '"';
			}
			return '<img src="' . esc_url( $media['url'] ) . '"' . $a . '>';
		}
		return '';
	}
	protected function lines( $text ) {
		return array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\n/', (string) $text ) ) ) );
	}
	protected function link_url( $link, $fallback = '#' ) {
		return ! empty( $link['url'] ) ? $link['url'] : $fallback;
	}
}

/* ---------- Header ---------- */
class Header extends V3_Base {
	public function get_name() { return 'db-header'; }
	public function get_title() { return 'Site Header (mega menu)'; }
	public function get_icon() { return 'eicon-nav-menu'; }
	protected function register_controls() {
		$menus = array( '0' => 'Header location menu' );
		foreach ( wp_get_nav_menus() as $m ) {
			$menus[ (string) $m->term_id ] = $m->name;
		}
		$this->start_controls_section( 'c', array( 'label' => 'Header' ) );
		$this->add_control( 'menu', array( 'label' => 'Menu', 'type' => Controls_Manager::SELECT, 'options' => $menus, 'default' => '0', 'description' => 'Sub-items of a menu item open as a mega panel (their Description shows under the title). A link to /portfolio/ opens the projects panel automatically.' ) );
		$this->add_control( 'logo', array( 'label' => 'Logo', 'type' => Controls_Manager::MEDIA ) );
		$this->add_control( 'cta_text', array( 'label' => 'Button text', 'type' => Controls_Manager::TEXT, 'default' => 'Start your project' ) );
		$this->add_control( 'cta_url', array( 'label' => 'Button link', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '/contact-us/' ) ) );
		$this->end_controls_section();
		$this->start_controls_section( 'f', array( 'label' => 'Mega menu highlight card' ) );
		$this->add_control( 'feat_eyebrow', array( 'label' => 'Small label', 'type' => Controls_Manager::TEXT, 'default' => 'Most requested' ) );
		$this->add_control( 'feat_title', array( 'label' => 'Title', 'type' => Controls_Manager::TEXT, 'default' => 'AI app development in Dubai', 'label_block' => true ) );
		$this->add_control( 'feat_text', array( 'label' => 'Text', 'type' => Controls_Manager::TEXTAREA, 'default' => 'Chatbots, copilots and computer vision on GPT, Claude and Gemini, with Arabic language support.' ) );
		$this->add_control( 'feat_btn', array( 'label' => 'Button', 'type' => Controls_Manager::TEXT, 'default' => 'Explore AI' ) );
		$this->add_control( 'feat_url', array( 'label' => 'Button link', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '/ai-app-development-company-dubai-uae/' ) ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s = $this->get_settings_for_display();
		echo db_header_markup( array( 'menu' => (int) $s['menu'], 'logo' => ! empty( $s['logo']['url'] ) ? $s['logo']['url'] : '', 'cta_text' => $s['cta_text'], 'cta_url' => $this->link_url( $s['cta_url'], '/contact-us/' ), 'feat_eyebrow' => $s['feat_eyebrow'], 'feat_title' => $s['feat_title'], 'feat_text' => $s['feat_text'], 'feat_btn' => $s['feat_btn'], 'feat_url' => $this->link_url( $s['feat_url'] ) ) ); // phpcs:ignore
	}
}

/* ---------- Hero: app showcase card ---------- */
class Showcase extends V3_Base {
	public function get_name() { return 'db-showcase'; }
	public function get_title() { return 'App Showcase (3D sphere)'; }
	public function get_icon() { return 'eicon-device-mobile'; }
	protected function register_controls() {
		$r = new Repeater();
		$r->add_control( 'label', array( 'label' => 'Tab label', 'type' => Controls_Manager::TEXT, 'default' => 'App name' ) );
		$r->add_control( 'caption', array( 'label' => 'Caption', 'type' => Controls_Manager::TEXT, 'label_block' => true ) );
		$r->add_control( 'image', array( 'label' => 'App mockup (transparent)', 'type' => Controls_Manager::MEDIA ) );
		$this->start_controls_section( 'c', array( 'label' => 'Apps' ) );
		$this->add_control( 'items', array( 'type' => Controls_Manager::REPEATER, 'fields' => $r->get_controls(), 'title_field' => '{{{ label }}}' ) );
		$this->add_control( 'speed', array( 'label' => 'Seconds per app', 'type' => Controls_Manager::NUMBER, 'default' => 3.6, 'min' => 2, 'max' => 12, 'step' => .2 ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s     = $this->get_settings_for_display();
		$items = (array) $s['items'];
		if ( ! $items ) {
			return;
		}
		echo '<div class="db-w db-bc db-ha" data-db="showcase" data-speed="' . esc_attr( (float) $s['speed'] * 1000 ) . '"><canvas class="db-sph" data-rgb="255,255,255" width="640" height="640" aria-hidden="true"></canvas><div class="db-tabs" role="tablist">';
		foreach ( $items as $i => $it ) {
			echo '<button type="button" role="tab" class="' . ( $i ? '' : 'on' ) . '" data-cap="' . esc_attr( $it['caption'] ) . '">' . esc_html( $it['label'] ) . '</button>';
		}
		echo '</div><div class="db-shot">';
		foreach ( $items as $i => $it ) {
			$attr = array( 'class' => $i ? '' : 'on', 'alt' => $it['label'] . ' app developed by DeviceBee', 'sizes' => '(max-width: 760px) 80vw, 400px' );
			if ( ! $i ) {
				$attr['fetchpriority'] = 'high';
				$attr['loading']       = 'eager';
				$attr['decoding']      = 'async';
			} else {
				$attr['loading'] = 'lazy';
			}
			echo $this->img( $it['image'], 'medium_large', $attr ); // phpcs:ignore
		}
		echo '</div><div class="db-capn">' . esc_html( $items[0]['caption'] ) . '</div></div>';
	}
}

/* ---------- Hero: live build steps ---------- */
class Steps extends V3_Base {
	public function get_name() { return 'db-steps'; }
	public function get_title() { return 'Live Build Steps'; }
	public function get_icon() { return 'eicon-time-line'; }
	protected function register_controls() {
		$r = new Repeater();
		$r->add_control( 'title', array( 'label' => 'Step', 'type' => Controls_Manager::TEXT, 'default' => 'Discover' ) );
		$r->add_control( 'text', array( 'label' => 'Text', 'type' => Controls_Manager::TEXT, 'label_block' => true ) );
		$r->add_control( 'items', array( 'label' => 'Checklist (one per line)', 'type' => Controls_Manager::TEXTAREA ) );
		$this->start_controls_section( 'c', array( 'label' => 'Steps' ) );
		$this->add_control( 'steps', array( 'type' => Controls_Manager::REPEATER, 'fields' => $r->get_controls(), 'title_field' => '{{{ title }}}' ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s     = $this->get_settings_for_display();
		$steps = (array) $s['steps'];
		$n     = count( $steps );
		echo '<div class="db-w db-bc db-hb" data-db="steps">';
		foreach ( $steps as $i => $st ) {
			echo '<div class="db-stp' . ( $i ? '' : ' on' ) . '"><div class="db-stp-t"><span><b>' . sprintf( '%02d', $i + 1 ) . '</b> / ' . sprintf( '%02d', $n ) . '</span><span class="db-pill">' . ( $i ? 'Waiting' : 'In progress' ) . '</span></div><p class="db-stp-h">' . esc_html( $st['title'] ) . '</p><p>' . esc_html( $st['text'] ) . '</p><ul>';
			foreach ( $this->lines( $st['items'] ) as $l ) {
				echo '<li>' . esc_html( $l ) . '</li>';
			}
			echo '</ul></div>';
		}
		echo '</div>';
	}
}

/* ---------- Hero: delivery record ---------- */
class Stats extends V3_Base {
	public function get_name() { return 'db-stats'; }
	public function get_title() { return 'Stats Board'; }
	public function get_icon() { return 'eicon-counter'; }
	protected function register_controls() {
		$r = new Repeater();
		$r->add_control( 'label', array( 'label' => 'Label', 'type' => Controls_Manager::TEXT ) );
		$r->add_control( 'value', array( 'label' => 'Number', 'type' => Controls_Manager::TEXT ) );
		$r->add_control( 'note', array( 'label' => 'Note', 'type' => Controls_Manager::TEXT ) );
		$r->add_control( 'stars', array( 'label' => 'Show stars', 'type' => Controls_Manager::SELECT, 'default' => '', 'options' => array( '' => 'No', 'gold' => 'Gold', 'red' => 'Red' ) ) );
		$this->start_controls_section( 'c', array( 'label' => 'Board' ) );
		$this->add_control( 'eyebrow', array( 'label' => 'Small label', 'type' => Controls_Manager::TEXT, 'default' => 'Delivery record' ) );
		$this->add_control( 'title', array( 'label' => 'Title', 'type' => Controls_Manager::TEXT, 'label_block' => true, 'default' => 'Thirteen years of apps, shipped on time.' ) );
		$this->add_control( 'logo', array( 'label' => 'Logo', 'type' => Controls_Manager::MEDIA ) );
		$this->add_control( 'badge', array( 'label' => 'Badge', 'type' => Controls_Manager::TEXT, 'default' => 'UAE based · Licensed & registered' ) );
		$this->add_control( 'stats', array( 'type' => Controls_Manager::REPEATER, 'fields' => $r->get_controls(), 'title_field' => '{{{ value }}} {{{ label }}}' ) );
		$this->add_control( 'chips', array( 'label' => 'Chips (comma separated)', 'type' => Controls_Manager::TEXT, 'default' => 'iOS, Android, Flutter, AI, Web' ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s = $this->get_settings_for_display();
		echo '<div class="db-w db-bc db-hc"><span class="db-eyebrow">' . esc_html( $s['eyebrow'] ) . '</span><p class="db-hc-t">' . esc_html( $s['title'] ) . '</p><div class="db-dash"><div class="db-dash-top">' . $this->img( $s['logo'], 'medium', array( 'alt' => 'DeviceBee', 'loading' => 'lazy' ) ) . '<span>' . esc_html( $s['badge'] ) . '</span></div><div class="db-dg">'; // phpcs:ignore
		foreach ( (array) $s['stats'] as $st ) {
			echo '<div>' . esc_html( $st['label'] ) . '<b>' . esc_html( $st['value'] ) . '</b>' . ( $st['stars'] ? '<em class="' . esc_attr( $st['stars'] ) . '" aria-hidden="true">★★★★★</em>' : esc_html( $st['note'] ) ) . '</div>';
		}
		echo '</div><div class="db-dash-ft">';
		foreach ( array_filter( array_map( 'trim', explode( ',', (string) $s['chips'] ) ) ) as $c ) {
			echo '<span>' . esc_html( $c ) . '</span>';
		}
		echo '</div></div></div>';
	}
}

/* ---------- Client logo grid ---------- */
class Logos extends V3_Base {
	public function get_name() { return 'db-logos'; }
	public function get_title() { return 'Client Logo Grid'; }
	public function get_icon() { return 'eicon-logo'; }
	protected function register_controls() {
		$this->start_controls_section( 'c', array( 'label' => 'Logos' ) );
		$this->add_control( 'logos', array( 'label' => 'Logos (white or colour on transparent)', 'type' => Controls_Manager::GALLERY ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s = $this->get_settings_for_display();
		echo '<div class="db-w db-lgrid">';
		foreach ( (array) $s['logos'] as $l ) {
			$alt = ! empty( $l['id'] ) ? get_post_meta( (int) $l['id'], '_wp_attachment_image_alt', true ) : '';
			echo '<div class="db-lg">' . $this->img( $l, 'medium', array( 'loading' => 'lazy', 'alt' => $alt ) ) . '</div>'; // phpcs:ignore
		}
		echo '</div>';
	}
}

/* ---------- Orbit ---------- */
class Orbit extends V3_Base {
	public function get_name() { return 'db-orbit'; }
	public function get_title() { return 'Services Orbit'; }
	public function get_icon() { return 'eicon-global-settings'; }
	protected function register_controls() {
		$r = new Repeater();
		$r->add_control( 'text', array( 'label' => 'Label', 'type' => Controls_Manager::TEXT ) );
		$r->add_control( 'icon', array( 'label' => 'Icon', 'type' => Controls_Manager::SELECT, 'options' => db_icon_options(), 'default' => 'spark' ) );
		$r->add_control( 'hi', array( 'label' => 'Highlight', 'type' => Controls_Manager::SWITCHER ) );
		$this->start_controls_section( 'c', array( 'label' => 'Orbit' ) );
		$this->add_control( 'core', array( 'label' => 'Centre card title', 'type' => Controls_Manager::TEXT, 'default' => 'DeviceBee studio' ) );
		$this->add_control( 'place', array( 'label' => 'Centre card note', 'type' => Controls_Manager::TEXT, 'default' => 'Dubai' ) );
		$this->add_control( 'chips', array( 'label' => 'Chips (up to 10)', 'type' => Controls_Manager::REPEATER, 'fields' => $r->get_controls(), 'title_field' => '{{{ text }}}' ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s   = $this->get_settings_for_display();
		$pos = array( array( 8, 14 ), array( 62, 4 ), array( 84, 26 ), array( -2, 44 ), array( 80, 58 ), array( 4, 74 ), array( 56, 90 ), array( 24, 94 ), array( 36, 0 ), array( 86, 82 ) );
		echo '<div class="db-w db-orbit"><i class="db-r db-r3"></i><i class="db-r db-r2"></i><i class="db-r db-r1"></i><div class="db-core"><div class="db-hd"><b>' . esc_html( $s['core'] ) . '</b><span>' . esc_html( $s['place'] ) . '</span></div><canvas class="db-sph" data-rgb="30,123,255" data-n="520" width="360" height="360" aria-hidden="true"></canvas><div class="db-rw">Design <i>●●●●●●●●</i></div><div class="db-rw">Build <i>●●●●●●</i></div><div class="db-rw">Launch <i>●●●●</i></div></div>';
		foreach ( array_slice( (array) $s['chips'], 0, 10 ) as $i => $c ) {
			echo '<span class="db-oc' . ( 'yes' === $c['hi'] ? ' hi' : '' ) . '" style="left:' . (int) $pos[ $i ][0] . '%;top:' . (int) $pos[ $i ][1] . '%;animation-delay:-' . esc_attr( $i * .8 ) . 's">' . db_ic( $c['icon'], 15 ) . esc_html( $c['text'] ) . '</span>'; // phpcs:ignore
		}
		echo '</div>';
	}
}

/* ---------- Services grid ---------- */
class Services extends V3_Base {
	public function get_name() { return 'db-services'; }
	public function get_title() { return 'Services Grid (animated)'; }
	public function get_icon() { return 'eicon-apps'; }
	protected function register_controls() {
		$r = new Repeater();
		$r->add_control( 'title', array( 'label' => 'Service (bold lead-in)', 'type' => Controls_Manager::TEXT, 'label_block' => true ) );
		$r->add_control( 'text', array( 'label' => 'Description', 'type' => Controls_Manager::TEXTAREA ) );
		$r->add_control( 'link_text', array( 'label' => 'Link text', 'type' => Controls_Manager::TEXT ) );
		$r->add_control( 'link', array( 'label' => 'Link', 'type' => Controls_Manager::URL ) );
		$r->add_control( 'wide', array( 'label' => 'Wide card with two app images', 'type' => Controls_Manager::SWITCHER ) );
		$r->add_control( 'image', array( 'label' => 'App image (slides in on hover)', 'type' => Controls_Manager::MEDIA ) );
		$r->add_control( 'image2', array( 'label' => 'Second app image (wide card)', 'type' => Controls_Manager::MEDIA, 'condition' => array( 'wide' => 'yes' ) ) );
		$r->add_control( 'color', array( 'label' => 'Hover tint', 'type' => Controls_Manager::COLOR, 'default' => '#1e7bff' ) );
		$r->add_control( 'icon', array( 'label' => 'Icon', 'type' => Controls_Manager::SELECT, 'options' => db_icon_options(), 'default' => 'spark' ) );
		$r->add_control( 'mini_title', array( 'label' => 'Mini card title', 'type' => Controls_Manager::TEXT, 'condition' => array( 'wide!' => 'yes' ) ) );
		$r->add_control( 'mini_tag', array( 'label' => 'Mini card tag', 'type' => Controls_Manager::TEXT, 'condition' => array( 'wide!' => 'yes' ) ) );
		$r->add_control( 'rows', array( 'label' => 'Mini card rows (Title|note, one per line)', 'type' => Controls_Manager::TEXTAREA, 'condition' => array( 'wide!' => 'yes' ) ) );
		$this->start_controls_section( 'c', array( 'label' => 'Services' ) );
		$this->add_control( 'items', array( 'type' => Controls_Manager::REPEATER, 'fields' => $r->get_controls(), 'title_field' => '{{{ title }}}' ) );
		$this->add_control( 'tag', array( 'label' => 'Service title tag', 'type' => Controls_Manager::SELECT, 'default' => 'h3', 'options' => array( 'h3' => 'H3', 'h4' => 'H4', 'b' => 'Bold text' ) ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s   = $this->get_settings_for_display();
		$tag = in_array( $s['tag'], array( 'h3', 'h4', 'b' ), true ) ? $s['tag'] : 'h3';
		echo '<div class="db-w db-sgrid">';
		foreach ( (array) $s['items'] as $it ) {
			$wide = 'yes' === $it['wide'];
			$col  = sanitize_hex_color( $it['color'] );
			$alt  = wp_strip_all_tags( $it['title'] ) . ' by DeviceBee';
			echo '<article class="db-sc' . ( $wide ? ' db-w2 w2' : '' ) . '" style="--c:' . esc_attr( $col ? $col : '#1e7bff' ) . '"><div class="db-mini">';
			if ( $wide ) {
				echo $this->img( $it['image'], 'medium', array( 'loading' => 'lazy', 'alt' => $alt ) ) . $this->img( $it['image2'], 'medium', array( 'loading' => 'lazy', 'alt' => $alt ) ); // phpcs:ignore
			} else {
				echo $this->img( $it['image'], 'medium', array( 'loading' => 'lazy', 'alt' => '', 'class' => 'db-bgi' ) ); // phpcs:ignore
				echo '<div class="db-mc" aria-hidden="true"><div class="db-mh">' . esc_html( $it['mini_title'] ) . '<span>' . esc_html( $it['mini_tag'] ) . '</span></div>';
				foreach ( $this->lines( $it['rows'] ) as $row ) {
					$p = array_map( 'trim', explode( '|', $row ) );
					echo '<div class="db-mr"><i>' . db_ic( $it['icon'], 14 ) . '</i><div>' . esc_html( $p[0] ) . '<small>' . esc_html( isset( $p[1] ) ? $p[1] : '' ) . '</small></div></div>'; // phpcs:ignore
				}
				echo '</div>';
			}
			echo '</div><div class="db-sc-tx"><' . $tag . ' class="db-sc-t">' . esc_html( $it['title'] ) . '</' . $tag . '> <p>' . esc_html( $it['text'] ) . '</p></div>';
			if ( $it['link_text'] ) {
				echo '<a class="db-lnk" href="' . esc_url( $this->link_url( $it['link'] ) ) . '">' . esc_html( $it['link_text'] ) . ' →</a>';
			}
			echo '</article>';
		}
		echo '</div>';
	}
}

/* ---------- Projects rail ---------- */
class Projects_Rail extends V3_Base {
	public function get_name() { return 'db-rail'; }
	public function get_title() { return 'Projects Rail (3D cards)'; }
	public function get_icon() { return 'eicon-slider-push'; }
	protected function register_controls() {
		$this->start_controls_section( 'c', array( 'label' => 'Projects' ) );
		$this->add_control( 'source', array( 'label' => 'Show', 'type' => Controls_Manager::SELECT, 'default' => 'featured', 'options' => array( 'all' => 'All projects', 'featured' => 'Featured projects only' ) ) );
		$this->add_control( 'count', array( 'label' => 'Number of projects', 'type' => Controls_Manager::NUMBER, 'default' => 12, 'min' => 1, 'max' => 40 ) );
		$this->add_control( 'filters', array( 'label' => 'Category filters', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
		$this->add_control( 'heading', array( 'label' => 'Title tag', 'type' => Controls_Manager::SELECT, 'default' => 'h3', 'options' => array( 'h3' => 'H3', 'h4' => 'H4' ) ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s    = $this->get_settings_for_display();
		$args = array( 'post_type' => 'project', 'posts_per_page' => max( 1, (int) $s['count'] ), 'orderby' => 'menu_order', 'order' => 'ASC', 'no_found_rows' => true );
		if ( 'featured' === $s['source'] ) {
			$args['meta_query'] = array( array( 'key' => '_dbc_featured', 'value' => '1' ) ); // phpcs:ignore
		}
		$q = new \WP_Query( $args );
		if ( ! $q->have_posts() ) {
			echo '<p>Add projects under Projects in wp-admin and tick “Feature this project”.</p>';
			return;
		}
		$h    = 'h4' === $s['heading'] ? 'h4' : 'h3';
		$used = array();
		$html = '';
		foreach ( $q->posts as $p ) {
			$terms = get_the_terms( $p->ID, 'project_category' );
			$terms = $terms && ! is_wp_error( $terms ) ? $terms : array();
			foreach ( $terms as $t ) {
				$used[ $t->slug ] = $t->name;
			}
			$url   = get_permalink( $p );
			$html .= '<article class="db-pj" data-c="' . esc_attr( implode( ' ', wp_list_pluck( $terms, 'slug' ) ) ) . '"><a class="db-pv" href="' . esc_url( $url ) . '" style="--c:' . esc_attr( db_project_color( $p->ID ) ) . '" aria-label="' . esc_attr( get_the_title( $p ) ) . '">' . ( $terms ? '<em>' . esc_html( $terms[0]->name ) . '</em>' : '' ) . db_project_image( $p->ID ) . '<span class="db-vw">View case study →</span></a><div class="db-pb"><' . $h . '><a href="' . esc_url( $url ) . '">' . esc_html( get_the_title( $p ) ) . '</a></' . $h . '><p>' . esc_html( wp_trim_words( get_the_excerpt( $p ), 14 ) ) . '</p><div class="db-ms">';
			foreach ( array_slice( dbc_project_stats( $p->ID ), 0, 2 ) as $st ) {
				$html .= '<div><b>' . esc_html( $st[0] ) . '</b><span>' . esc_html( $st[1] ) . '</span></div>';
			}
			$html .= '</div></div></article>';
		}
		wp_reset_postdata();
		echo '<div class="db-w db-railw"><div class="db-pbar">';
		if ( 'yes' === $s['filters'] && count( $used ) > 1 ) {
			echo '<div class="db-filters" role="group" aria-label="Filter projects"><button type="button" class="on" data-f="*">All</button>';
			foreach ( $used as $slug => $name ) {
				echo '<button type="button" data-f="' . esc_attr( $slug ) . '">' . esc_html( $name ) . '</button>';
			}
			echo '</div>';
		} else {
			echo '<span></span>';
		}
		echo '<div class="db-ctl"><button type="button" class="db-pp" aria-label="Previous project">←</button><button type="button" class="db-pn" aria-label="Next project">→</button></div></div><div class="db-rail">' . $html . '</div></div>'; // phpcs:ignore
	}
}

/* ---------- Line icon tile (matches the header and services icons) ---------- */
class Icon_Tile extends V3_Base {
	public function get_name() { return 'db-icon'; }
	public function get_title() { return 'Icon Tile'; }
	public function get_icon() { return 'eicon-favorite'; }
	protected function register_controls() {
		$this->start_controls_section( 'c', array( 'label' => 'Icon' ) );
		$this->add_control( 'icon', array( 'label' => 'Icon', 'type' => Controls_Manager::SELECT, 'options' => db_icon_options(), 'default' => 'spark' ) );
		$this->end_controls_section();
	}
	protected function render() {
		$s = $this->get_settings_for_display();
		echo '<span class="db-ici">' . db_ic( $s['icon'], 22 ) . '</span>'; // phpcs:ignore
	}
}
