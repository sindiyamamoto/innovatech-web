import { cn } from "@/helpers";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "../button";
import { ProductBenefitsList } from "./product-benefits-list";
import Link from "next/link";

interface ProductSpecCardProps {
    name: string
    slug: string
    description: string
    image: string
    imageAlt: string
    benefits: string[]
    reverse?: boolean
}

export function ProductSpecCard({ name, slug, description, image, imageAlt, benefits, reverse = false }: ProductSpecCardProps) {
    return (
        <div className={cn("flex gap-12 flex-col lg:flex-row", reverse && "lg:flex-row-reverse")}>
            <Image src={image} alt={imageAlt} width={720} height={720} className="w-full lg:w-1/2 object-cover" />
            <div className="w-full lg:w-1/2 space-y-4 lg:space-y-6">
                <h2 className="text-3xl lg:text-5xl font-bold">{name}</h2>
                <p>{description}</p>
                <ProductBenefitsList benefits={benefits} />
                <Link href={`/produtos/${slug}`} className="group">
                    <Button variant="outlinePrimary">Mais informações <ArrowRight className="transition-transform    group-hover:translate-x-1"/></Button>
                </Link>
            </div>
        </div>
    )
}