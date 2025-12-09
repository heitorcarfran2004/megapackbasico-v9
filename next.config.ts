import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // This allows the Next.js dev server to accept requests from the
  // Firebase Studio origin.
  allowedDevOrigins: [
    '6000-firebase-megapack-bsico-1764185602346.cluster-zhw3w37rxzgkutusbbhib6qhra.cloudworkstations.dev',
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;