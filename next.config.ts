import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/t/p/**',
      },
      {
        protocol: 'https',
        hostname: 'uploadfiles.clairdev.com',
        port: '',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'uploadfiles.clairdev.com',
        port: '',
        pathname: '/api/display/**',
      },
      {
        protocol: 'https',
        hostname: 'laboitedechocolat.clairdev.com',
        port: '',
        pathname: '/api/image/masked/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/image/masked/**',
      },
      {
        protocol: 'https',
        hostname: 'laboitedechocolat.clairdev.com',
        port: '',
        pathname: '/api/image/og/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/image/og/**',
      },
      {
        protocol: 'https',
        hostname: 'laboitedechocolat.clairdev.com',
        port: '',
        pathname: '/api/image/og-default',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/image/og-default',
      },
    ],
    qualities: [50, 75, 100],
    // Chaque taille est écrite en toutes lettres dans le HTML pour CHAQUE image :
    // les 15 tailles par défaut pesaient plus de 500 Ko sur /films.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [96, 256, 384],
  },
};

export default nextConfig;
