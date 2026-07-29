import { ProductFeatureCard } from "@/components/product/product-feature-card";
import { ProductFeature } from "@/data/products";

interface ProductFeaturesGridProps {
    features: ProductFeature[];
}

export function ProductFeaturesGrid({
    features,
}: ProductFeaturesGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature) => (
                <ProductFeatureCard
                    key={feature.title}
                    feature={feature}
                />
            ))}
        </div>
    );
}