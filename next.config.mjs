/** @type {import('next').NextConfig} */
import path from 'path';

const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Configure '@/' alias for imports from src directory
  webpack(config, { isServer }) {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.isAbsolute('@') ? '@' : path.join(process.cwd(), './src'),
    };
    return config;
  },
};

export default nextConfig;
