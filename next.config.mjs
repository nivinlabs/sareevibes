/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole frontend becomes plain HTML/CSS/JS in out/,
  // which Hostinger Business (shared) hosting can serve. All dynamic
  // data comes from the PHP/MySQL API in api/ at runtime.
  output: "export",
  // Emit /shop/index.html style paths so Apache serves clean URLs and
  // the product-shell rewrite in public/.htaccess works.
  trailingSlash: true,
  images: {
    // No image-optimisation server on shared hosting; product photos
    // are served as-is by /api/image.php.
    unoptimized: true,
  },
};

export default nextConfig;
