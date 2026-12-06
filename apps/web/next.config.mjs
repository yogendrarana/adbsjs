import { withContentCollections } from '@content-collections/next';

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['ad-bs'],
};

export default withContentCollections(nextConfig);
