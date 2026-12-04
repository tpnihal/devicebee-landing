<?php
namespace DeviceBee\Widgets;

use Elementor\Widget_Base;
use Elementor\Controls_Manager;
use Elementor\Repeater;

defined( 'ABSPATH' ) || exit;

class FAQ extends Widget_Base {
	public function get_name() { return 'dbc-faq'; }
	public function get_title() { return 'FAQ + Schema'; }
	public function get_icon() { return 'eicon-accordion'; }
	public function get_categories() { return array( 'devicebee' ); }
	public function get_keywords() { return array( 'faq', 'accordion', 'questions', 'schema', 'seo' ); }

	protected function register_controls() {
		$this->start_controls_section( 'content', array( 'label' => __( 'Questions', 'devicebee' ) ) );
		$r = new Repeater();
		$r->add_control( 'question', array( 'label' => __( 'Question', 'devicebee' ), 'type' => Controls_Manager::TEXT, 'label_block' => true, 'default' => 'Question' ) );
		$r->add_control( 'answer', array( 'label' => __( 'Answer', 'devicebee' ), 'type' => Controls_Manager::WYSIWYG, 'default' => 'Answer' ) );
		$this->add_control( 'items', array(
			'label'       => __( 'Items', 'devicebee' ),
			'type'        => Controls_Manager::REPEATER,
			'fields'      => $r->get_controls(),
			'title_field' => '{{{ question }}}',
		) );
		$this->add_control( 'schema', array( 'label' => __( 'Add FAQPage schema (Google)', 'devicebee' ), 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
		$this->add_control( 'open_first', array( 'label' => __( 'Open the first question', 'devicebee' ), 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
		$this->add_control( 'q_tag', array( 'label' => __( 'Question tag', 'devicebee' ), 'type' => Controls_Manager::SELECT, 'default' => 'h3', 'options' => array( 'h3' => 'H3', 'h4' => 'H4', 'span' => 'span' ) ) );
		$this->end_controls_section();

		$this->start_controls_section( 'style', array( 'label' => __( 'Style', 'devicebee' ), 'tab' => Controls_Manager::TAB_STYLE ) );
		$this->add_control( 'q_color', array( 'label' => __( 'Question color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-faq__q' => 'color: {{VALUE}};' ) ) );
		$this->add_control( 'a_color', array( 'label' => __( 'Answer color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-faq__a' => 'color: {{VALUE}};' ) ) );
		$this->add_control( 'item_bg', array( 'label' => __( 'Item background', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-faq__item' => 'background-color: {{VALUE}};' ) ) );
		$this->end_controls_section();
	}

	protected function render() {
		$s     = $this->get_settings_for_display();
		$items = isset( $s['items'] ) ? (array) $s['items'] : array();
		$tag   = in_array( $s['q_tag'], array( 'h3', 'h4', 'span' ), true ) ? $s['q_tag'] : 'h3';
		$ld    = array();
		echo '<div class="dbc-faq">';
		foreach ( $items as $i => $it ) {
			$open = ( 0 === $i && 'yes' === $s['open_first'] ) ? ' open' : '';
			echo '<details class="dbc-faq__item"' . $open . '><summary><' . $tag . ' class="dbc-faq__q">' . esc_html( $it['question'] ) . '</' . $tag . '><span class="dbc-faq__icon" aria-hidden="true"></span></summary>';
			echo '<div class="dbc-faq__a">' . wp_kses_post( wpautop( $it['answer'] ) ) . '</div></details>';
			$ld[] = array(
				'@type'          => 'Question',
				'name'           => wp_strip_all_tags( $it['question'] ),
				'acceptedAnswer' => array( '@type' => 'Answer', 'text' => wp_strip_all_tags( $it['answer'] ) ),
			);
		}
		echo '</div>';
		if ( 'yes' === $s['schema'] && $ld ) {
			echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => $ld ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>';
		}
	}
}
