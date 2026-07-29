export type JornadaItem = {
  ano: string;
  texto: string;
};

export type ServicoDestaque = {
  id: number;
  titulo: string;
  descricao: string;
};

export const jornada: JornadaItem[] = [
  { ano: "2003", texto: "Fundação" },
  { ano: "2008", texto: "Criação do CFM" },
  { ano: "2010", texto: "Prêmio Inovação Futurecom" },
  { ano: "2014", texto: "3G/WCDMA e LBS" },
  { ano: "2023", texto: "Transição de Foco para o Agronegócio" },
  { ano: "Atualmente", texto: "Homologação do 4G-AGRO" },
];

export const servicosDestaque: ServicoDestaque[] = [
  {
    id: 1,
    titulo: "Customização do Agro Net",
    descricao: "Adaptação às necessidades agrícolas.",
  },
  {
    id: 2,
    titulo: "Prova de Conceito (PoC)",
    descricao: "Testes em áreas isoladas.",
  },
  {
    id: 3,
    titulo: "Desenvolvimento de Aplicações",
    descricao: "Criação de soluções tecnológicas.",
  },
  {
    id: 4,
    titulo: "Locação do AgroNet",
    descricao: "Aluguel para serviços temporários.",
  },
];