<?php
namespace DeviceBee\Widgets;

use Elementor\Widget_Base;
use Elementor\Controls_Manager;

defined( 'ABSPATH' ) || exit;

class Nav_Menu extends Widget_Base {
	public function get_name() { return 'dbc-nav-menu'; }
	public function get_title() { return 'DeviceBee Menu'; }
	public function get_icon() { return 'eicon-nav-menu'; }
	public function get_categories() { return array( 'devicebee' ); }
	public function get_keywords() { return array( 'menu', 'nav', 'navigation', 'header' ); }

	protected function register_controls() {
		$menus = array( '0' => __( 'Header location menu', 'devicebee' ) );
		foreach ( wp_get_nav_menus() as $m ) {
			$menus[ (string) $m->term_id ] = $m->name;
		}
		$this->start_controls_section( 'content', array( 'label' => __( 'Menu', 'devicebee' ) ) );
		$this->add_control( 'menu', array(
			'label'       => __( 'Menu', 'devicebee' ),
			'type'        => Controls_Manager::SELECT,
			'options'     => $menus,
			'default'     => '0',
			'description' => sprintf( '<a href="%s" target="_blank">%s</a>', admin_url( 'nav-menus.php' ), __( 'Edit menus', 'devicebee' ) ),
		) );
		$this->add_control( 'cta_text', array( 'label' => __( 'Mobile menu button', 'devicebee' ), 'type' => Controls_Manager::TEXT, 'default' => 'Get a free quote' ) );
		$this->add_control( 'cta_url', array( 'label' => __( 'Button link', 'devicebee' ), 'type' => Controls_Manager::URL, 'default' => array( 'url' => '/contact-us/' ) ) );
		$this->end_controls_section();

		$this->start_controls_section( 'style', array( 'label' => __( 'Links', 'devicebee' ), 'tab' => Controls_Manager::TAB_STYLE ) );
		$this->add_control( 'link_color', array( 'label' => __( 'Color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-nav__list > li > a' => 'color: {{VALUE}};' ) ) );
		$this->add_control( 'link_hover', array( 'label' => __( 'Hover color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-nav__list > li > a:hover' => 'color: {{VALUE}};' ) ) );
		$this->add_group_control( \Elementor\Group_Control_Typography::get_type(), array( 'name' => 'typo', 'selector' => '{{WRAPPER}} .dbc-nav__list > li > a' ) );
		$this->end_controls_section();
	}

	protected function render() {
		$s = $this->get_settings_for_display();
		echo dbc_nav_markup( (int) $s['menu'], array( 'text' => $s['cta_text'], 'url' => isset( $s['cta_url']['url'] ) ? $s['cta_url']['url'] : '' ) ); // phpcs:ignore
	}
}
