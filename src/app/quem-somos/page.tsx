import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/service-card";
import { jornada, servicosDestaque } from "@/data/quem-somos";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovatechtelecom.com";

export const metadata = buildMetadata({
  title: "Quem Somos",
  description:
    "Conheça a Innovatech Telecom: mais de 20 anos desenvolvendo soluções de telecomunicações inovadoras para o agronegócio e conectividade rural, com tecnologia 4G/LTE, LTE-M, NB-IoT e 5G.",
  canonicalPath: "/quem-somos",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: siteUrl },
  { name: "Quem Somos", url: `${siteUrl}/quem-somos` },
]);

const historia = [
  `A Innovatech Telecom nasceu com o programa PIPE-II da FAPESP, em 2003, que permitiu o desenvolvimento de um produto disruptivo na época, denominado “CFM” (1º Lugar no prêmio Inovação da Futurecom em 2010). O CFM é uma pequena estação rádio base celular GSM com núcleo de rede integrado, de dimensões comparáveis com as de um roteador WiFi. Atualmente, uma estação rádio base celular como o CFM é conhecida como “femtocélula”.`,
  `A Innovatech Telecom evoluiu o CFM para as tecnologias 3G/WCDMA e 4G/LTE/LTE-M, este último usando SDR. Atualmente, a empresa possui uma femtocélula 4G/LTE homologada pela ANATEL, denominada 4G-AGRO, para aplicações no agronegócio. Outras soluções baseadas nas padronizações 4G/LTE/LTE-M/NB-IoT e 5G/NR estão em desenvolvimento.`,
  `A Innovatech Telecom também desenvolveu e comercializou soluções inovadoras para áreas de segurança, como interceptação e bloqueio de sinal celular, e de serviços baseados em localização (LBS) para as áreas de saúde e marketing, como envio de SMS em UPAs e feiras, utilizando-se dos protocolos GSM, 3G e 4G. Estas soluções foram descontinuadas pela empresa em 2022, passando a desenvolver somente soluções 4G/5G, incluindo-se IoT, para o agronegócio.`,
];

const imagens = [
  {
    src: "/images/quem-somos1.png",
    alt: "Interior do escritório da Innovatech Telecom com equipamentos de telecomunicações",
    shadow: "shadow-[-6px_-6px_0_0_rgba(114,118,141,0.5)]",
    align: "self-end lg:self-center",
  },
  {
    src: "/images/quem-somos2.png",
    alt: "Fachada do prédio onde está localizada a Innovatech Telecom em Campinas",
    shadow: "shadow-[6px_-6px_0_0_#2e0e73]",
    align: "self-start lg:self-center",
  },
  {
    src: "/images/quem-somos3.png",
    alt: "Laboratório de desenvolvimento de hardware da Innovatech Telecom",
    shadow: "shadow-[-6px_-6px_0_0_rgba(114,118,141,0.5)]",
    align: "self-end lg:self-center",
  },
];

export default function QuemSomos() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="w-full bg-muted">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="flex flex-col gap-8">
            <span className="text-sm lg:text-xl">Quem Somos</span>

            <div className="flex flex-col gap-8 text-center lg:text-left">
              <h1 className="text-[32px] font-bold leading-tight lg:text-6xl">
                <span className="text-secondary">Mais de 20 anos</span>{" "}
                <span className="text-primary">conectando o Brasil</span>
              </h1>

              <p className="text-base lg:text-xl">
                Desde 2003, a Innovatech Telecom desenvolve soluções inovadoras
                que conectam o Brasil ao futuro das comunicações digitais, do
                processamento de sinais às redes celulares de última geração.
              </p>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-sm flex-col gap-5 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-5">
            {imagens.map((imagem, index) => (
              <div
                key={imagem.src}
                className={`${imagem.align} ${index === 0 ? "lg:row-span-2" : ""}`}
              >
                <div
                  className={`h-[171px] w-[230px] overflow-hidden ${imagem.shadow} lg:h-[210px] lg:w-full`}
                >
                  <Image
                    src={imagem.src}
                    alt={imagem.alt}
                    width={460}
                    height={342}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-20 lg:gap-16 lg:py-24">
        <div className="flex w-full flex-col gap-4 lg:gap-8">
          <span className="text-sm lg:text-xl">Nossa Jornada</span>
          <h2 className="max-w-2xl text-[32px] font-semibold leading-tight lg:text-6xl">
            Uma História de Inovação Contínua
          </h2>
        </div>

        <div className="flex flex-col px-5 lg:hidden">
          {jornada.map((item, index) => {
            const isLast = index === jornada.length - 1;

            return (
              <div
                key={item.ano}
                className="flex flex-row-reverse justify-center gap-5"
              >
                <div className="flex flex-col items-center">
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-primary" />
                  <span
                    className={`my-1 w-0.5 flex-1 ${isLast ? "bg-transparent" : "bg-primary/30"}`}
                  />
                </div>

                <div className="flex w-32 flex-col gap-1 pb-8 text-right">
                  <span className="whitespace-nowrap text-[28px] font-bold text-secondary">
                    {item.ano}
                  </span>
                  <span className="text-base">{item.texto}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="hidden border-t-2 border-primary lg:grid"
          style={{ gridTemplateColumns: `repeat(${jornada.length}, minmax(0, 1fr))` }}
        >
          {jornada.map((item) => (
            <div
              key={item.ano}
              className="-mt-2 flex flex-col items-center gap-4 px-2 text-center"
            >
              <span className="h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-background" />
              <div className="flex max-w-36 flex-col gap-1">
                <span className="whitespace-nowrap text-[22px] font-bold text-secondary">
                  {item.ano}
                </span>
                <span className="text-sm">{item.texto}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 text-base font-semibold text-primary lg:gap-10 lg:text-2xl">
          {historia.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </div>
      </section>

      <section className="w-full bg-muted">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-20 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-20 lg:py-24">
          <div className="flex w-full flex-col gap-6 lg:gap-10">
            <span className="text-sm lg:text-xl">Nossos Serviços</span>
            <h2 className="text-[32px] font-semibold leading-tight lg:text-6xl">
              Serviços Tecnológicos
            </h2>
            <p className="text-base lg:text-xl">
              Nossa equipe combina décadas de experiência prática com pesquisa
              aplicada para entregar tecnologia que funciona no mundo real.
            </p>
            <Link
              href="/servicos"
              className="text-base text-primary underline lg:text-xl lg:hover:font-semibold"
            >
              Conheça nossas soluções
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {servicosDestaque.map((item) => (
              <ServiceCard
                key={item.id}
                titulo={item.titulo}
                descricao={item.descricao}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

