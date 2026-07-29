import { Button } from "@/components/button";
import Link from "next/link";

export default function ProdutoNaoEncontrado() {
  return (
    <div>
      <header className="w-full h-125 bg-[url('/product_details_banner.png')] bg-top bg-cover">
        <div className="max-w-7xl w-full mx-auto h-full flex flex-col items-start justify-center px-5 gap-2">
          <span className="text-xl md:text-3xl text-primary-foreground">
            Produto
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground">
            Não encontrado
          </h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-24 flex flex-col items-start gap-6">
        <p className="text-tertiary text-lg md:text-xl max-w-xl">
          O produto que você está procurando não existe ou foi removido. Volte
          para a página inicial e explore nossos produtos disponíveis.
        </p>
        <Link href="/produtos">
          <Button icon>Ver produtos</Button>
        </Link>
      </div>
    </div>
  );
}
