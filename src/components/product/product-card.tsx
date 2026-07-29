import { Product } from "@/data/products";
import { cn } from "@/helpers";
import { cva, VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const productCardVariants = cva(
  "p-8 ring-2 ring-inset ring-transparent hover:border-primary hover:ring-primary hover:bg-primary-foreground hover:text-primary transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground",
        outline: "ring-muted",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export interface ProductCardProps extends VariantProps<typeof productCardVariants> {
  product: Product;
  className?: string;
}

export function ProductCard({ product, variant, className }: ProductCardProps) {
  return (
    <div className={cn(productCardVariants({ variant, className }))}>
      <div className="space-y-12">
        <div className="space-y-2">
          <h2 className="text-3xl font-medium">{product.name}</h2>
          <span className="inline-block min-h-32">{product.shortDescription}</span>
        </div>
        <Link
          href={`/produtos/${product.slug}`}
          className="text-xl inline-flex items-center justify-between gap-2 group"
        >
          Saiba mais{" "}
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
