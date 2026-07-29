import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] w-full items-center justify-center px-[20px] py-[64px]">
      <div className="flex max-w-xl flex-col items-center gap-[20px] text-center">
        <span className="text-[72px] font-bold text-primary lg:text-[128px]">
          404
        </span>

        <h1 className="text-[24px] font-semibold text-foreground lg:text-[36px]">
          Página não encontrada
        </h1>

        <p className="text-base text-foreground/70 lg:text-lg">
          A página que você está procurando não existe ou foi removida.
        </p>

        <Link
          href="/"
          className="rounded-lg bg-primary px-[24px] py-[12px] font-semibold text-primary-foreground transition hover:opacity-70"
        >
          Voltar para o início
        </Link>
      </div>
    </section>
  );
}