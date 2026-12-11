import Link from "next/link";

export function SellBanner() {
  return (
    <section aria-labelledby="vender" className="bg-paper-deep">
      <div className="page-width flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-xl">
          <h2
            id="vender"
            className="font-display text-3xl leading-tight font-medium md:text-4xl"
          >
            Quer vender seu imóvel? Peça uma avaliação gratuita.
          </h2>
          <p className="text-stone mt-3 text-lg">
            Você recebe uma análise do valor de mercado e um plano de venda, sem
            compromisso.
          </p>
        </div>
        <Link
          href="/vender-seu-imovel"
          className="bg-ink text-paper hover:bg-ink-soft inline-flex h-12 shrink-0 items-center justify-center rounded-md px-7 font-semibold transition-colors"
        >
          Solicitar avaliação
        </Link>
      </div>
    </section>
  );
}
