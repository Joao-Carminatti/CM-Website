import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Monogram } from "@/components/ui/Monogram";

const diferenciais = [
  "17 anos de atuação em Florianópolis e Grande Florianópolis",
  "Lançamentos, imóveis na planta e imóveis prontos",
  "Foco nas regiões Leste e Sul da Ilha",
];

export function About() {
  return (
    <section aria-labelledby="sobre" className="on-dark bg-ink text-paper">
      <div className="page-width grid items-center gap-12 pt-20 pb-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:pt-28 md:pb-20">
        {/* Placeholder da foto: substituir por <Image> quando houver foto */}
        <div
          role="img"
          aria-label="Espaço reservado para a foto do corretor Cleiton Molon"
          className="from-ink-soft to-ink border-ink-soft text-bronze flex aspect-[4/5] items-center justify-center rounded-lg border bg-gradient-to-b"
        >
          <Monogram className="size-24 opacity-60" />
        </div>
        <div>
          <h2
            id="sobre"
            className="font-display text-3xl leading-tight font-medium md:text-5xl"
          >
            {siteConfig.nome}, consultor imobiliário
          </h2>
          <p className="text-mist mt-5 text-lg">
            Com 17 anos de atuação no mercado imobiliário de Florianópolis e Grande
            Florianópolis, Cleiton atende com abordagem consultiva e estratégica: parte
            das necessidades de cada cliente para identificar as melhores oportunidades,
            seja para morar ou para investir.
          </p>
          <p className="mt-4">
            <span className="text-mist">CRECI </span>
            <strong>{siteConfig.creci}</strong>
          </p>
          <ul className="border-ink-soft mt-8 divide-y divide-[var(--color-ink-soft)] border-y">
            {diferenciais.map((d) => (
              <li key={d} className="flex items-start gap-3 py-3">
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="text-bronze mt-1 size-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                {d}
              </li>
            ))}
          </ul>
          <Link
            href="/sobre"
            className="text-bronze mt-8 inline-block underline underline-offset-4"
          >
            Ler a bio completa.
          </Link>
        </div>
      </div>
    </section>
  );
}
