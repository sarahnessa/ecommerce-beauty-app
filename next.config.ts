import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_CHECKOUT_API_URL:
      process.env.NEXT_PUBLIC_CHECKOUT_API_URL ?? '',
  },
  trailingSlash: true,
};

export default nextConfig;
