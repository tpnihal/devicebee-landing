<?php
namespace DeviceBee\Widgets;

use Elementor\Widget_Base;
use Elementor\Controls_Manager;
use Elementor\Repeater;

defined( 'ABSPATH' ) || exit;

class Marquee extends Widget_Base {
	public function get_name() { return 'dbc-marquee'; }
	public function get_title() { return 'Logo / Text Marquee'; }
	public function get_icon() { return 'eicon-slider-push'; }
	public function get_categories() { return array( 'devicebee' ); }
	public function get_keywords() { return array( 'clients', 'logos', 'marquee', 'ticker' ); }

	protected function register_controls() {
		$this->start_controls_section( 'content', array( 'label' => __( 'Items', 'devicebee' ) ) );
		$r = new Repeater();
		$r->add_control( 'text', array( 'label' => __( 'Name', 'devicebee' ), 'type' => Controls_Manager::TEXT, 'default' => 'Client' ) );
		$r->add_control( 'logo', array( 'label' => __( 'Logo (optional)', 'devicebee' ), 'type' => Controls_Manager::MEDIA ) );
		$this->add_control( 'items', array( 'type' => Controls_Manager::REPEATER, 'fields' => $r->get_controls(), 'title_field' => '{{{ text }}}' ) );
		$this->add_control( 'speed', array( 'label' => __( 'Seconds per loop', 'devicebee' ), 'type' => Controls_Manager::NUMBER, 'default' => 40, 'selectors' => array( '{{WRAPPER}} .dbc-marquee__track' => 'animation-duration: {{VALUE}}s;' ) ) );
		$this->end_controls_section();
		$this->start_controls_section( 'style', array( 'label' => __( 'Style', 'devicebee' ), 'tab' => Controls_Manager::TAB_STYLE ) );
		$this->add_control( 'color', array( 'label' => __( 'Text color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-marquee__track li' => 'color: {{VALUE}};' ) ) );
		$this->end_controls_section();
	}

	protected function render() {
		$s     = $this->get_settings_for_display();
		$items = isset( $s['items'] ) ? (array) $s['items'] : array();
		if ( ! $items ) {
			return;
		}
		$li = function ( $it, $hidden ) {
			$h = $hidden ? ' aria-hidden="true"' : '';
			if ( ! empty( $it['logo']['url'] ) ) {
				return '<li' . $h . '><img src="' . esc_url( $it['logo']['url'] ) . '" alt="' . esc_attr( $hidden ? '' : $it['text'] ) . '" loading="lazy" decoding="async" height="40"></li>';
			}
			return '<li' . $h . '>' . esc_html( $it['text'] ) . '</li>';
		};
		echo '<div class="dbc-marquee"><ul class="dbc-marquee__track">';
		foreach ( $items as $it ) {
			echo $li( $it, false ); // phpcs:ignore
		}
		foreach ( $items as $it ) {
			echo $li( $it, true ); // phpcs:ignore
		}
		echo '</ul></div>';
	}
}
