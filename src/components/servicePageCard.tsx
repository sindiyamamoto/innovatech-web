import Image from "next/image";

interface ServiceDetailCardProps {
  titulo: string;
  texto: string;
  imagem: string;
  descricao: string;
}

export function ServiceDetailCard({
  titulo,
  texto,
  imagem,
  descricao,
}: ServiceDetailCardProps) {
  return (
    <article className="group w-full max-w-[394px] overflow-hidden rounded-[10px] border border-tertiary/40 bg-muted transition-shadow duration-300 lg:grid lg:h-[280px] lg:max-w-[630px] lg:grid-cols-[280px_minmax(0,1fr)] lg:hover:shadow-md">
      <div className="h-[150px] w-full overflow-hidden lg:h-[280px] lg:w-[280px]">
        <Image
          src={imagem}
          alt={descricao}
          width={394}
          height={280}
          sizes="(max-width: 1023px) calc(100vw - 40px), 280px"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-h-[222px] flex-col items-center justify-center px-[15px] py-8 text-center lg:hidden">
        <div className="flex w-full max-w-[339px] flex-col items-center gap-8">
          <h2 className="text-base font-medium leading-tight">
            {titulo}
          </h2>

          <p className="text-sm font-normal leading-[1.25] text-foreground/70">
            {texto}
          </p>
        </div>
      </div>

      <div className="hidden h-[280px] min-w-0 overflow-hidden lg:grid">
        <div className="col-start-1 row-start-1 flex min-w-0 items-center px-6 transition-opacity duration-300 group-hover:opacity-0">
          <h2 className="text-[24px] font-semibold leading-tight">
            {titulo}
          </h2>
        </div>

        <div className="pointer-events-none col-start-1 row-start-1 flex min-w-0 flex-col justify-center px-6 py-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <h2 className="text-[20px] font-semibold leading-tight text-primary">
            {titulo}
          </h2>

          <p className="mt-3 text-sm leading-[1.35] text-foreground/70">
            {texto}
          </p>
        </div>
      </div>
    </article>
  );
}