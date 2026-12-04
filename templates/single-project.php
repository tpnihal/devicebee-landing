<?php
/**
 * Single project (case study) template.
 */
defined( 'ABSPATH' ) || exit;
get_header();
while ( have_posts() ) :
	the_post();
	$pid      = get_the_ID();
	$terms    = get_the_terms( $pid, 'project_category' );
	$techs    = get_the_terms( $pid, 'project_tech' );
	$stats    = dbc_project_stats( $pid );
	$features = dbc_project_lines( $pid, 'features' );
	$facts    = array(
		__( 'Client', 'devicebee' )    => get_post_meta( $pid, '_dbc_client', true ),
		__( 'Market', 'devicebee' )    => get_post_meta( $pid, '_dbc_location', true ),
		__( 'Platforms', 'devicebee' ) => get_post_meta( $pid, '_dbc_platforms', true ),
		__( 'Services', 'devicebee' )  => get_post_meta( $pid, '_dbc_services', true ),
		__( 'Launched', 'devicebee' )  => get_post_meta( $pid, '_dbc_year', true ),
	);
	$links = array(
		'appstore'  => array( get_post_meta( $pid, '_dbc_appstore', true ), 'App Store', 'apple' ),
		'playstore' => array( get_post_meta( $pid, '_dbc_playstore', true ), 'Google Play', 'play' ),
		'website'   => array( get_post_meta( $pid, '_dbc_website', true ), __( 'Visit website', 'devicebee' ), 'globe' ),
	);
	?>
	<main id="content" class="dbc-main dbc-project">
		<section class="dbc-phero">
			<div class="dbc-wrap dbc-phero__grid">
				<div>
					<nav class="dbc-crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'devicebee' ); ?>">
						<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'devicebee' ); ?></a> /
						<a href="<?php echo esc_url( home_url( '/portfolio/' ) ); ?>"><?php esc_html_e( 'Portfolio', 'devicebee' ); ?></a> /
						<span aria-current="page"><?php the_title(); ?></span>
					</nav>
					<?php if ( $terms && ! is_wp_error( $terms ) ) : ?>
						<div class="dbc-chips">
							<?php foreach ( $terms as $t ) : ?>
								<a class="dbc-chip dbc-chip--dark" href="<?php echo esc_url( get_term_link( $t ) ); ?>"><?php echo esc_html( $t->name ); ?></a>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
					<h1 class="dbc-phero__title"><?php the_title(); ?></h1>
					<?php if ( has_excerpt() ) : ?><p class="dbc-phero__lead"><?php echo esc_html( get_the_excerpt() ); ?></p><?php endif; ?>
					<div class="dbc-phero__links">
						<?php foreach ( $links as $l ) : if ( $l[0] ) : ?>
							<a class="dbc-btn dbc-btn--ghost" href="<?php echo esc_url( $l[0] ); ?>" target="_blank" rel="noopener"><?php echo dbc_icon( $l[2], 18 ) . ' ' . esc_html( $l[1] ); // phpcs:ignore ?></a>
						<?php endif; endforeach; ?>
						<a class="dbc-btn dbc-btn--primary" href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>"><?php esc_html_e( 'Build an app like this', 'devicebee' ); ?></a>
					</div>
				</div>
				<?php if ( has_post_thumbnail() ) : ?>
					<div class="dbc-phero__media"><?php the_post_thumbnail( 'large', array( 'loading' => 'eager', 'fetchpriority' => 'high', 'sizes' => '(max-width: 900px) 100vw, 560px' ) ); ?></div>
				<?php endif; ?>
			</div>
		</section>

		<?php if ( $stats ) : ?>
			<section class="dbc-wrap dbc-pstats" aria-label="<?php esc_attr_e( 'Results', 'devicebee' ); ?>">
				<?php foreach ( $stats as $s ) : ?>
					<div><strong><?php echo esc_html( $s[0] ); ?></strong><span><?php echo esc_html( $s[1] ); ?></span></div>
				<?php endforeach; ?>
			</section>
		<?php endif; ?>

		<section class="dbc-wrap dbc-pbody">
			<div class="dbc-pbody__content dbc-prose">
				<?php the_content(); ?>
				<?php if ( $features ) : ?>
					<h2><?php esc_html_e( 'Key features', 'devicebee' ); ?></h2>
					<ul class="dbc-checklist">
						<?php foreach ( $features as $ft ) : ?><li><?php echo dbc_icon( 'check', 18 ) . esc_html( $ft ); // phpcs:ignore ?></li><?php endforeach; ?>
					</ul>
				<?php endif; ?>
			</div>
			<aside class="dbc-pbody__facts">
				<h2 class="screen-reader-text"><?php esc_html_e( 'Project facts', 'devicebee' ); ?></h2>
				<dl>
					<?php foreach ( $facts as $k => $v ) : if ( $v ) : ?>
						<div><dt><?php echo esc_html( $k ); ?></dt><dd><?php echo esc_html( $v ); ?></dd></div>
					<?php endif; endforeach; ?>
					<?php if ( $techs && ! is_wp_error( $techs ) ) : ?>
						<div><dt><?php esc_html_e( 'Technologies', 'devicebee' ); ?></dt><dd class="dbc-chips"><?php foreach ( $techs as $t ) { echo '<span class="dbc-chip">' . esc_html( $t->name ) . '</span>'; } ?></dd></div>
					<?php endif; ?>
				</dl>
				<a class="dbc-btn dbc-btn--primary dbc-btn--block" href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>"><?php esc_html_e( 'Get a free quote', 'devicebee' ); ?></a>
			</aside>
		</section>

		<?php
		$related_args = array( 'post_type' => 'project', 'posts_per_page' => 3, 'post__not_in' => array( $pid ), 'no_found_rows' => true, 'orderby' => 'menu_order', 'order' => 'ASC' );
		if ( $terms && ! is_wp_error( $terms ) ) {
			$related_args['tax_query'] = array( array( 'taxonomy' => 'project_category', 'field' => 'term_id', 'terms' => wp_list_pluck( $terms, 'term_id' ) ) ); // phpcs:ignore
		}
		$related = get_posts( $related_args );
		if ( count( $related ) < 3 ) {
			$related = array_merge( $related, get_posts( array( 'post_type' => 'project', 'posts_per_page' => 3 - count( $related ), 'post__not_in' => array_merge( array( $pid ), wp_list_pluck( $related, 'ID' ) ), 'no_found_rows' => true ) ) );
		}
		if ( $related ) :
			?>
			<section class="dbc-section dbc-section--soft">
				<div class="dbc-wrap">
					<h2 class="dbc-h2"><?php esc_html_e( 'More projects', 'devicebee' ); ?></h2>
					<div class="dbc-pgrid">
						<?php foreach ( $related as $r ) { echo dbc_project_card( $r->ID ); } // phpcs:ignore ?>
					</div>
				</div>
			</section>
		<?php endif; ?>

		<section class="dbc-cta">
			<div class="dbc-wrap dbc-cta__inner">
				<h2><?php esc_html_e( 'Have an app idea? Let’s build it together.', 'devicebee' ); ?></h2>
				<p><?php esc_html_e( 'Talk to our Dubai team about scope, timeline and budget. Free consultation, no obligation.', 'devicebee' ); ?></p>
				<a class="dbc-btn dbc-btn--light" href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>"><?php esc_html_e( 'Start your project', 'devicebee' ); ?></a>
			</div>
		</section>
	</main>
	<?php
endwhile;
get_footer();
