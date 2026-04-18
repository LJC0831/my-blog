/** @type {import('next').Config} */
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        pathname: '/ljc_frontend/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // 기존 설정 유지 및 최적화
  reactStrictMode: true,
};
