import type { Foto, Lancamento } from "@/types";

/**
 * LANÇAMENTOS REAIS. Imagens em public/lancamentos/<slug>/ (originais dos PDFs, sem edição).
 * Para adicionar outro: copie um bloco, troque os dados e salve as imagens em
 * public/lancamentos/<novo-slug>/ (passo a passo em GUIA-DE-CONTEUDO.md).
 */
type Item = [arquivo: string, alt: string];
const imagens = (slug: string, itens: Item[]): Foto[] =>
  itens.map(([arquivo, alt]) => ({ alt, src: `/lancamentos/${slug}/${arquivo}` }));

export const lancamentos: Lancamento[] = [
  {
    slug: "nautic-campeche",
    nome: "Nautic",
    construtora: "LongView Empreendimentos Imobiliários",
    status: "em-obras",
    bairro: "Campeche",
    cidade: "Florianópolis",
    destaque: true,
    tipologias: [
      { nome: "1 dormitório" },
      { nome: "2 dormitórios" },
      { nome: "3 dormitórios" },
      {
        nome: "Cobertura de 3 dormitórios",
        detalhes: ["Terraço descoberto com espaço gourmet"],
      },
    ],
    fotos: imagens("nautic-campeche", [
      [
        "01-obra-vista-aerea.jpg",
        "Vista aérea da obra do Nautic, com a praia do Campeche e a ilha ao fundo",
      ],
      ["02-praia-campeche.jpg", "Vista aérea da praia do Campeche"],
      [
        "03-implantacao.jpg",
        "Implantação do Nautic: cinco blocos, jardins e piscina, vistos de cima (imagem ilustrativa)",
      ],
    ]),
    plantas: imagens("nautic-campeche", [
      [
        "planta-1d-blocos-03-04-a.jpg",
        "Apartamento de 1 dormitório · Blocos 03 e 04 · planta 1 de 2 (ilustrativa)",
      ],
      [
        "planta-1d-blocos-03-04-b.jpg",
        "Apartamento de 1 dormitório · Blocos 03 e 04 · planta 2 de 2 (ilustrativa)",
      ],
      [
        "planta-2d-blocos-03-04-a.jpg",
        "Apartamento de 2 dormitórios · Blocos 03 e 04 · planta 1 de 2 (ilustrativa)",
      ],
      [
        "planta-2d-blocos-03-04-b.jpg",
        "Apartamento de 2 dormitórios · Blocos 03 e 04 · planta 2 de 2 (ilustrativa)",
      ],
      [
        "planta-3d-blocos-01-02-05.jpg",
        "Apartamento de 3 dormitórios · Blocos 01, 02 e 05 (ilustrativa)",
      ],
      [
        "planta-3d-blocos-03-04-a.jpg",
        "Apartamento de 3 dormitórios · Blocos 03 e 04 · planta 1 de 2 (ilustrativa)",
      ],
      [
        "planta-3d-blocos-03-04-b.jpg",
        "Apartamento de 3 dormitórios · Blocos 03 e 04 · planta 2 de 2 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-01-02-05-a.jpg",
        "Cobertura de 3 dormitórios · Blocos 01, 02 e 05 · planta 1 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-01-02-05-b.jpg",
        "Cobertura de 3 dormitórios · Blocos 01, 02 e 05 · planta 2 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-01-02-05-c.jpg",
        "Cobertura de 3 dormitórios · Blocos 01, 02 e 05 · planta 3 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-01-02-05-d.jpg",
        "Cobertura de 3 dormitórios · Blocos 01, 02 e 05 · planta 4 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-03-04-a.jpg",
        "Cobertura de 3 dormitórios · Blocos 03 e 04 · planta 1 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-03-04-b.jpg",
        "Cobertura de 3 dormitórios · Blocos 03 e 04 · planta 2 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-03-04-c.jpg",
        "Cobertura de 3 dormitórios · Blocos 03 e 04 · planta 3 de 4 (ilustrativa)",
      ],
      [
        "planta-cobertura-3d-blocos-03-04-d.jpg",
        "Cobertura de 3 dormitórios · Blocos 03 e 04 · planta 4 de 4 (ilustrativa)",
      ],
    ]),
    diferenciais: [
      "Em frente ao mar do Campeche",
      "Obras em andamento",
      "Unidades de 1, 2 e 3 dormitórios",
      "Coberturas de 3 dormitórios com terraço e espaço gourmet",
      "Jardins com paisagismo diferenciado",
    ],
    lazer: [
      "Garagem, bicicletário e hobby box",
      "Lounges externos",
      "Piscina externa",
      "Piscina climatizada",
      "Academia",
      "Spa com sauna e hidromassagem climatizada",
      "Playground e espaço kids",
      "Salão de festas",
      "Sala de jogos",
      "Bar piscina",
      "Mini market",
      "Pet place",
      "Guarita e torres com controle de acesso",
    ],
    etapasObra: [],
    descricao:
      "Empreendimento residencial da LongView no Campeche, em frente ao mar, com obras em andamento. O conjunto reúne cinco blocos, executados em duas etapas, com unidades de 1, 2 e 3 dormitórios e coberturas de 3 dormitórios. O lazer é completo, com piscinas externa e climatizada, spa com sauna e hidromassagem, academia, bar piscina e mini market.",
  },
  {
    slug: "la-mare-campeche",
    nome: "La Mare Campeche",
    construtora: "CFL",
    status: "lancamento",
    bairro: "Campeche",
    cidade: "Florianópolis",
    destaque: true,
    tipologias: [
      {
        nome: "Final 14",
        area: [108.34, 117.62],
        detalhes: ["1 dormitório + 1 suíte master", "2 vagas"],
      },
      {
        nome: "Finais 08, 10, 15 e 16",
        area: [132.53, 141.81],
        detalhes: ["1 suíte + 2 dormitórios (há outras opções de planta)", "2 vagas"],
      },
      { nome: "Final 12", area: [141.41, 145.33], detalhes: ["2 suítes", "2 vagas"] },
      {
        nome: "Final 11",
        area: [141.16, 147.76],
        detalhes: ["3 suítes (ou suíte master ampliada + 1 suíte)", "2 vagas"],
      },
      {
        nome: "Finais 07 e 13",
        area: [158.76, 165.36],
        detalhes: ["3 suítes (ou suíte máster ampliada + 1 suíte)", "2 vagas"],
      },
      {
        nome: "Finais 02 e 19",
        area: [181.34, 188.2],
        detalhes: ["4 suítes (ou 3 suítes com living ampliado)", "2 vagas"],
      },
      {
        nome: "Final 05",
        area: [221.43, 225.35],
        detalhes: ["4 suítes (ou suíte máster ampliada + 2 suítes)", "3 vagas"],
      },
      {
        nome: "Final 09",
        area: [229.9, 236.5],
        detalhes: ["4 suítes (ou suíte master ampliada + 2 suítes)", "3 vagas"],
      },
      {
        nome: "Finais 03, 04 e 18",
        area: [238.88, 245.48],
        detalhes: ["5 suítes (ou 4 suítes com living ampliado)", "3 vagas"],
      },
      {
        nome: "Finais 06 e 17",
        area: [238.88, 248.16],
        detalhes: ["5 suítes (ou 4 suítes com living ampliado)", "3 vagas"],
      },
      { nome: "Final 20", area: [303.85, 314.37], detalhes: ["5 suítes", "4 vagas"] },
      { nome: "Final 01", area: [342.04, 361.84], detalhes: ["5 suítes", "4 vagas"] },
      {
        nome: "Casas 01 e 09 (térreas)",
        area: [194.5, 197.36],
        detalhes: ["1 suíte + 2 dormitórios", "2 vagas"],
      },
      {
        nome: "Casas 02, 04, 05 e 08 (térreas)",
        area: [224.45, 246.06],
        detalhes: ["3 suítes", "2 vagas"],
      },
      { nome: "Casa 03 (térrea)", area: 361.08, detalhes: ["5 suítes", "3 vagas"] },
      {
        nome: "Casa 06 (térrea)",
        area: 358.25,
        detalhes: [
          "5 suítes com cozinha integrada (ou suíte master ampliada + 3 suítes)",
          "3 vagas",
        ],
      },
    ],
    fotos: imagens("la-mare-campeche", [
      [
        "01-fachada-vista-do-mar.jpg",
        "La Mare Campeche visto do mar, ao entardecer (imagem ilustrativa)",
      ],
      [
        "02-terreno-vista-aerea.jpg",
        "Vista aérea do terreno único de 12.000 m² do La Mare, com a praia do Campeche e a ilha ao fundo",
      ],
      [
        "03-terreno-frente-mar.jpg",
        "Vista aérea do terreno, com 202 metros de frente para o mar",
      ],
      [
        "04-implantacao-vista-aerea.jpg",
        "Implantação do La Mare vista de cima, junto à praia (imagem ilustrativa)",
      ],
      [
        "05-fachada-frontal.jpg",
        "Fachada frontal do La Mare, com jardins e térreo comercial (imagem ilustrativa)",
      ],
      ["06-fachada-detalhe-1.jpg", "Detalhe da fachada do La Mare (imagem ilustrativa)"],
      ["07-fachada-detalhe-2.jpg", "Detalhe da fachada do La Mare (imagem ilustrativa)"],
      ["08-food-hall.jpg", "Food Hall no térreo do La Mare (imagem ilustrativa)"],
      ["09-praca-la-mare.jpg", "Praça La Mare (imagem ilustrativa)"],
      [
        "10-club-la-mare.jpg",
        "Club La Mare, o clube de praia do empreendimento (imagem ilustrativa)",
      ],
      [
        "11-sun-pool-1.jpg",
        "Sun Pool: piscina externa aquecida com vista para o mar (imagem ilustrativa)",
      ],
      ["12-sun-pool-2.jpg", "Sun Pool: piscina externa aquecida (imagem ilustrativa)"],
      [
        "13-sun-pool-3.jpg",
        "Sun Pool: piscina externa aquecida, com deck e vista para o mar (imagem ilustrativa)",
      ],
      ["14-lounge-externo.jpg", "Lounge externo (imagem ilustrativa)"],
      ["15-piscina-termica-1.jpg", "Piscina térmica indoor (imagem ilustrativa)"],
      ["16-piscina-termica-2.jpg", "Piscina térmica indoor (imagem ilustrativa)"],
      [
        "17-piscina-termica-detalhe.jpg",
        "Detalhe da piscina térmica indoor (imagem ilustrativa)",
      ],
      ["18-fitness-technogym.jpg", "Fitness by Technogym (imagem ilustrativa)"],
      ["19-fitness.jpg", "Espaço de fitness (imagem ilustrativa)"],
      ["20-espaco-yoga.jpg", "Espaço de yoga e meditação (imagem ilustrativa)"],
      ["21-espaco-gourmet-1.jpg", "Espaço gourmet (imagem ilustrativa)"],
      ["22-espaco-gourmet-2.jpg", "Espaço gourmet, detalhe (imagem ilustrativa)"],
      ["23-salao-de-festas.jpg", "Party: salão de festas (imagem ilustrativa)"],
      [
        "24-salao-de-festas-detalhe.jpg",
        "Party: detalhe do salão de festas (imagem ilustrativa)",
      ],
      ["25-games-espaco-teens.jpg", "Games: espaço teens (imagem ilustrativa)"],
      ["26-espaco-kids.jpg", "Espaço kids (imagem ilustrativa)"],
      ["27-playground.jpg", "Playground (imagem ilustrativa)"],
      ["28-workspace.jpg", "Workspace (imagem ilustrativa)"],
      [
        "29-apartamento-final-06-17.jpg",
        "Apartamento tipo, Finais 06 e 17: sala com vista para o mar (imagem ilustrativa)",
      ],
      [
        "30-apartamento-final-07-13.jpg",
        "Apartamento tipo, Finais 07 e 13 (imagem ilustrativa)",
      ],
      ["31-apartamento-final-20.jpg", "Apartamento tipo, Final 20 (imagem ilustrativa)"],
      ["32-garden-6-1.jpg", "Garden 6: casa térrea com jardim (imagem ilustrativa)"],
      ["33-garden-6-2.jpg", "Garden 6: casa térrea com jardim (imagem ilustrativa)"],
    ]),
    plantas: imagens("la-mare-campeche", [
      [
        "planta-tipologias-pavimento-tipo.jpg",
        "Mapa das tipologias dos apartamentos no pavimento tipo, com metragens e vagas de cada final",
      ],
      [
        "planta-implantacao-pilotis.jpg",
        "Implantação do pavimento pilotis: playground, espaço kids, games, espaço teens, workspace, espaço gourmet e party",
      ],
      [
        "planta-implantacao-mezanino.jpg",
        "Implantação do mezanino: Sun Pool e piscina externa aquecida",
      ],
      [
        "planta-implantacao-casas-terreas.jpg",
        "Localização e metragens das casas térreas na implantação",
      ],
      [
        "planta-final-14.png",
        "Final 14 · 108,34 a 117,62 m² · 1 dormitório + 1 suíte master · 2 vagas (planta ilustrativa)",
      ],
      [
        "planta-finais-08-10-15-16-padrao.png",
        "Finais 08, 10, 15 e 16 · 132,53 a 141,81 m² · 1 suíte + 2 dormitórios · padrão (planta ilustrativa)",
      ],
      [
        "planta-finais-08-10-15-16-opcao-1.png",
        "Finais 08, 10, 15 e 16 · suíte máster ampliada + 1 dormitório · opção 1 (planta ilustrativa)",
      ],
      [
        "planta-finais-08-10-15-16-opcao-2.png",
        "Finais 08, 10, 15 e 16 · 1 suíte + 1 dormitório com living ampliado · opção 2 (planta ilustrativa)",
      ],
      [
        "planta-final-12.png",
        "Final 12 · 141,41 a 145,33 m² · 2 suítes · 2 vagas (planta ilustrativa)",
      ],
      [
        "planta-final-11-padrao.png",
        "Final 11 · 141,16 a 147,76 m² · 3 suítes · padrão (planta ilustrativa)",
      ],
      [
        "planta-final-11-opcao.png",
        "Final 11 · suíte master ampliada + 1 suíte · opção (planta ilustrativa)",
      ],
      [
        "planta-finais-07-13-padrao.png",
        "Finais 07 e 13 · 158,76 a 165,36 m² · 3 suítes · 2 vagas (planta ilustrativa)",
      ],
      [
        "planta-finais-07-13-opcao.png",
        "Finais 07 e 13 · suíte máster ampliada + 1 suíte · opção (planta ilustrativa)",
      ],
      [
        "planta-finais-02-19-padrao.png",
        "Finais 02 e 19 · 181,34 a 188,20 m² · 4 suítes · 2 vagas · padrão (planta ilustrativa)",
      ],
      [
        "planta-finais-02-19-opcao.png",
        "Finais 02 e 19 · 3 suítes com living ampliado · opção (planta ilustrativa)",
      ],
      [
        "planta-final-05-padrao.png",
        "Final 05 · 221,43 a 225,35 m² · 4 suítes · 3 vagas · padrão (planta ilustrativa)",
      ],
      [
        "planta-final-05-opcao.png",
        "Final 05 · suíte máster ampliada + 2 suítes · opção (planta ilustrativa)",
      ],
      [
        "planta-final-09-padrao.png",
        "Final 09 · 229,90 a 236,50 m² · 4 suítes · 3 vagas · padrão (planta ilustrativa)",
      ],
      [
        "planta-final-09-opcao.png",
        "Final 09 · suíte master ampliada + 2 suítes · opção (planta ilustrativa)",
      ],
      [
        "planta-finais-03-04-18-padrao.png",
        "Finais 03, 04 e 18 · 238,88 a 245,48 m² · 5 suítes · 3 vagas · padrão (planta ilustrativa)",
      ],
      [
        "planta-finais-03-04-18-opcao.png",
        "Finais 03, 04 e 18 · 4 suítes com living ampliado · opção (planta ilustrativa)",
      ],
      [
        "planta-finais-06-17-padrao.png",
        "Finais 06 e 17 · 238,88 a 248,16 m² · 5 suítes · 3 vagas · padrão (planta ilustrativa)",
      ],
      [
        "planta-finais-06-17-opcao.png",
        "Finais 06 e 17 · 4 suítes com living ampliado · opção (planta ilustrativa)",
      ],
      [
        "planta-final-20.png",
        "Final 20 · 303,85 a 314,37 m² · 5 suítes · 4 vagas (planta ilustrativa)",
      ],
      [
        "planta-final-01.png",
        "Final 01 · 342,04 a 361,84 m² · 5 suítes · 4 vagas (planta ilustrativa)",
      ],
      [
        "planta-casas-01-09-terreo.png",
        "Casas 01 e 09 · 194,50 e 197,36 m² · pavimento térreo (planta ilustrativa)",
      ],
      [
        "planta-casas-01-09-mezanino.png",
        "Casas 01 e 09 · mezanino (planta ilustrativa)",
      ],
      [
        "planta-casas-02-04-05-08-terreo.png",
        "Casas 02, 04, 05 e 08 · 224,45 a 246,06 m² · pavimento térreo (planta ilustrativa)",
      ],
      [
        "planta-casas-02-04-05-08-mezanino.png",
        "Casas 02, 04, 05 e 08 · mezanino (planta ilustrativa)",
      ],
      [
        "planta-casa-03-padrao-terreo.png",
        "Casa 03 · 361,08 m² · padrão · pavimento térreo (planta ilustrativa)",
      ],
      [
        "planta-casa-03-padrao-mezanino.png",
        "Casa 03 · padrão · mezanino (planta ilustrativa)",
      ],
      [
        "planta-casa-03-opcao-terreo.png",
        "Casa 03 · cozinha integrada · opção · pavimento térreo (planta ilustrativa)",
      ],
      [
        "planta-casa-03-opcao-mezanino.png",
        "Casa 03 · cozinha integrada · opção · mezanino (planta ilustrativa)",
      ],
      [
        "planta-casa-06-padrao-terreo.png",
        "Casa 06 · 358,25 m² · cozinha integrada · padrão · pavimento térreo (planta ilustrativa)",
      ],
      [
        "planta-casa-06-padrao-mezanino.png",
        "Casa 06 · padrão · mezanino (planta ilustrativa)",
      ],
      [
        "planta-casa-06-opcao-terreo.png",
        "Casa 06 · suíte master ampliada + 3 suítes · opção · pavimento térreo (planta ilustrativa)",
      ],
      [
        "planta-casa-06-opcao-mezanino.png",
        "Casa 06 · opção · mezanino (planta ilustrativa)",
      ],
    ]),
    diferenciais: [
      "Terreno único de 12.000 m², com 202 metros de frente para o mar",
      "100 apartamentos e 9 casas (gardens)",
      "80% das unidades com vista para o mar",
      "Faixa de restinga preservada integrada ao projeto",
      "Piscina elevada a doze metros do nível da praia, com vista panorâmica",
      "Térreo com Food Hall",
    ],
    lazer: [
      "Piscina externa aquecida com vista para o mar (Sun Pool)",
      "Piscina térmica indoor",
      "Fitness center by Technogym e sala de yoga",
      "Espaço wellness com sauna seca e úmida, área relax e sala de massagem",
      "Workspace",
      "Brinquedoteca e espaço teens",
      "Salão de festas e espaço gourmet",
      "Playground",
      "Food Hall e Praça La Mare",
      "Em temporada: serviço de beach point e limpeza das unidades",
    ],
    etapasObra: [],
    descricao:
      "Empreendimento da CFL na praia do Campeche, em um terreno único de 12.000 m² com 202 metros de frente para o mar. São 100 apartamentos e 9 casas (gardens), com projeto de arquitetura autoral que integra a faixa de restinga preservada. O Club La Mare funciona como um clube de praia, com piscinas, fitness, wellness e espaços de convivência.",
  },
];
