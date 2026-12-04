const nextConfig = {
  reactCompiler: true,
  compress: true,
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/brand-guidelines",
        destination: "/",
        permanent: true,
      },
      {
        source: "/brand-guidelines/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
