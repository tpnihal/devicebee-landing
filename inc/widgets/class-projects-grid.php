<?php
namespace DeviceBee\Widgets;

use Elementor\Widget_Base;
use Elementor\Controls_Manager;

defined( 'ABSPATH' ) || exit;

class Projects_Grid extends Widget_Base {
	public function get_name() { return 'dbc-projects'; }
	public function get_title() { return 'Projects Grid'; }
	public function get_icon() { return 'eicon-gallery-grid'; }
	public function get_categories() { return array( 'devicebee' ); }
	public function get_keywords() { return array( 'projects', 'portfolio', 'work', 'case study' ); }

	protected function register_controls() {
		$terms = get_terms( array( 'taxonomy' => 'project_category', 'hide_empty' => false ) );
		$cats  = array();
		if ( ! is_wp_error( $terms ) ) {
			foreach ( $terms as $t ) {
				$cats[ $t->slug ] = $t->name;
			}
		}
		$this->start_controls_section( 'query', array( 'label' => __( 'Projects', 'devicebee' ) ) );
		$this->add_control( 'source', array(
			'label'   => __( 'Show', 'devicebee' ),
			'type'    => Controls_Manager::SELECT,
			'default' => 'all',
			'options' => array( 'all' => __( 'All projects', 'devicebee' ), 'featured' => __( 'Featured projects only', 'devicebee' ) ),
		) );
		$this->add_control( 'categories', array(
			'label'       => __( 'Limit to categories', 'devicebee' ),
			'type'        => Controls_Manager::SELECT2,
			'multiple'    => true,
			'options'     => $cats,
			'label_block' => true,
		) );
		$this->add_control( 'count', array( 'label' => __( 'Number of projects', 'devicebee' ), 'type' => Controls_Manager::NUMBER, 'default' => 6, 'min' => 1, 'max' => 60 ) );
		$this->add_control( 'orderby', array(
			'label'   => __( 'Order', 'devicebee' ),
			'type'    => Controls_Manager::SELECT,
			'default' => 'menu_order',
			'options' => array( 'menu_order' => __( 'Manual order (Order field)', 'devicebee' ), 'date' => __( 'Newest first', 'devicebee' ), 'title' => __( 'Title A-Z', 'devicebee' ) ),
		) );
		$this->add_control( 'filters', array( 'label' => __( 'Show category filters', 'devicebee' ), 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );
		$this->add_responsive_control( 'columns', array(
			'label'          => __( 'Columns', 'devicebee' ),
			'type'           => Controls_Manager::SELECT,
			'default'        => '3',
			'tablet_default' => '2',
			'mobile_default' => '1',
			'options'        => array( '1' => '1', '2' => '2', '3' => '3', '4' => '4' ),
			'selectors'      => array( '{{WRAPPER}} .dbc-pgrid' => 'grid-template-columns: repeat({{VALUE}}, minmax(0, 1fr));' ),
		) );
		$this->add_control( 'heading', array( 'label' => __( 'Title tag', 'devicebee' ), 'type' => Controls_Manager::SELECT, 'default' => 'h3', 'options' => array( 'h2' => 'H2', 'h3' => 'H3', 'h4' => 'H4' ) ) );
		$this->end_controls_section();

		$this->start_controls_section( 'style', array( 'label' => __( 'Cards', 'devicebee' ), 'tab' => Controls_Manager::TAB_STYLE ) );
		$this->add_control( 'card_bg', array( 'label' => __( 'Background', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-pcard' => 'background-color: {{VALUE}};' ) ) );
		$this->add_control( 'title_color', array( 'label' => __( 'Title color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-pcard__title a' => 'color: {{VALUE}};' ) ) );
		$this->add_control( 'text_color', array( 'label' => __( 'Text color', 'devicebee' ), 'type' => Controls_Manager::COLOR, 'selectors' => array( '{{WRAPPER}} .dbc-pcard__text' => 'color: {{VALUE}};' ) ) );
		$this->add_responsive_control( 'gap', array(
			'label'      => __( 'Gap', 'devicebee' ),
			'type'       => Controls_Manager::SLIDER,
			'size_units' => array( 'px' ),
			'range'      => array( 'px' => array( 'min' => 0, 'max' => 60 ) ),
			'selectors'  => array( '{{WRAPPER}} .dbc-pgrid' => 'gap: {{SIZE}}{{UNIT}};' ),
		) );
		$this->end_controls_section();
	}

	protected function render() {
		$s    = $this->get_settings_for_display();
		$args = array(
			'post_type'           => 'project',
			'posts_per_page'      => max( 1, (int) $s['count'] ),
			'orderby'             => $s['orderby'],
			'order'               => 'date' === $s['orderby'] ? 'DESC' : 'ASC',
			'no_found_rows'       => true,
			'ignore_sticky_posts' => true,
		);
		if ( 'featured' === $s['source'] ) {
			$args['meta_query'] = array( array( 'key' => '_dbc_featured', 'value' => '1' ) ); // phpcs:ignore
		}
		if ( ! empty( $s['categories'] ) ) {
			$args['tax_query'] = array( array( 'taxonomy' => 'project_category', 'field' => 'slug', 'terms' => (array) $s['categories'] ) ); // phpcs:ignore
		}
		$q = new \WP_Query( $args );
		if ( ! $q->have_posts() ) {
			if ( \Elementor\Plugin::$instance->editor->is_edit_mode() ) {
				echo '<p>' . esc_html__( 'No projects yet. Add them under Projects in wp-admin.', 'devicebee' ) . '</p>';
			}
			return;
		}

		if ( 'yes' === $s['filters'] ) {
			$used = array();
			foreach ( $q->posts as $p ) {
				$ts = get_the_terms( $p->ID, 'project_category' );
				if ( $ts && ! is_wp_error( $ts ) ) {
					foreach ( $ts as $t ) {
						$used[ $t->slug ] = $t->name;
					}
				}
			}
			asort( $used );
			echo '<div class="dbc-filters" role="group" aria-label="' . esc_attr__( 'Filter projects', 'devicebee' ) . '">';
			echo '<button type="button" class="is-active" aria-pressed="true" data-filter="*">' . esc_html__( 'All', 'devicebee' ) . '</button>';
			foreach ( $used as $slug => $name ) {
				echo '<button type="button" aria-pressed="false" data-filter="' . esc_attr( $slug ) . '">' . esc_html( $name ) . '</button>';
			}
			echo '</div>';
		}

		echo '<div class="dbc-pgrid">';
		foreach ( $q->posts as $p ) {
			echo dbc_project_card( $p->ID, $s['heading'] ); // phpcs:ignore
		}
		echo '</div>';
		wp_reset_postdata();
	}
}
