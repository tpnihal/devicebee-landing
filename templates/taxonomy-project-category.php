<?php
/**
 * Project category archive.
 */
defined( 'ABSPATH' ) || exit;
get_header();
$term = get_queried_object();
?>
<main id="content" class="dbc-main">
	<section class="dbc-phero dbc-phero--compact">
		<div class="dbc-wrap">
			<nav class="dbc-crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'devicebee' ); ?>">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'devicebee' ); ?></a> /
				<a href="<?php echo esc_url( home_url( '/portfolio/' ) ); ?>"><?php esc_html_e( 'Portfolio', 'devicebee' ); ?></a> /
				<span aria-current="page"><?php echo esc_html( $term->name ); ?></span>
			</nav>
			<h1 class="dbc-phero__title"><?php echo esc_html( sprintf( __( '%s app projects', 'devicebee' ), $term->name ) ); ?></h1>
			<?php if ( $term->description ) : ?><p class="dbc-phero__lead"><?php echo esc_html( $term->description ); ?></p><?php endif; ?>
		</div>
	</section>
	<section class="dbc-section">
		<div class="dbc-wrap">
			<?php if ( have_posts() ) : ?>
				<div class="dbc-pgrid">
					<?php while ( have_posts() ) { the_post(); echo dbc_project_card( get_the_ID(), 'h2' ); } // phpcs:ignore ?>
				</div>
				<?php the_posts_pagination(); ?>
			<?php else : ?>
				<p><?php esc_html_e( 'No projects in this category yet.', 'devicebee' ); ?></p>
			<?php endif; ?>
		</div>
	</section>
</main>
<?php
get_footer();
