import { withContentCollections } from '@content-collections/next';

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['adbsjs'],
};

export default withContentCollections(nextConfig);
