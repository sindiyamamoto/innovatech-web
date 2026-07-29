import Image from "next/image";

import { ProductPhoto as ProductPhotoType } from "@/data/products";

interface ProductPhotoProps {
  photo: ProductPhotoType
}

export function ProductPhoto({
  photo,
}: ProductPhotoProps) {
  if (photo.fill) {
    return (
      <div className="relative w-full aspect-video lg:h-[720px]">
        <Image
          src={photo.url}
          alt={photo.alt}
          fill
          className="object-fill"
        />
      </div>
    );
  }

  return (
    <Image
      src={photo.url}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
    />
  );
}