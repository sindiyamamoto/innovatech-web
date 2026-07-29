interface ProductDetailsBannerProps {
  productName: string
}

export function ProductDetailsBanner({ productName }: ProductDetailsBannerProps) {
  return (<header className="w-full h-125 bg-[url('/product_details_banner.png')] bg-top bg-cover">
    <div className="max-w-7xl w-full mx-auto h-full flex flex-col items-start justify-center px-5">
      <span className="text-xl md:text-3xl text-primary-foreground">Produto</span>
      <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground">
        {productName}
      </h1>
    </div>
  </header>)
}
