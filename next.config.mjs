/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true, // ✅ نوقف تحسين الصور
  },
  output: 'export', // 🔄 يجعل المشروع جاهزًا للتصدير كـ static (مطلوب لـ GitHub Pages)
  trailingSlash: true, // 🧭 يضيف / لنهاية الروابط لتحسين التوافق
}

export default nextConfig
