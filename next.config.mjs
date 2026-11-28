/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/about/:path*", destination: "/", permanent: false },
      { source: "/menu/:path*", destination: "/", permanent: false },
      { source: "/reservation/:path*", destination: "/", permanent: false },
      { source: "/reservations/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
