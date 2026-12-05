/** Static export: `next build` writes plain HTML/CSS/JS to out/, deployable on any static host. */
export default {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};
