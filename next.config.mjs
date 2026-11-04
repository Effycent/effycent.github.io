/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages only serves static files: build the site into out/ as plain HTML.
  output: 'export',
  // Each route becomes folder/index.html, so /armigames/privacidad works without .html.
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // There is no image server on GitHub Pages; the sources in public/ are already optimized WebP.
    unoptimized: true,
  },
}

export default nextConfig
