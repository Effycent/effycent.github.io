/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // 75 is Next's default; photos on the landing use 85 so they stay sharp.
    qualities: [75, 85],
  },
}

export default nextConfig
