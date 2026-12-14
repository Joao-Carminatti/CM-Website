/**
 * Valorização do preço de venda de imóveis residenciais (Índice FipeZAP).
 * Fonte: informes mensais "FipeZAP Residencial Venda", de dezembro de cada ano
 * (downloads.fipe.org.br/indices/fipezap/fipezap-AAAAMM-residencial-venda.pdf).
 *
 * Para atualizar: pegue o informe mais recente, leia a linha "Florianópolis"
 * (variação no ano e preço médio do m²) e a linha "Índice FipeZAP" (média
 * nacional) na tabela da página 4, e ajuste o último item e `referencia`.
 */
export type AnoValorizacao = {
  ano: string;
  /** Variação no ano, em % (Florianópolis). */
  floripa: number;
  /** Variação no ano, em % (Índice FipeZAP, média das cidades monitoradas). */
  media: number;
  /** Preço médio do m² em Florianópolis no fim do período, em R$. */
  precoM2: number;
  /** Ano ainda em andamento (variação acumulada até `referencia`). */
  parcial?: boolean;
};

export const valorizacao: AnoValorizacao[] = [
  { ano: "2020", floripa: 7.02, media: 3.67, precoM2: 7419 },
  { ano: "2021", floripa: 15.74, media: 5.29, precoM2: 8582 },
  { ano: "2022", floripa: 11.33, media: 6.16, precoM2: 9569 },
  { ano: "2023", floripa: 12.28, media: 5.13, precoM2: 10786 },
  { ano: "2024", floripa: 9.07, media: 7.73, precoM2: 11766 },
  { ano: "2025", floripa: 8.65, media: 6.52, precoM2: 12773 },
  { ano: "2026", floripa: 7.74, media: 4.87, precoM2: 13747, parcial: true },
];

/** Preço médio do m² em Florianópolis em dezembro de 2019 (ponto de partida). */
export const precoM2Inicial = 7027;

/** Mês do dado mais recente. */
export const referencia = "novembro de 2026";
export const referenciaCurta = "nov/2026";

/** Posição de Florianópolis no ranking de m² mais caro entre as capitais no mês de referência. */
export const posicaoRankingCapitais = 2;

export const fonteValorizacao =
  "Índice FipeZAP, preço de venda de imóveis residenciais, dez/2019 a nov/2026.";

const acumula = (chave: "floripa" | "media") =>
  (valorizacao.reduce((acc, a) => acc * (1 + a[chave] / 100), 1) - 1) * 100;

/** Valorização acumulada desde janeiro de 2020, em %. */
export const acumuladoFloripa = acumula("floripa");
export const acumuladoMedia = acumula("media");

export const anosAcimaDaMedia = valorizacao.filter((a) => a.floripa > a.media).length;

export const formatPct = (v: number, casas = 1) =>
  `${v > 0 ? "+" : ""}${v.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })}%`;
