import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  turbopack: {
    root: __dirname,
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  poweredByHeader: false,

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },

  experimental: {
    optimizePackageImports: ['framer-motion', 'gsap'],
  },

  async redirects() {
    return [
      { source: '/doctor/practice', destination: '/doctor/appointments', permanent: false },
      { source: '/doctor/education', destination: '/doctor/academy', permanent: false },
      { source: '/doctor/education/lectures', destination: '/doctor/academy/lectures', permanent: false },
      { source: '/doctor/education/mcqs', destination: '/doctor/academy/mcqs', permanent: false },
      { source: '/doctor/education/assignments', destination: '/doctor/academy/assignments', permanent: false },
      { source: '/doctor/education/certificates', destination: '/doctor/academy/results', permanent: false },
    ];
  },
};

export default nextConfig;
