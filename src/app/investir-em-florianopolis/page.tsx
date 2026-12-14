import type { Metadata } from "next";
import Link from "next/link";
import {
  acumuladoFloripa,
  acumuladoMedia,
  anosAcimaDaMedia,
  fonteValorizacao,
  formatPct,
  posicaoRankingCapitais,
  precoM2Inicial,
  referencia,
  referenciaCurta,
  valorizacao,
} from "@/data/valorizacao";
import { ValorizacaoChart } from "@/components/home/ValorizacaoChart";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Por que investir em imóveis em Florianópolis",
  description: `O m² residencial em Florianópolis valorizou ${formatPct(acumuladoFloripa, 0)} de 2020 até ${referencia}, contra ${formatPct(acumuladoMedia, 0)} da média nacional (Índice FipeZAP). Veja os números ano a ano.`,
  alternates: { canonical: "/investir-em-florianopolis" },
};

const brl = (v: number) =>
  v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

const atual = valorizacao[valorizacao.length - 1];

const motivos = [
  {
    t: "Terra escassa",
    d: "Florianópolis é, em sua maior parte, uma ilha, e boa parte do território é protegida por legislação ambiental. Há pouco espaço para novos empreendimentos, o que sustenta o preço do que já existe e do que é lançado.",
  },
  {
    t: "Qualidade de vida",
    d: "Praias, natureza, segurança acima da média das capitais e um dos melhores IDHs do país atraem famílias e profissionais de outras regiões, que chegam para morar e não só para passar férias.",
  },
  {
    t: "Economia que não depende de uma coisa só",
    d: "Tecnologia, turismo, serviços e setor público convivem na cidade. Essa mistura dá fôlego à demanda por moradia ao longo do ano, não apenas na temporada.",
  },
  {
    t: "Liquidez e renda",
    d: "Imóveis bem localizados têm procura constante, para revenda e para locação, inclusive de temporada. Isso facilita tanto a entrada quanto a saída do investimento.",
  },
];

