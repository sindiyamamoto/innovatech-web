interface ServiceCardProps {
  titulo: string;
  descricao: string;
}

export default function ServiceCard({ titulo, descricao }: ServiceCardProps) {
  return (
    <div className="w-70 h-70 bg-white p-8 gap-2.5 flex flex-col justify-center ring-2 ring-inset ring-[#72768D] text-foreground hover:ring-primary hover:bg-primary-foreground hover:text-primary transition-colors">
      <h1>
        <span className="w-full font-medium text-[26px]">
          {titulo}
        </span>
      </h1>
      <p className="w-full text-[14px] leading-relaxed">{descricao}</p>
    </div>
  );
}
