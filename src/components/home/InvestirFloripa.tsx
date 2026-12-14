import Link from "next/link";
import {
  acumuladoFloripa,
  acumuladoMedia,
  formatPct,
  referencia,
} from "@/data/valorizacao";
import { ValorizacaoChart } from "./ValorizacaoChart";

export function InvestirFloripa() {
  return (
    <section aria-labelledby="investir" className="on-dark bg-ink text-paper">
      <div className="page-width grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2
            id="investir"
            className="font-display text-3xl leading-tight font-medium tracking-tight md:text-5xl"
          >
            Por que investir em Florianópolis
          </h2>
          <p className="text-mist mt-5 text-lg">
            Desde 2020, o metro quadrado na cidade subiu mais que a média do país em todos
            os anos. Hoje é o segundo mais caro entre as capitais brasileiras.
          </p>

          <p className="border-ink-soft mt-8 border-t pt-6">
            <span className="font-display text-bronze block text-6xl leading-none font-medium tabular-nums md:text-7xl">
              {formatPct(acumuladoFloripa, 0)}
            </span>
            <span className="mt-3 block">
              de valorização do m² de 2020 até {referencia}, contra{" "}
              <strong className="font-semibold">{formatPct(acumuladoMedia, 0)}</strong> da
              média nacional.
            </span>
          </p>

          <Link
            href="/investir-em-florianopolis"
            className="text-bronze mt-8 inline-block font-medium underline underline-offset-4"
          >
            Ver os números ano a ano.
          </Link>
        </div>

        <ValorizacaoChart escuro />
      </div>
    </section>
  );
}
