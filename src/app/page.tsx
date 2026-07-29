import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { HomeClient } from "@/components/home/home-client";

export const metadata: Metadata = buildMetadata({
  title: "Soluções de Conectividade para o Agronegócio",
  description:
    "A Innovatech Telecom desenvolve soluções de rede 4G e 5G privadas para o agronegócio — conectividade de longo alcance para monitoramento, IoT, voz e vídeo no campo.",
  canonicalPath: "/",
  ogImagePath: "/homepage_banner.png",
});

export default function Home() {
  return <HomeClient />;
}
