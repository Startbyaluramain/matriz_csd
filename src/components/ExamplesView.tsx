import { CSD_COLUMNS, CSD_EXAMPLES, DATA_FORMAT_LABELS } from '../data/csdData';

export function ExamplesView() {
  const activeExample = CSD_EXAMPLES[0];

  return (
    <div className="space-y-10">
      {/* Page Title */}
      <section>
        <div className="border-b border-white/10 pb-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#f4f4f4]">
            Exemplo de Matriz CSD Preenchida
          </h2>
        </div>
      </section>

      {/* Active Example Brief */}
      <section className="bg-[#262525] border border-white/12 p-6">
        <div className="space-y-3 max-w-3xl">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f4f4f4]">
            {activeExample.project.projectName}
          </h3>
          <p className="text-sm text-[#f4f4f4]/85 leading-relaxed">
            <strong className="text-[#f4f4f4] font-semibold">Problema investigado:</strong>{' '}
            <span className="font-display text-[#c8ff00]">
              &ldquo;{activeExample.project.problemStatement}&rdquo;
            </span>
          </p>
          <p className="text-xs text-[#f4f4f4]/65">
            Público-alvo da pesquisa: {activeExample.project.targetAudience}
          </p>
        </div>
      </section>

      {/* Filled 3-Column CSD Matrix */}
      <section className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#f4f4f4]">
          Matriz CSD preenchida
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {CSD_COLUMNS.map((col) => {
            const colItems = activeExample.items.filter((i) => i.category === col.id);
            return (
              <div
                key={col.id}
                className="flex flex-col bg-[#262525] border border-white/12"
              >
                <div
                  className="px-5 py-3.5 flex items-center justify-between"
                  style={{ backgroundColor: col.headerBg, color: col.headerText }}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-xl font-bold">{col.letter}</span>
                    <span className="font-display text-sm font-bold">{col.title}</span>
                  </div>
                  <span className="font-display text-xs font-bold tabular-nums">
                    {String(colItems.length).padStart(2, '0')} itens
                  </span>
                </div>

                <div className="p-5 space-y-3 flex-1">
                  {colItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-[#1e1d1d] border border-white/10 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className="font-display text-xs font-semibold tabular-nums shrink-0 mt-0.5"
                          style={{ color: col.accentHex }}
                        >
                          {col.letter}
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm text-[#f4f4f4]/90 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                      {item.note && (
                        <p className="text-xs text-[#f4f4f4]/55 pl-7 leading-relaxed">
                          {item.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bridge to Questions */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-[#f4f4f4]">
            Como a matriz virou perguntas para os colegas
          </h3>
          <p className="text-xs text-[#f4f4f4]/65">
            Veja a conexão direta entre cada hipótese/dúvida e a pergunta aplicada no formulário.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeExample.questions.map((q, idx) => {
            const originColor =
              q.originCategory === 'suposicoes' ? '#ffcd40' : '#f80000';
            const originLabel =
              q.originCategory === 'suposicoes' ? 'Suposição' : 'Dúvida';
            return (
              <div
                key={q.id}
                className="bg-[#262525] border border-white/10 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#f4f4f4]/65">
                  <span className="font-display font-bold tabular-nums text-[#c8ff00]">
                    P{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: originColor }} className="font-medium">
                    Origem: {originLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{DATA_FORMAT_LABELS[q.dataFormat].label}</span>
                </div>
                <p className="text-sm font-medium text-[#f4f4f4] leading-relaxed">
                  {q.question}
                </p>
                {q.originText && (
                  <p className="text-xs text-[#f4f4f4]/55">
                    Item da matriz: &ldquo;{q.originText}&rdquo;
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
