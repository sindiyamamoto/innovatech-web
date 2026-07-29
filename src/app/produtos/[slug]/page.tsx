import { ProductBenefitsList } from "@/components/product/product-benefits-list";
import { ProductDescription } from "@/components/product/product-description";
import { ProductDetailsBanner } from "@/components/product/product-details-banner";
import { ProductFeaturesGrid } from "@/components/product/product-features-grid";
import { ProductGallery } from "@/components/product/product-gallery";
import { findProductBySlug } from "@/helpers";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovatechtelecom.com";

interface PageParams {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(slug);
  if (!product) notFound();
  return buildMetadata({
    title: product.name,
    description: product.shortDescription,
    canonicalPath: `/produtos/${slug}`,
  });
}

export default async function ProdutoDetalhes({ params }: PageParams) {
  const { slug } = await params;

  const product = findProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Produtos", url: `${siteUrl}/produtos` },
    { name: product.name, url: `${siteUrl}/produtos/${product.slug}` },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailsBanner productName={product.name} />
      <div className="py-24 px-5 max-w-7xl mx-auto w-full space-y-10">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ProductDescription
            name={product.name}
            description={product.description}
            usageModes={product.usageModes}
            sideImage={product.sideImage}
          />

          <div className="space-y-10">
            <ProductFeaturesGrid features={product.features} />

            <ProductBenefitsList benefits={product.benefits} />
          </div>
        </section>

        <ProductGallery photos={product.photos} />
      </div>
    </div>
  );
}
