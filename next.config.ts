import type { NextConfig } from "next";

const UM_ANO = 60 * 60 * 24 * 365;

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  poweredByHeader: false,
  compress: true,

  images: {
    // AVIF primeiro (menor), WebP como alternativa
    formats: ["image/avif", "image/webp"],

    // Larguras geradas para imagens "responsivas" (prop `sizes`).
    // As imagens-fonte têm no máximo 1600px, por isso não vale a pena
    // gerar variantes maiores (evita trabalho e cache desnecessários).
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
    // Larguras para imagens de tamanho fixo (logótipo, miniaturas)
    imageSizes: [32, 48, 64, 96, 128, 256, 384],

    // Qualidades permitidas (o Next 16 só aceita as listadas aqui).
    // 75 = qualidade por defeito | 60 = fundos escurecidos (hero)
    qualities: [60, 75],

    // Imagens otimizadas ficam em cache 30 dias na CDN/servidor
    minimumCacheTTL: 60 * 60 * 24 * 30,

    // Não há imagens remotas: todas vêm de /public/imagens.
    // Se vier a usar imagens externas, declare-as aqui, ex.:
    // remotePatterns: [{ protocol: "https", hostname: "exemplo.com" }],
    remotePatterns: [],
  },

  experimental: {
    // Importa apenas os ícones usados (reduz o JS do cliente)
    optimizePackageImports: ["lucide-react"],
  },

  async headers() {
    return [
      {
        // Ficheiros estáticos de /public/imagens (ex.: og-image, favicon)
        // por defeito o Next serve /public com max-age=0 (sem cache)
        source: "/imagens/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${60 * 60 * 24 * 30}, stale-while-revalidate=${UM_ANO}`,
          },
        ],
      },
      {
        source: "/logo.svg",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${60 * 60 * 24 * 30}, stale-while-revalidate=${UM_ANO}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