export default function InvestirPage() {
  const whatsapp = buildWhatsAppLink({
    mensagem:
      "Olá, Cleiton! Vi os dados de valorização no site e quero conversar sobre investir em Florianópolis.",
  });

  return (
    <div className="page-width py-12 md:py-20">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          Por que investir em Florianópolis
        </h1>
        <p className="font-display mt-6 text-2xl leading-snug md:text-3xl">
          Em quase sete anos, o metro quadrado da cidade praticamente dobrou de preço, num
          ritmo bem acima da média do país.
        </p>
      </header>

      <dl className="border-line mt-14 grid gap-8 border-t pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-stone text-sm">Valorização de 2020 a {referenciaCurta}</dt>
          <dd className="font-display mt-2 text-5xl font-medium tabular-nums">
            {formatPct(acumuladoFloripa, 0)}
          </dd>
          <dd className="text-stone mt-1 text-sm">
            Média nacional: {formatPct(acumuladoMedia, 0)}
          </dd>
        </div>
        <div>
          <dt className="text-stone text-sm">Preço médio do m² ({referenciaCurta})</dt>
          <dd className="font-display mt-2 text-5xl font-medium tabular-nums">
            {brl(atual.precoM2)}
          </dd>
          <dd className="text-stone mt-1 text-sm">
            Era {brl(precoM2Inicial)} em dezembro de 2019
          </dd>
        </div>
        <div>
          <dt className="text-stone text-sm">Ranking entre as capitais</dt>
          <dd className="font-display mt-2 text-5xl font-medium tabular-nums">
            {posicaoRankingCapitais}º
          </dd>
          <dd className="text-stone mt-1 text-sm">metro quadrado mais caro do Brasil</dd>
        </div>
      </dl>

      <section
        aria-labelledby="ano-a-ano"
        className="mt-20 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
      >
        <div>
          <h2 id="ano-a-ano" className="font-display text-3xl leading-tight md:text-4xl">
            Acima da média em {anosAcimaDaMedia} de {valorizacao.length} anos
          </h2>
          <p className="text-stone mt-4 text-lg">
            A valorização anual de Florianópolis superou a média das cidades acompanhadas
            pelo Índice FipeZAP em todos os anos desde 2020. O pico foi em 2021, com alta
            de {formatPct(valorizacao[1].floripa)}.
          </p>
        </div>
        <ValorizacaoChart comparar />
      </section>

      <section aria-labelledby="tabela" className="mt-20">
        <h2 id="tabela" className="font-display text-3xl">
          Os números
        </h2>
        <div className="mt-6">
          <table className="w-full text-left text-sm tabular-nums sm:text-base">
            <thead className="text-stone text-xs sm:text-sm">
              <tr className="border-line border-b">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Ano
                </th>
                <th scope="col" className="py-3 pr-3 text-right font-medium sm:pr-4">
                  <span className="sm:hidden">Floripa</span>
                  <span className="hidden sm:inline">Florianópolis</span>
                </th>
                <th scope="col" className="py-3 pr-3 text-right font-medium sm:pr-4">
                  <span className="sm:hidden">Média</span>
                  <span className="hidden sm:inline">Média nacional</span>
                </th>
                <th scope="col" className="py-3 text-right font-medium">
                  <span className="sm:hidden">m²</span>
                  <span className="hidden sm:inline">m² em Florianópolis</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {valorizacao.map((a) => (
                <tr key={a.ano} className="border-line border-b">
                  <th scope="row" className="py-3 pr-3 font-medium sm:pr-4">
                    {a.ano}
                    {a.parcial && (
                      <>
                        <span className="sm:hidden">*</span>
                        <span className="text-stone hidden font-normal sm:inline">
                          {" "}
                          (até {referenciaCurta})
                        </span>
                      </>
                    )}
                  </th>
                  <td className="py-3 pr-3 text-right font-semibold sm:pr-4">
                    {formatPct(a.floripa, 2)}
                  </td>
                  <td className="text-stone py-3 pr-3 text-right sm:pr-4">
                    {formatPct(a.media, 2)}
                  </td>
                  <td className="py-3 text-right">{brl(a.precoM2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-stone mt-4 text-sm">
          <span className="sm:hidden">* 2026 acumulado até {referenciaCurta}. </span>
          Fonte: {fonteValorizacao} Variação nominal do preço anunciado, sem descontar a
          inflação. Valorização passada não garante valorização futura.
        </p>
      </section>

      <section aria-labelledby="motivos" className="mt-20">
        <h2 id="motivos" className="font-display text-3xl">
          O que sustenta essa valorização
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {motivos.map((m) => (
            <li key={m.t} className="border-line border-t pt-4">
              <h3 className="font-display text-xl">{m.t}</h3>
              <p className="text-stone mt-2">{m.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="onde"
        className="on-dark bg-ink text-paper mt-20 rounded-lg px-6 py-12 md:px-12 md:py-16"
      >
        <h2
          id="onde"
          className="font-display max-w-2xl text-3xl leading-tight md:text-4xl"
        >
          A média da cidade é o ponto de partida. A escolha do imóvel faz a diferença.
        </h2>
        <p className="text-mist mt-4 max-w-2xl text-lg">
          Bairro, fase da obra, padrão do empreendimento e preço de entrada mudam muito o
          resultado de um investimento. O Cleiton atua principalmente no Leste e no Sul da
          Ilha e ajuda você a comparar as opções com os números na mesa.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="bg-bronze text-ink hover:bg-paper inline-flex h-12 items-center rounded-md px-7 font-semibold transition-colors"
          >
            Conversar sobre investimento
          </a>
          <Link href="/lancamentos" className="text-bronze underline underline-offset-4">
            Ver lançamentos
          </Link>
        </div>
      </section>
    </div>
  );
}
