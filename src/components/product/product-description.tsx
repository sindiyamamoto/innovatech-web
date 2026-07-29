import Image from "next/image";

import { cn } from "@/helpers";
import { ProductPhoto, ProductUsageMode } from "@/data/products";
import { ProductUsageModes } from "./product-usage-modes";

interface ProductDescriptionProps {
  name: string;
  description: string;
  usageModes?: ProductUsageMode[]
  sideImage?: ProductPhoto
}

export function ProductDescription({
  name,
  description,
  usageModes,
  sideImage,
}: ProductDescriptionProps) {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold">
        {name}
      </h2>

      <div className="text-base lg:text-xl space-y-4">
        <p>{description}</p>

        <ProductUsageModes usageModes={usageModes} />
      </div>

      {sideImage && (
        <Image
          src={sideImage.url}
          alt={sideImage.alt}
          width={sideImage.fill ? 720 : sideImage.width}
          height={sideImage.height}
          className={cn(sideImage.fill && "w-full")}
        />
      )}
    </div>
  );
}