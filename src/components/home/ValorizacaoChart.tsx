import { valorizacao, formatPct, referenciaCurta } from "@/data/valorizacao";

/**
 * Barras verticais da valorização anual. Uma série (Florianópolis) ou duas
 * (Florianópolis e média nacional), com o valor escrito sobre cada barra:
 * são poucos anos e o número é a informação principal, inclusive no celular,
 * onde não há hover. Uma tabela equivalente fica disponível para leitores de tela.
 */
export function ValorizacaoChart({
  comparar = false,
  escuro = false,
  className = "",
}: {
  comparar?: boolean;
  /** Sobre fundo `ink` (seção da home): barras em bronze. Sobre `paper`: azul-noite. */
  escuro?: boolean;
  className?: string;
}) {
  const t = escuro
    ? {
        barra: "bg-bronze",
        rotulo: "text-paper font-semibold",
        media: "bg-ink-soft",
        secundario: "text-mist",
        eixo: "border-ink-soft",
      }
    : {
        barra: "bg-ink",
        rotulo: "text-ink font-semibold",
        media: "bg-mist",
        secundario: "text-stone",
        eixo: "border-line",
      };
  const max = Math.max(...valorizacao.map((a) => Math.max(a.floripa, a.media)));
  const altura = (v: number) => `${(v / max) * 100}%`;

  return (
    <figure className={className}>
      {comparar && (
        <div
          aria-hidden="true"
          className={`${t.secundario} mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm`}
        >
          <span className="flex items-center gap-2">
            <span className={`${t.barra} size-3 rounded-sm`} />
            Florianópolis
          </span>
          <span className="flex items-center gap-2">
            <span className={`${t.media} size-3 rounded-sm`} />
            Média nacional (Índice FipeZAP)
          </span>
        </div>
      )}

      <div aria-hidden="true" className={`${t.eixo} border-b`}>
        <div className="flex h-60 items-stretch gap-2 pt-6 md:h-72 md:gap-3">
          {valorizacao.map((a) => (
            <div key={a.ano} className="flex flex-1 items-end justify-center gap-[2px]">
              <Barra
                valor={a.floripa}
                altura={altura(a.floripa)}
                parcial={a.parcial}
                cor={t.barra}
                rotulo={t.rotulo}
              />
              {comparar && (
                <Barra
                  valor={a.media}
                  altura={altura(a.media)}
                  parcial={a.parcial}
                  cor={t.media}
                  rotulo={`${t.secundario} hidden md:block`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-2 md:gap-3">
        {valorizacao.map((a) => (
          <span
            key={a.ano}
            className={`${t.secundario} flex-1 text-center text-xs md:text-sm`}
          >
            {a.ano}
            {a.parcial && "*"}
          </span>
        ))}
      </div>

      <div className="sr-only">
        <table>
          <caption>Valorização anual do preço de venda de imóveis residenciais</caption>
          <thead>
            <tr>
              <th scope="col">Ano</th>
              <th scope="col">Florianópolis</th>
              {comparar && <th scope="col">Média nacional</th>}
            </tr>
          </thead>
          <tbody>
            {valorizacao.map((a) => (
              <tr key={a.ano}>
                <th scope="row">
                  {a.ano}
                  {a.parcial && ` (até ${referenciaCurta})`}
                </th>
                <td>{formatPct(a.floripa, 2)}</td>
                {comparar && <td>{formatPct(a.media, 2)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className={`${t.secundario} mt-4 text-xs leading-relaxed`}>
        * 2026 acumulado até {referenciaCurta}. Fonte: Índice FipeZAP, preço de venda de
        imóveis residenciais.
      </figcaption>
    </figure>
  );
}

function Barra({
  valor,
  altura,
  parcial,
  cor,
  rotulo,
}: {
  valor: number;
  altura: string;
  parcial?: boolean;
  cor: string;
  rotulo: string;
}) {
  return (
    <div className="flex h-full w-full max-w-12 items-end">
      <span className="relative block w-full" style={{ height: altura }}>
        <span
          className={`absolute inset-0 rounded-t-[4px] ${cor} ${parcial ? "opacity-55" : ""}`}
        />
        <span
          className={`absolute bottom-full left-1/2 mb-1 -translate-x-1/2 text-[0.65rem] leading-none whitespace-nowrap tabular-nums md:text-xs ${rotulo}`}
        >
          {formatPct(valor)}
        </span>
      </span>
    </div>
  );
}
