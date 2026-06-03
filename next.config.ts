import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rxfyagizwcgimoyndlca.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev',
      },
      {
        protocol: 'https',
        hostname: 'cdn.mouridisme.sn',
      },
      {
        protocol: 'https',
        hostname: 'cdn.mouridisme.info',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

export default nextConfig;
