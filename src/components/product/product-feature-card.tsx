import { ProductFeature } from "@/data/products"

interface ProductFeatureCardProps {
    feature: ProductFeature
}

export function ProductFeatureCard({ feature }: ProductFeatureCardProps) {
    return (
        <div className="border p-8 flex items-center justify-center">
            <div className="flex flex-col items-start">
                <span className="text-xl lg:text-2xl font-medium">{feature.title}</span>
                <p className="text-sm lg:text-base">{feature.description}</p>
            </div>
        </div>
    )
}