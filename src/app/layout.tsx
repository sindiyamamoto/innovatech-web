import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ToastProvider } from "@/components/toast-provider";
import { buildOrganizationJsonLd } from "@/lib/seo/jsonld";
import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovatechtelecom.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Innovatech Telecom",
    template: "%s | Innovatech Telecom",
  },
  description:
    "Engenharia avançada em telecomunicações. Desenvolvemos soluções em hardware, software embarcado, conectividade celular privada (até 5G), VoLTE e IoT.",
};

const orgJsonLd = buildOrganizationJsonLd({
  name: "Innovatech Telecom",
  url: siteUrl,
  logo: `${siteUrl}/innovatech_logo.png`,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  );
}
