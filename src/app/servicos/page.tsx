import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { PageBanner } from "@/components/banner";
import { ServiceDetailCard } from "@/components/servicePageCard";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovatechtelecom.com";

export const metadata = buildMetadata({
  title: "Serviços",
  description:
    "Conheça os serviços da Innovatech Telecom: Customização do AgroNet, Desenvolvimento de Aplicações SDR e protocolos celulares, Prova de Conceito (PoC) de conectividade e Locação de Equipamentos para o ecossistema agrícola.",
  canonicalPath: "/servicos",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: siteUrl },
  { name: "Serviços", url: `${siteUrl}/servicos` },
]);

const servicos = [
  {
    id: "customizacao",
    titulo: "Customização e Soluções Personalizadas",
    texto:
      "Customização do AgroNet para necessidades e/ou melhoria de aplicações específicas no ecossistema agrícola.",
    imagem: "/images/servicePage/customizacao-agronet.png",
    descricao: "Tecnologias de conectividade 4G e 5G",
  },
  {
    id: "desenvolvimento",
    titulo: "Desenvolvimento de Aplicações",
    texto:
      "Desenvolvimento de aplicações baseados na plataforma de hardware/software do AgroNet, processamento digital de sinais, SDR (“Software Defined Radio”) e protocolos de comunicação de sistemas celulares.",
    imagem: "/images/servicePage/desenvolvimento-aplicacoes.png",
    descricao: "Estrutura de telecomunicações no ambiente agrícola",
  },
  {
    id: "prova-de-conceito",
    titulo: "Prova de Conceito (PoC) e Validação de Conectividade",
    texto:
      "Realização de prova de conceito (PoC) de aplicações inovadoras que necessitam de conectividade em regiões sem cobertura celular pública.",
    imagem: "/images/servicePage/poc-validacoes.png",
    descricao: "Sistema tecnológico de monitoramento e validação",
  },
  {
    id: "locacao",
    titulo: "Locação de Equipamentos e Projetos Temporários",
    texto:
      "Locação do AgroNet para realização de serviços temporários no ecossistema agrícola.",
    imagem: "/images/servicePage/locacao-agronet.png",
    descricao: "Veículo equipado com a tecnologia AgroNet",
  },
];

export default function ServicosPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageBanner titulo="Nossos Serviços" />

      <section className="w-full pb-[80px] pt-[80px]">
        <div className="mx-auto w-full max-w-[1390px] px-5 py-12 lg:px-10 lg:py-20">
          <div className="flex max-w-[680px] flex-col gap-[10px]">
            <span className="text-sm lg:text-xl">O Que Fazemos</span>

            <div className="flex flex-col gap-[25px]">
              <h1 className="text-[24px] font-semibold leading-tight lg:text-[56px]">
                Soluções Especializadas, do Hardware ao Software
              </h1>

              <p className="text-base lg:text-xl">
                A Innovatech Telecom realiza serviços tecnológicos tais como:
              </p>
            </div>
          </div>

          <div className="mx-auto mt-10 grid w-full max-w-[394px] grid-cols-1 gap-10 lg:mt-36 lg:max-w-[630px] lg:gap-[50px] xl:max-w-[1310px] xl:grid-cols-2">
            {servicos.map((servico) => (
              <div key={servico.id} id={servico.id} className="scroll-mt-28">
                <ServiceDetailCard
                  titulo={servico.titulo}
                  texto={servico.texto}
                  imagem={servico.imagem}
                  descricao={servico.descricao}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
