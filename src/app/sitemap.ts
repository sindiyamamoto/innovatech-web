import { products } from "@/data/products";
import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovatechtelecom.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { route: "", priority: 1.0, changeFrequency: "weekly" as const },
    { route: "/quem-somos", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/servicos", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/produtos", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/fale-conosco", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/mapa", priority: 0.5, changeFrequency: "monthly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((item) => ({
    url: `${siteUrl}${item.route}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/produtos/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}

