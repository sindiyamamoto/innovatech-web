import { Product } from "@/data/products"
import { ProductSpecCard } from "./product-spec-card"

interface ProductSpecCardsListProps {
    products: Product[]
}

export function ProductSpecCardsList({products}: ProductSpecCardsListProps) {
    return (
        <div className="w-full flex flex-col gap-20">
            {products.map((product, idx) => {
                const isOdd = (idx + 1) % 2 != 0

                if (isOdd) {
                    return (
                        <ProductSpecCard
                            key={product.slug}
                            name={product.name}
                            description={product.shortDescription}
                            benefits={product.benefits}
                            image={product.thumbnail}
                            imageAlt={product.thumbnailAlt}
                            slug={product.slug}
                        />
                    )
                } else {
                    return (
                        <ProductSpecCard
                            key={product.slug}
                            name={product.name}
                            description={product.shortDescription}
                            benefits={product.benefits}
                            image={product.thumbnail}
                            imageAlt={product.thumbnailAlt}
                            slug={product.slug}
                            reverse
                        />
                    )
                }
            })}
        </div>
    )
}