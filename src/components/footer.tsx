import Image from "next/image";
import Link from "next/link";
import { HTMLAttributeAnchorTarget } from "react";

type FooterSectionType = {
  title: string;
  refs: {
    label: string;
    href: string;
    target?: HTMLAttributeAnchorTarget | undefined;
  }[];
};

const sections: FooterSectionType[] = [
  {
    title: "Serviços",
    refs: [
      {
        label: "Customização do AgroNet",
        href: "/servicos/customizacao-e-solucoes-personalizadas",
      },
      {
        label: "Desenvolvimento de Aplicações",
        href: "/servicos/desenvolvimento-de-aplicacoes",
      },
      {
        label: "Prova de Conceito (PoC)",
        href: "/servicos/prova-de-conceito-e-validacao-de-conectividade",
      },
      {
        label: "Locação de AgroNet",
        href: "/servicos/locacao-de-equipamentos-e-projetos-temporarios",
      },
    ],
  },
  {
    title: "Produtos",
    refs: [
      {
        label: "uRede-LTE (4G-Agro)",
        href: "/produtos/urede-lte-4g-agro",
      },
      {
        label: "AgroNet-LTE/LTE-M",
        href: "/produtos/agronet-lte-lte-m",
      },
      {
        label: "AgroNet-LTE/IoT",
        href: "/produtos/agronet-lte-iot",
      },
      {
        label: "AgroNet-5G",
        href: "/produtos/agronet-5g",
      },
    ],
  },
  {
    title: "Contato",
    refs: [
      {
        label: "+55 (19) 3251-0487",
        href: "tel:+551932510487",
      },
      {
        label: `Rua Paula Bueno, nº 1.140
        Sala 21
        Taquaral, Campinas/SP
        CEP: 13076-061`,
        href: "https://maps.google.com/?q=Rua+Paula+Bueno,+1140,+Campinas,+SP",
        target: "_blank",
      },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full space-y-20 bg-tertiary">
      <div className="w-full">
        <div className="py-12 px-8 mx-auto max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-12">
          <div className="col-span-1 xl:col-span-2">
            <Link href="/">
              <Image
                src="/innovatech_logo.png"
                alt="Innovatech Telecom logo"
                width={228}
                height={40}
                className="w-64"
              />
              <span className="text-tertiary-foreground">
                Engenharia avançada em telecomunicações. Desenvolvemos soluções
                em hardware, software embarcado, conectividade celular (até 5G),
                VoLTE e IoT.
              </span>
            </Link>
          </div>

          {sections.map((section) => (
            <div key={section.title} className="pt-6 space-y-6">
              <h2 className="text-primary text-xl font-bold">{section.title}</h2>
              <ul className="space-y-4">
                {section.refs.map((ref) => (
                  <li key={ref.label}>
                    <Link href={ref.href} target={ref.target} className="text-tertiary-foreground hover:text-tertiary-foreground/80">
                      {ref.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full h-8 bg-primary text-primary-foreground flex items-center justify-center text-sm">
        © {currentYear}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
