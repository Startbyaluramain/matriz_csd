import { useState } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { StartBars } from './BrandMark';
import { CSD_COLUMNS, DATA_FORMAT_LABELS, formatProblemSentence } from '../data/csdData';
import type { CsdWorkspaceData } from '../types/csd';
import { downloadCsdDocx } from '../utils/exportDocx';

interface DocumentExportViewProps {
  data: CsdWorkspaceData;
  onBackToEditor: () => void;
}

const ORIGIN_SHORT = {
  suposicoes: 'Suposição',
  duvidas: 'Dúvida',
  geral: 'Geral',
};

export function DocumentExportView({
  data,
  onBackToEditor,
}: DocumentExportViewProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const today = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const handleDownloadDocx = async () => {
    setIsExporting(true);
    setExportMessage(null);
    try {
      await downloadCsdDocx(data);
      setExportMessage(
        'Documento Word (.docx) baixado! Você pode abrir no Microsoft Word ou importar direto no Google Docs.'
      );
    } catch {
      setExportMessage(
        'Não foi possível gerar o arquivo .docx. Tente novamente em instantes.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const totalItems = data.items.length;

  return (
    <div className="space-y-8">
      {/* Export Controls Bar (hidden when printing) */}
      <section className="no-print bg-[#262525] border border-white/12 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-semibold text-[#f4f4f4]">
              Prévia do Documento Final
            </h2>
            <p className="text-sm text-[#f4f4f4]/75 max-w-2xl">
              Confira como ficou sua Matriz CSD e o roteiro de perguntas. Baixe o arquivo em Word (.docx) para salvar ou abrir no Google Docs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadDocx}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-display font-bold bg-[#c8ff00] text-[#1e1d1d] hover:bg-[#d8ff4d] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{isExporting ? 'Gerando .docx...' : 'Baixar Word (.docx)'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs">
          <button
            type="button"
            onClick={onBackToEditor}
            className="inline-flex items-center gap-1.5 text-[#f4f4f4]/75 hover:text-[#c8ff00] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Voltar para editar</span>
          </button>

          <span className="font-display tabular-nums text-[#f4f4f4]/60">
            {totalItems} itens na matriz <span aria-hidden="true">·</span> {data.questions.length}{' '}
            perguntas de pesquisa
          </span>
        </div>

        {exportMessage && (
          <div
            role="status"
            className="bg-[#1e1d1d] border border-[#c8ff00]/60 px-4 py-3 text-xs text-[#f4f4f4]"
          >
            {exportMessage}
          </div>
        )}
      </section>

      {/* Off-White Printable Paper Preview (Brandbook Pages 6 & 11) */}
      <article className="print-only-sheet bg-[#f4f4f4] text-[#1e1d1d] border border-white/15 max-w-[1040px] mx-auto p-6 sm:p-10 md:p-12 space-y-8 shadow-2xl">
        {/* Document Brand Top Header */}
        <header className="border-b-2 border-[#1e1d1d] pb-6 space-y-4">
          <div className="flex items-center justify-between gap-4 text-xs font-display font-semibold text-[#1e1d1d]/80">
            <span className="inline-flex items-center gap-2.5">
              <StartBars dark />
              <span>START BY ALURA</span>
            </span>
            <span className="text-right">
              CIÊNCIA DE DADOS: CONSTRUINDO UMA ANÁLISE DE DADOS COM PYTHON
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1e1d1d] tracking-tight">
              Matriz CSD — {data.project.projectName.trim() || 'Projeto sem título'}
            </h1>
            <p className="text-sm text-[#1e1d1d]/70">
              Levantamento de hipóteses e roteiro de pesquisa com estudantes · {today}
            </p>
          </div>
        </header>

        {/* 01. Metadata Grid */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#9a4cbf]">
            01. IDENTIFICAÇÃO DO PROJETO
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#1e1d1d]/15 bg-white">
            <div className="p-4 border-b sm:border-r border-[#1e1d1d]/12 space-y-1">
              <p className="font-display text-[11px] font-semibold text-[#1e1d1d]/60">
                Nome do App / Projeto
              </p>
              <p className="text-sm font-semibold text-[#1e1d1d]">
                {data.project.projectName.trim() || 'Não preenchido'}
              </p>
            </div>
            <div className="p-4 border-b border-[#1e1d1d]/12 space-y-1">
              <p className="font-display text-[11px] font-semibold text-[#1e1d1d]/60">
                Estudante(s) / Integrantes
              </p>
              <p className="text-sm text-[#1e1d1d]">
                {data.project.students.trim() || 'Não preenchido'}
              </p>
            </div>
            <div className="p-4 border-b border-[#1e1d1d]/12 sm:col-span-2 space-y-1">
              <p className="font-display text-[11px] font-semibold text-[#1e1d1d]/60">
                Problema dos Estudantes Investigado
              </p>
              <p className="text-sm text-[#1e1d1d] leading-relaxed">
                {formatProblemSentence(data.project.problemStatement) || 'Não preenchido'}
              </p>
            </div>
            <div className="p-4 sm:col-span-2 space-y-1">
              <p className="font-display text-[11px] font-semibold text-[#1e1d1d]/60">
                Público-alvo da Pesquisa (Colegas)
              </p>
              <p className="text-sm text-[#1e1d1d]">
                {data.project.targetAudience.trim() || 'Não preenchido'}
              </p>
            </div>
          </div>
        </section>

        {/* 02. CSD Matrix Grid (Off-White Accessible Colors from Page 6) */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#9a4cbf]">
            02. MATRIZ CSD (CERTEZAS, SUPOSIÇÕES E DÚVIDAS)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {CSD_COLUMNS.map((col) => {
              const colItems = data.items.filter((i) => i.category === col.id);
              const docHeaderBg =
                col.id === 'certezas'
                  ? '#2076aa'
                  : col.id === 'suposicoes'
                  ? '#ffcd40'
                  : '#e20000';
              const docHeaderText = col.id === 'suposicoes' ? '#1e1d1d' : '#f4f4f4';

              return (
                <div
                  key={col.id}
                  className="bg-white border border-[#1e1d1d]/15 flex flex-col"
                >
                  <div
                    className="px-4 py-3 flex items-center justify-between"
                    style={{ backgroundColor: docHeaderBg, color: docHeaderText }}
                  >
                    <span className="font-display text-sm font-bold">
                      {col.letter} — {col.title}
                    </span>
                    <span className="font-display text-xs font-bold tabular-nums">
                      {String(colItems.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="p-4 space-y-3 flex-1">
                    {colItems.length === 0 ? (
                      <p className="text-xs italic text-[#1e1d1d]/50">
                        Nenhum item registrado nesta coluna.
                      </p>
                    ) : (
                      colItems.map((item, idx) => (
                        <div
                          key={item.id}
                          className="pb-2.5 border-b border-[#1e1d1d]/10 last:border-b-0 last:pb-0 space-y-1"
                        >
                          <p className="text-sm text-[#1e1d1d] leading-relaxed">
                            <span
                              className="font-display text-xs font-bold mr-1.5 tabular-nums"
                              style={{ color: col.docHex }}
                            >
                              {col.letter}
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {item.text}
                          </p>
                          {item.note && (
                            <p className="text-xs text-[#1e1d1d]/60 pl-7 italic">
                              Obs.: {item.note}
                            </p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 03. Research Questions Table */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#9a4cbf]">
            03. ROTEIRO DE PERGUNTAS PARA OS COLEGAS
          </h2>

          {data.questions.length === 0 ? (
            <div className="bg-white border border-[#1e1d1d]/15 p-5 text-sm text-[#1e1d1d]/60 italic">
              Nenhuma pergunta de pesquisa adicionada ainda. Volte à aba &ldquo;Minha Matriz&rdquo; para criar perguntas a partir das suas Suposições e Dúvidas.
            </div>
          ) : (
            <div className="overflow-x-auto bg-white border border-[#1e1d1d]/15">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#1e1d1d] text-[#f4f4f4] font-display text-xs">
                    <th className="py-2.5 px-3 font-semibold">#</th>
                    <th className="py-2.5 px-3 font-semibold">Pergunta</th>
                    <th className="py-2.5 px-3 font-semibold">Origem / Formato</th>
                    {data.questions.some((q) => Boolean(q.analysisGoal?.trim())) && (
                      <th className="py-2.5 px-3 font-semibold">Objetivo na Análise</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e1d1d]/12">
                  {data.questions.map((q, idx) => (
                    <tr key={q.id} className="align-top">
                      <td className="py-3 px-3 font-display text-xs font-bold tabular-nums text-[#1e1d1d]">
                        P{String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-3 space-y-1">
                        <p className="font-medium text-[#1e1d1d] leading-relaxed">
                          {q.question}
                        </p>
                        {q.originText && (
                          <p className="text-xs text-[#1e1d1d]/60 italic">
                            Ref.: &ldquo;{q.originText}&rdquo;
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap text-xs">
                        <p className="font-semibold text-[#1e1d1d]">
                          {ORIGIN_SHORT[q.originCategory]}
                        </p>
                        <p className="text-[#1e1d1d]/65">
                          {DATA_FORMAT_LABELS[q.dataFormat].label}
                        </p>
                      </td>
                      {data.questions.some((item) => Boolean(item.analysisGoal?.trim())) && (
                        <td className="py-3 px-3 text-xs text-[#1e1d1d]/80 leading-relaxed">
                          {q.analysisGoal || '—'}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Document Footer */}
        <footer className="pt-4 border-t border-[#1e1d1d]/15 flex items-center justify-between text-[11px] text-[#1e1d1d]/55 font-display">
          <span>
            Start by Alura | Ciência de Dados: Construindo uma Análise de Dados com Python
          </span>
          <span>Base para pesquisa e análise de dados</span>
        </footer>
      </article>
    </div>
  );
}
