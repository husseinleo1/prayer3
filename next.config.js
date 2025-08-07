/** @type {import('next').NextConfig} */
const nextConfig = {
  // 🔥 مهم جداً للنشر على Netlify

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig;
