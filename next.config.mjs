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
      {
        source: "/photography",
        destination: "/imageries",
        permanent: true,
      },
      {
        source: "/buttons",
        destination: "/ui-elements#buttons",
        permanent: true,
      },
      {
        source: "/cards",
        destination: "/ui-elements#cards",
        permanent: true,
      },
      {
        source: "/modals",
        destination: "/ui-elements#modals",
        permanent: true,
      },
      {
        source: "/spacing-radius",
        destination: "/ui-elements#spacing-radius",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
