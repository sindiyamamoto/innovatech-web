export type ProductUsageMode = {
  label: string;
  description: string;
};

export type ProductFeature = {
  title: string;
  description: string;
};

export type ProductPhoto = {
  url: string
  alt: string
  width?: number
  fill?: boolean
  height: number
}

export type Product = {
  name: string;
  slug: string;
  thumbnail: string;
  thumbnailAlt: string;
  shortDescription: string;
  description: string;
  sideImage?: ProductPhoto;
  usageModes?: ProductUsageMode[];
  features: ProductFeature[];
  benefits: string[];
  photos: ProductPhoto[];
};

export const products: Product[] = [
  {
    name: "uRede-LTE (4G-Agro)",
    slug: "urede-lte-4g-agro",
    shortDescription:
      "Leve internet de alta velocidade e total autonomia para a sua propriedade rural, mesmo nas regiões mais isoladas. Conheça a nossa rede privativa móvel e fixa de baixo custo.",
    description:
      "A solução uRede-LTE (4G-Agro) trata-se de uma femtocélula 4G com núcleo de rede (EPC) integrada. Portanto, não necessita de conexão com o núcleo de rede de uma operadora móvel, sendo ideal para implantação de rede privada 4G com baixo custo em propriedades rurais localizadas em regiões sem cobertura celular pública. Opera na faixa para SLP (Serviço Limitado Privado) em 700 MHz e pode ser utilizada em duas configurações:",
    usageModes: [
      {
        label: "Fixa",
        description:
          "A solução é instalada em uma torre de antenas, provendo cobertura de Internet para smartphones, câmeras, etc., no entorno da torre até uma distância de 1 km dependendo da altura das antenas na torre.",
      },
      {
        label: "Móvel",
        description:
          'A solução é instalada sobre um veículo, criando uma cobertura de conectividade LTE privada com raio de centenas de metros e autônoma ao redor do veículo, usando o satélite (por exemplo, Starlink) como "backhaul" para ligar o campo da fazenda à Internet.',
      },
    ],
    features: [
      {
        title: "Independência Total",
        description:
          "Funciona de forma 100% autônoma, sem depender de sinal de operadoras.",
      },
      {
        title: "Baixo Custo",
        description:
          "Rede privativa 4G altamente econômica para a sua propriedade.",
      },
      {
        title: "Cobertura Fixa",
        description:
          "Internet estável por até 1 km de distância para câmeras e celulares.",
      },
      {
        title: "Mobilidade no Campo",
        description:
          "Sinal embarcado em veículos para monitorar o maquinário em tempo real.",
      },
    ],
    benefits: [
      "Internet privativa de baixo custo para o campo.",
      "Conexão estável em um raio de até 1 km.",
      "Internet via satélite que acompanha seus veículos.",
      "Acompanhe máquinas e plantio ao vivo de longe.",
      "Sinal forte onde as operadoras não chegam.",
    ],
    thumbnail: "/products/urede/urede.png",
    thumbnailAlt: "Unidade uRede-LTE (4G-Agro), femtocélula 4G com núcleo de rede integrado para rede privada rural",
    photos: [
      {
        url: "/products/urede/urede_torre.png",
        alt: "Torre de antenas com o equipamento uRede-LTE (4G-Agro) instalado para cobertura de rede privativa 4G no campo",
        width: 810,
        height: 1080
      },
      {
        url: "/products/urede/4g_agromovel.png",
        alt: "Sistema 4G-Agro fornecendo cobertura privada 4G para operações agrícolas.",
        fill: true,
        height: 1040
      }
    ]
  },
  {
    name: "AgroNet-LTE/LTE-M",
    slug: "agronet-lte-lte-m",
    shortDescription:
      "Amplie o alcance da sua conectividade rural com uma rede privativa de longo alcance e baixo custo, ideal para smartphones, câmeras e dispositivos inteligentes.",
    description:
      "O AgroNet-LTE/LTE-M é uma solução de rede privativa 4G de maior raio de cobertura que a uRedeLTE (4G-Agro), compatível com terminais 4G convencionais, como smartphones e câmeras 4G, bem como dispositivos IoT de tecnologia LTE-M. Também possui eNodeB com EPC integrada que opera de forma autônoma sem depender de núcleo de rede externa, na faixa SLP em 700 MHz. Constitui-se em uma solução ideal de baixo custo para prover conectividade com alcance de vários quilômetros no entorno da propriedade rural ou no campo de forma fixa ou móvel.",
    features: [
      {
        title: "Longo Alcance",
        description:
          "Sinal potente que cobre vários quilômetros da propriedade rural.",
      },
      {
        title: "Alta Compatibilidade",
        description:
          "Funciona com smartphones comuns, câmeras 4G e dispositivos IoT.",
      },
      {
        title: "Rede Autônoma",
        description:
          "Opera de forma independente, sem depender de operadoras externas.",
      },
      {
        title: "Custo-Benefício",
        description:
          "Solução altamente econômica para conectividade fixa ou móvel.",
      },
    ],
    benefits: [
      "Alcance de vários quilômetros na propriedade rural.",
      "Funciona com smartphones, câmeras e dispositivos IoT.",
      "Funciona perfeitamente sem depender de operadoras externas.",
      "Conectividade de alta performance com economia.",
      "Flexibilidade de instalação de acordo com a demanda.",
    ],
    thumbnail: "/products/agronet-lte-m/agronet_lte_m.png",
    thumbnailAlt: "Equipamento AgroNet-LTE/LTE-M, solução de rede privativa 4G de longo alcance compatível com dispositivos IoT",
    photos: [
      {
        url: "/products/agronet-lte-m/agronet_diagram.png",
        alt: "Diagrama da solução AgroNet conectando equipamentos agrícolas, sensores LTE-M, câmeras e dispositivos à internet por meio de uma rede 4G privada com backhaul via satélite.",
        fill: true,
        height: 780
      }
    ],
  },
  {
    slug: "agronet-lte-iot",
    name: "AgroNet-LTE/IoT",
    shortDescription:
      "Uma rede privativa 4G de longo alcance e baixo custo para cobrir vários quilômetros da sua propriedade rural. Garanta transmissão de voz, streaming de vídeo HD e dados de sensores (IoT) de forma 100% autônoma.",
    description:
      "O AgroNet-LTE/IoT é uma solução de rede privativa 4G compatível com terminais 4G convencionais, como smartphones e câmeras 4G, bem como dispositivos IoT de tecnologia LTE-M e/ou NB-IoT. Possui eNodeB com EPC integrada operando na faixa SLP em 700 MHz, constituindo-se em uma solução ideal de baixo custo para prover conectividade com alcance de vários quilômetros no entorno da propriedade rural ou no campo de forma fixa ou móvel para transmissão de voz, streaming de vídeo HD e dados de sensores IoT de qualquer ponto do campo. (Roadmap)",
    sideImage: {
      url: "/products/agronet-iot/agronet_iot_campo.png",
      alt: "Ilustração de campo aberto com cobertura 4G privada do AgroNet-LTE/IoT, conectando sensores e dispositivos no ambiente rural.",
      height: 320,
      fill: true
    },
    features: [
      {
        title: "Conectividade IoT Avançada",
        description:
          "Suporte total para dispositivos inteligentes e sensores de tecnologia LTE-M e NB-IoT.",
      },
      {
        title: "Transmissão em Alta Definição",
        description:
          "Capacidade de enviar voz e streaming de vídeo HD em tempo real de qualquer ponto.",
      },
      {
        title: "Cobertura de Longo Alcance",
        description:
          "Sinal estável que se estende por vários quilômetros no entorno da fazenda.",
      },
      {
        title: "Máxima Economia",
        description:
          "Solução de baixo custo ideal para conectividade integrada, fixa ou móvel.",
      },
    ],
    benefits: [
      "Suporta smartphones, câmeras 4G e dispositivos IoT.",
      "Conectividade estável por vários quilômetros no campo.",
      "Funciona perfeitamente de forma fixa ou móvel.",
      "Transmite voz, streaming de vídeo HD e sensores em tempo real.",
      "Ideal para propriedades que buscam economia e eficiência.",
    ],
    thumbnail: "/products/agronet-iot/agronet_iot.png",
    thumbnailAlt: "Equipamento AgroNet-LTE/IoT, rede privativa 4G com suporte a LTE-M e NB-IoT para conectividade rural",
    photos: [
      {
        url: "/products/agronet-iot/agronet_iot_torre.png",
        alt: "Torre de antenas com equipamento AgroNet-LTE/IoT instalado para rede privativa 4G com suporte IoT no campo",
        width: 810,
        height: 1080,
      },
      {
        url: "/products/agronet-iot/agronet_iot_movel.png",
        alt: "Sistema AgroNet IoT fornecendo cobertura privada 4G para operações agrícolas.",
        fill: true,
        height: 890,
      },
    ],
  },
  {
    name: "AgroNet-5G",
    slug: "agronet-5g",
    shortDescription:
      "Uma rede privativa 5G autônoma de longo alcance e baixo custo para cobrir quilômetros da sua propriedade rural. Garanta o máximo desempenho para transmissão de voz e streaming de vídeo HD de qualquer ponto do campo.",
    description:
      'O AgroNet-5G é uma solução de rede privativa 5G "standalone" compatível com terminais 5G convencionais, como smartphones e câmeras 5G. Possui gNodeB (gNB) com 5G Core (5GC) integrada operando na faixa SLP em 700 MHz, constituindo-se em uma solução ideal de baixo custo para prover conectividade com alcance de vários quilômetros no entorno da propriedade rural ou no campo de forma fixa ou móvel para transmissão de voz e streaming de vídeo HD de qualquer ponto do campo. (Roadmap)',
    features: [
      {
        title: "Conexão Sem Complicações",
        description:
          "Rede privativa 5G standalone compatível direto com os aparelhos que você já tem, como smartphones e câmeras convencionais.",
      },
      {
        title: "Custo-Benefício",
        description:
          "Infraestrutura integrada de última geração (gNB e 5G Core) operando na faixa de 700 MHz com o melhor custo-benefício do mercado.",
      },
      {
        title: "Longo Alcance",
        description:
          "Conectividade fixa ou móvel com alcance de vários quilômetros, garantindo cobertura total no entorno da sua propriedade rural.",
      },
      {
        title: "Alta Performance",
        description:
          "Transmissão de voz estável e streaming de vídeo HD em tempo real, direto de qualquer ponto do campo.",
      },
    ],
    benefits: [
      "Solução de ponta compatível com smartphones e câmeras 5G.",
      "Sinal estável cobrindo vários quilômetros na fazenda.",
      "Funciona de forma autônoma e sem custos com operadoras tradicionais.",
      "Perfeita para chamadas de voz e streaming de vídeo HD.",
      "Ideal para instalações fixas ou uso móvel no campo.",
    ],
    thumbnail: "/products/agronet-5g/agronet_5g.png",
    thumbnailAlt: "Equipamento AgroNet-5G, solução de rede privativa 5G standalone com gNodeB e 5G Core integrados para o agronegócio",
    photos: [
      {
        url: "/products/agronet-5g/agronet_5g_campo.png",
        alt: "Sistema AgroNet-5G fornecendo conectividade 5G privada para máquinas, drones, sensores IoT e monitoramento no campo com backhaul via Starlink.",
        height: 743,
        fill: true
      }
    ],
  },
];
