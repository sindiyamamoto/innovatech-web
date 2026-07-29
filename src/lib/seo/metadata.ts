import type { Metadata } from "next";

export interface BuildMetadataInput {
  title: string;
  description: string;
  /**
   * Caminho canônico relativo, sem query params.
   * Ex: "/produtos" — metadataBase definido em layout.tsx completa a URL absoluta.
   */
  canonicalPath: string;
  /** Caminho relativo da imagem OG. Padrão: "/og-default.png" */
  ogImagePath?: string;
  /** Título alternativo para OG/Twitter; usa `title` se omitido */
  ogTitle?: string;
}

/**
 * Constrói o objeto Metadata completo do Next.js para um template.
 *
 * - `alternates.canonical` é definido a partir de `canonicalPath` (sem query params).
 * - `metadataBase` é responsabilidade do layout.tsx — esta função só usa caminhos relativos.
 * - OG e Twitter Cards são totalmente preenchidos com title, description e imagem.
 */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const {
    title,
    description,
    canonicalPath,
    ogImagePath = "/og-default.png",
    ogTitle,
  } = input;

  const resolvedOgTitle = ogTitle ?? title;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: resolvedOgTitle,
      description,
      url: canonicalPath,
      images: [{ url: ogImagePath }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description,
      images: [ogImagePath],
    },
  };
}
