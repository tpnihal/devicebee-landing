<?php
namespace DeviceBee\Widgets;

use Elementor\Widget_Base;
use Elementor\Controls_Manager;

defined( 'ABSPATH' ) || exit;

class Contact_Form extends Widget_Base {
	public function get_name() { return 'dbc-contact-form'; }
	public function get_title() { return 'Enquiry Form'; }
	public function get_icon() { return 'eicon-form-horizontal'; }
	public function get_categories() { return array( 'devicebee' ); }
	public function get_keywords() { return array( 'form', 'contact', 'enquiry', 'lead', 'quote' ); }

	protected function register_controls() {
		$this->start_controls_section( 'content', array( 'label' => __( 'Form', 'devicebee' ) ) );
		$this->add_control( 'note', array(
			'type' => Controls_Manager::RAW_HTML,
			'raw'  => sprintf( __( 'Submissions are saved under <a href="%1$s" target="_blank">Enquiries</a> and emailed to the address in <a href="%2$s" target="_blank">DeviceBee settings</a>.', 'devicebee' ), admin_url( 'edit.php?post_type=dbc_lead' ), admin_url( 'admin.php?page=devicebee' ) ),
		) );
		$this->add_control( 'services', array(
			'label'       => __( 'Service options (one per line)', 'devicebee' ),
			'type'        => Controls_Manager::TEXTAREA,
			'rows'        => 6,
			'default'     => "Mobile app (iOS & Android)\nAI solution\nWeb platform\nUI/UX design\nE-commerce\nOther",
		) );
		$this->add_control( 'budgets', array(
			'label'   => __( 'Budget options (one per line, empty to hide)', 'devicebee' ),
			'type'    => Controls_Manager::TEXTAREA,
			'rows'    => 5,
			'default' => "Below AED 50,000\nAED 50,000 - 150,000\nAED 150,000 - 400,000\nAbove AED 400,000\nNot sure yet",
		) );
		$this->add_control( 'button', array( 'label' => __( 'Button text', 'devicebee' ), 'type' => Controls_Manager::TEXT, 'default' => 'Send my enquiry' ) );
		$this->add_control( 'privacy', array( 'label' => __( 'Note under the button', 'devicebee' ), 'type' => Controls_Manager::TEXT, 'default' => 'We reply within one business day. Your details stay private.' ) );
		$this->end_controls_section();
	}

	protected function render() {
		$s        = $this->get_settings_for_display();
		$uid      = 'dbcf' . $this->get_id();
		$services = array_filter( array_map( 'trim', explode( "\n", (string) $s['services'] ) ) );
		$budgets  = array_filter( array_map( 'trim', explode( "\n", (string) $s['budgets'] ) ) );
		$f = function ( $name, $label, $type = 'text', $req = false, $auto = '' ) use ( $uid ) {
			$id = $uid . '-' . $name;
			echo '<div class="dbc-form__field"><label for="' . esc_attr( $id ) . '">' . esc_html( $label ) . ( $req ? ' <span aria-hidden="true">*</span>' : '' ) . '</label>';
			echo '<input id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" type="' . esc_attr( $type ) . '"' . ( $req ? ' required' : '' ) . ( $auto ? ' autocomplete="' . esc_attr( $auto ) . '"' : '' ) . '></div>';
		};
		$sel = function ( $name, $label, $opts ) use ( $uid ) {
			$id = $uid . '-' . $name;
			echo '<div class="dbc-form__field"><label for="' . esc_attr( $id ) . '">' . esc_html( $label ) . '</label><select id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '"><option value="">' . esc_html__( 'Select', 'devicebee' ) . '</option>';
			foreach ( $opts as $o ) {
				echo '<option>' . esc_html( $o ) . '</option>';
			}
			echo '</select></div>';
		};
		echo '<form class="dbc-form" novalidate data-dbc-form>';
		echo '<div class="dbc-form__grid">';
		$f( 'name', __( 'Full name', 'devicebee' ), 'text', true, 'name' );
		$f( 'email', __( 'Work email', 'devicebee' ), 'email', true, 'email' );
		$f( 'phone', __( 'Phone / WhatsApp', 'devicebee' ), 'tel', false, 'tel' );
		$f( 'company', __( 'Company', 'devicebee' ), 'text', false, 'organization' );
		if ( $services ) {
			$sel( 'service', __( 'What do you need?', 'devicebee' ), $services );
		}
		if ( $budgets ) {
			$sel( 'budget', __( 'Estimated budget', 'devicebee' ), $budgets );
		}
		echo '<div class="dbc-form__field dbc-form__field--wide"><label for="' . esc_attr( $uid ) . '-message">' . esc_html__( 'Tell us about your project', 'devicebee' ) . ' <span aria-hidden="true">*</span></label><textarea id="' . esc_attr( $uid ) . '-message" name="message" rows="5" required></textarea></div>';
		echo '</div>';
		echo '<div class="dbc-hp" aria-hidden="true"><label>Website<input type="text" name="website_url" tabindex="-1" autocomplete="off"></label></div>';
		echo '<input type="hidden" name="ts" value=""><input type="hidden" name="action" value="dbc_lead">';
		echo '<button class="dbc-btn dbc-btn--primary dbc-form__submit" type="submit">' . esc_html( $s['button'] ) . '</button>';
		if ( $s['privacy'] ) {
			echo '<p class="dbc-form__note">' . esc_html( $s['privacy'] ) . '</p>';
		}
		echo '<p class="dbc-form__status" role="status" aria-live="polite"></p>';
		echo '</form>';
	}
}
