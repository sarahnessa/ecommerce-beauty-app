import type { NextConfig } from 'next';

// Check if explicitly building for GitHub Pages
const isGitHubPages = process.env.IS_GITHUB_PAGES === 'true';
const repoName = '/ecommerce-beauty-app';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? repoName : '',
  },
  basePath: isGitHubPages ? repoName : '',
  assetPrefix: isGitHubPages ? `${repoName}/` : '',
  trailingSlash: true,
};

export default nextConfig;
