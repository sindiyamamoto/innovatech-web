import { ProductPhoto as ProductPhotoType } from "@/data/products";
import { ProductPhoto } from "./product-photo";

interface ProductGalleryProps {
  photos: ProductPhotoType[]
}

export function ProductGallery({
  photos,
}: ProductGalleryProps) {
  return (
    <section className="flex flex-col items-center gap-6">
      {photos.map((photo) => (
        <ProductPhoto
          key={photo.url}
          photo={photo}
        />
      ))}
    </section>
  );
}