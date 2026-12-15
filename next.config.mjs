/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://mohamed-hassan-mocha.vercel.app/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
