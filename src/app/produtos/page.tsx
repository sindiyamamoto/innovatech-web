import { buildMetadata } from "@/lib/seo/metadata";
import { ProductSpecCardsList } from "@/components/product/product-spec-cards-list";
import { products } from "@/data/products";

export const metadata = buildMetadata({
  title: "Produtos",
  description:
    "Conheça a linha completa de produtos Innovatech Telecom para conectividade rural: uRede LTE 4G-AGRO (femtocell agrícola), AgroNet LTE-M, AgroNet LTE-IoT e AgroNet 5G — soluções de banda larga e IoT para o agronegócio.",
  canonicalPath: "/produtos",
});

export default function Produtos() {
  return (
    <div className="max-w-7xl mx-auto py-24 px-8">
      <ProductSpecCardsList products={products}/>
    </div>
  )
}
