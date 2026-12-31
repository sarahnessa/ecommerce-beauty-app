import type { NextConfig } from 'next';

// Check if explicitly building for GitHub Pages
const isGitHubPages = process.env.IS_GITHUB_PAGES === 'true';
const repoName = '/ecommerce-beauty-app';

const nextConfig: NextConfig = {
  output: isGitHubPages ? 'export' : undefined,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? repoName : '',
    NEXT_PUBLIC_CHECKOUT_API_URL:
      process.env.NEXT_PUBLIC_CHECKOUT_API_URL ?? '',
    NEXT_PUBLIC_EMAILJS_SERVICE_ID: process.env.VITE_EMAILJS_SERVICE_ID ?? '',
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: process.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: process.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
  },
  basePath: isGitHubPages ? repoName : '',
  assetPrefix: isGitHubPages ? `${repoName}/` : '',
  trailingSlash: true,
};

export default nextConfig;
