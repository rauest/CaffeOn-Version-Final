/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/CaffeOn-Version-Final',
  assetPrefix: '/CaffeOn-Version-Final/',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig