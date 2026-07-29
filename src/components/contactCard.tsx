import Image from "next/image";

interface ContactCardProps {
  icone: string;
  titulo: string;
  informacao: string;
  href: string;
}

export function ContactCard({
  icone,
  titulo,
  informacao,
  href,
}: ContactCardProps) {
  return (
    <a
      href={href}
      className="flex min-h-[61px] w-full items-center gap-[17px] rounded-[15px] border-2 border-primary px-[13px] py-2 transition hover:bg-primary/5 lg:py-[12px] lg:pl-[17px]"
    >
      <Image
        src={icone}
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 object-contain"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        <p className="text-base font-semibold leading-tight text-primary lg:text-[20px]">
          {titulo}
        </p>

        <p className="max-w-full [overflow-wrap:anywhere] text-sm font-semibold leading-tight text-foreground/70 lg:text-base">
          {informacao}
        </p>
      </div>
    </a>
  );
}