import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/quemsomos/index.php",
        destination: "/quem-somos",
        permanent: true,
      },
      {
        source: "/quemsomos",
        destination: "/quem-somos",
        permanent: true,
      },
      {
        source: "/faleconosco/index.php",
        destination: "/fale-conosco",
        permanent: true,
      },
      {
        source: "/faleconosco",
        destination: "/fale-conosco",
        permanent: true,
      },
      {
        source: "/produtos/index.php",
        destination: "/produtos",
        permanent: true,
      },
      {
        source: "/servicos/index.php",
        destination: "/servicos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

