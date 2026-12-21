import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageSquarePlus,
  Pencil,
  Plus,
  Trash2,
  Check,
  X,
} from 'lucide-react';
import { CSD_COLUMNS, FIELD_LEGENDS, PROBLEM_PREFIX } from '../data/csdData';
import type { CsdCategory, CsdItem, ProjectInfo } from '../types/csd';

interface MatrixEditorProps {
  project: ProjectInfo;
  items: CsdItem[];
  onProjectChange: (updated: ProjectInfo) => void;
  onAddItem: (category: CsdCategory, text: string, note?: string) => void;
  onUpdateItem: (id: string, text: string, note?: string) => void;
  onDeleteItem: (id: string) => void;
  onMoveItem: (id: string, targetCategory: CsdCategory) => void;
  onCreateQuestionFromItem: (item: CsdItem) => void;
  onResetAll: () => void;
  onGoToExamples: () => void;
  onGoToDocument: () => void;
}

const CATEGORY_ORDER: CsdCategory[] = ['certezas', 'suposicoes', 'duvidas'];

const CATEGORY_SHORT_NAME: Record<CsdCategory, string> = {
  certezas: 'Certezas',
  suposicoes: 'Suposições',
  duvidas: 'Dúvidas',
};

export function MatrixEditor({
  project,
  items,
  onProjectChange,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onMoveItem,
  onCreateQuestionFromItem,
  onResetAll,
  onGoToExamples,
  onGoToDocument,
}: MatrixEditorProps) {
  const [drafts, setDrafts] = useState<Record<CsdCategory, { text: string; note: string }>>({
    certezas: { text: '', note: '' },
    suposicoes: { text: '', note: '' },
    duvidas: { text: '', note: '' },
  });

  const [expandedGuides, setExpandedGuides] = useState<Record<CsdCategory, boolean>>({
    certezas: false,
    suposicoes: false,
    duvidas: false,
  });

  const [showNoteInput, setShowNoteInput] = useState<Record<CsdCategory, boolean>>({
    certezas: false,
    suposicoes: false,
    duvidas: false,
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editNote, setEditNote] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const handleFieldChange = (field: keyof ProjectInfo, value: string) => {
    onProjectChange({ ...project, [field]: value });
  };

  const handleSubmitDraft = (category: CsdCategory) => {
    const cleanText = drafts[category].text.trim();
    if (!cleanText) return;
    const cleanNote = drafts[category].note.trim();
    onAddItem(category, cleanText, cleanNote || undefined);
    setDrafts((prev) => ({
      ...prev,
      [category]: { text: '', note: '' },
    }));
  };

  const startEditing = (item: CsdItem) => {
    setEditingId(item.id);
    setEditText(item.text);
    setEditNote(item.note ?? '');
  };

  const saveEdit = (id: string) => {
    const clean = editText.trim();
    if (!clean) return;
    onUpdateItem(id, clean, editNote.trim() || undefined);
    setEditingId(null);
  };

  const counts = {
    certezas: items.filter((i) => i.category === 'certezas').length,
    suposicoes: items.filter((i) => i.category === 'suposicoes').length,
    duvidas: items.filter((i) => i.category === 'duvidas').length,
  };

  return (
    <div className="space-y-12">
      {/* Section 01: Project Context */}
      <section aria-labelledby="section-contexto-title" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <h2
              id="section-contexto-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#f4f4f4]"
            >
              01. Identificação do Projeto e Problema
            </h2>
            <p className="text-sm text-[#f4f4f4]/70 max-w-2xl">
              Preencha os dados iniciais do projeto (individual ou em grupo). Essas informações formam o cabeçalho do documento final que será gerado.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#f4f4f4]/60 shrink-0">
            <button
              type="button"
              onClick={onGoToExamples}
              className="text-[#31b1ff] hover:text-[#f4f4f4] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Ver exemplo preenchido
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#262525] border border-white/10 p-6">
          <div className="space-y-2">
            <label htmlFor="projectName" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Nome do App ou Projeto
            </label>
            <p className="text-xs text-[#f4f4f4]/65 leading-relaxed">
              {FIELD_LEGENDS.projectName}
            </p>
            <input
              id="projectName"
              type="text"
              value={project.projectName}
              onChange={(e) => handleFieldChange('projectName', e.target.value)}
              placeholder="Ex: CronoEM, ConectaEM..."
              className="w-full bg-[#1e1d1d] border border-white/15 px-3.5 py-2.5 text-sm text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:border-[#c8ff00] transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="students" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Estudante(s) / Integrantes
            </label>
            <p className="text-xs text-[#f4f4f4]/65 leading-relaxed">
              {FIELD_LEGENDS.students}
            </p>
            <input
              id="students"
              type="text"
              value={project.students}
              onChange={(e) => handleFieldChange('students', e.target.value)}
              placeholder="Ex: Ana Silva (individual) ou Ana Silva, Lucas Oliveira e Mariana Costa"
              className="w-full bg-[#1e1d1d] border border-white/15 px-3.5 py-2.5 text-sm text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:border-[#c8ff00] transition-colors"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="problemStatement" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Problema dos Estudantes Investigado
            </label>
            <p className="text-xs text-[#f4f4f4]/65 leading-relaxed">
              {FIELD_LEGENDS.problemStatement}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center bg-[#1e1d1d] border border-white/15 focus-within:border-[#c8ff00] transition-colors">
              <span
                aria-hidden="true"
                className="font-display text-xs sm:text-sm font-semibold text-[#c8ff00] bg-[#222121] border-b sm:border-b-0 sm:border-r border-white/10 px-3.5 py-2.5 whitespace-nowrap shrink-0"
              >
                “Um app para ajudar estudantes a resolver
              </span>
              <div className="flex items-center flex-1 min-w-0">
                <input
                  id="problemStatement"
                  type="text"
                  value={
                    project.problemStatement.startsWith(PROBLEM_PREFIX)
                      ? project.problemStatement.slice(PROBLEM_PREFIX.length).replace(/\.+$/, '')
                      : project.problemStatement.replace(/\.+$/, '')
                  }
                  onChange={(e) => {
                    const tail = e.target.value.replace(/\.+$/, '');
                    handleFieldChange(
                      'problemStatement',
                      tail ? `${PROBLEM_PREFIX}${tail}` : ''
                    );
                  }}
                  placeholder="ex: o acúmulo de trabalhos e revisões na véspera das provas"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:outline-none"
                />
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-semibold text-[#c8ff00] pr-3.5 shrink-0"
                >
                  .”
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="targetAudience" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Público-alvo da Pesquisa (Colegas)
            </label>
            <p className="text-xs text-[#f4f4f4]/65 leading-relaxed">
              {FIELD_LEGENDS.targetAudience}
            </p>
            <input
              id="targetAudience"
              type="text"
              value={project.targetAudience}
              onChange={(e) => handleFieldChange('targetAudience', e.target.value)}
              placeholder="Ex: Colegas do 1º ao 3º ano do período matutino"
              className="w-full bg-[#1e1d1d] border border-white/15 px-3.5 py-2.5 text-sm text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:border-[#c8ff00] transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Section 02: Interactive 3-Column CSD Matrix */}
      <section aria-labelledby="section-matriz-title" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <h2
              id="section-matriz-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#f4f4f4]"
            >
              02. Matriz CSD — Levantamento de Hipóteses
            </h2>
            <p className="text-sm text-[#f4f4f4]/70 max-w-3xl">
              Leia a legenda de cada coluna antes de preencher. Se mudar de ideia sobre um item, use as setas para movê-lo entre Certezas, Suposições e Dúvidas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#f4f4f4]/70 shrink-0">
            <span className="font-display tabular-nums">
              {counts.certezas} C <span aria-hidden="true">·</span> {counts.suposicoes} S{' '}
              <span aria-hidden="true">·</span> {counts.duvidas} D
            </span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-[#f4f4f4]/65 hover:text-[#f80000] transition-colors cursor-pointer whitespace-nowrap"
              >
                Limpar tudo
              </button>
            ) : (
              <span className="inline-flex items-center gap-2">
                <span className="text-[#ffcd40]">Apagar rascunho?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmClear(false);
                  }}
                  className="px-2 py-0.5 bg-[#f80000] text-[#f4f4f4] font-semibold cursor-pointer"
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-0.5 border border-white/20 text-[#f4f4f4] cursor-pointer"
                >
                  Cancelar
                </button>
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {CSD_COLUMNS.map((col, colIndex) => {
            const colItems = items.filter((item) => item.category === col.id);
            const draft = drafts[col.id];
            const isGuideOpen = expandedGuides[col.id];
            const prevCategory = colIndex > 0 ? CATEGORY_ORDER[colIndex - 1] : null;
            const nextCategory =
              colIndex < CATEGORY_ORDER.length - 1 ? CATEGORY_ORDER[colIndex + 1] : null;

            return (
              <div
                key={col.id}
                className="flex flex-col bg-[#262525] border border-white/12"
              >
                {/* Brandbook Primary Color Block Header (Accessibility verified on Page 5) */}
                <div
                  className="px-5 py-4 flex items-center justify-between gap-3"
                  style={{ backgroundColor: col.headerBg, color: col.headerText }}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-display text-2xl font-bold leading-none">
                      {col.letter}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold leading-tight truncate">
                        {col.title}
                      </h3>
                      <p className="text-xs font-medium opacity-85 truncate">
                        {col.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-sm font-bold tabular-nums shrink-0">
                    {String(colItems.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Column Legend / Instructions ("O que colocar aqui") */}
                <div className="px-5 py-4 border-b border-white/10 bg-[#222121] space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-display font-semibold tracking-wide text-[#f4f4f4]/90">
                      O que colocar aqui
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGuides((prev) => ({ ...prev, [col.id]: !prev[col.id] }))
                      }
                      aria-expanded={isGuideOpen}
                      className="inline-flex items-center gap-1 text-xs text-[#c8ff00] hover:underline cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isGuideOpen ? 'Menos dicas' : 'Ver dicas'}</span>
                      {isGuideOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-[#f4f4f4]/75 leading-relaxed">
                    {col.whatToPut}
                  </p>

                  <p className="text-xs text-[#f4f4f4]/90 font-medium leading-relaxed">
                    Pergunta-guia: <span className="font-normal text-[#f4f4f4]/75">{col.guidingQuestion}</span>
                  </p>

                  {isGuideOpen && (
                    <div className="pt-2.5 mt-2.5 border-t border-white/10 space-y-2.5">
                      <p className="text-xs text-[#f4f4f4]/75 leading-relaxed">
                        <strong className="text-[#f4f4f4] font-semibold">Conexão com a pesquisa:</strong>{' '}
                        {col.nextStepLink}
                      </p>
                      <div className="space-y-1.5">
                        <p className="text-xs text-[#f4f4f4]/60">
                          Clique para começar uma frase:
                        </p>
                        <div className="flex flex-col gap-1.5">
                          {col.quickStarters.map((starter) => (
                            <button
                              key={starter}
                              type="button"
                              onClick={() =>
                                setDrafts((prev) => ({
                                  ...prev,
                                  [col.id]: { ...prev[col.id], text: starter + ' ' },
                                }))
                              }
                              className="text-left text-xs text-[#f4f4f4]/80 hover:text-[#c8ff00] bg-[#1e1d1d] border border-white/10 hover:border-[#c8ff00]/60 px-2.5 py-1.5 transition-colors cursor-pointer"
                            >
                              {starter}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Add Item Composer */}
                <div className="p-5 border-b border-white/10 space-y-3">
                  <label htmlFor={`draft-${col.id}`} className="sr-only">
                    Adicionar item em {col.title}
                  </label>
                  <textarea
                    id={`draft-${col.id}`}
                    rows={3}
                    value={draft.text}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [col.id]: { ...prev[col.id], text: e.target.value },
                      }))
                    }
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                        e.preventDefault();
                        handleSubmitDraft(col.id);
                      }
                    }}
                    placeholder={col.placeholder}
                    className="w-full bg-[#1e1d1d] border border-white/15 px-3 py-2.5 text-sm text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:border-[#c8ff00] transition-colors resize-y"
                  />

                  {showNoteInput[col.id] && (
                    <input
                      type="text"
                      value={draft.note}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [col.id]: { ...prev[col.id], note: e.target.value },
                        }))
                      }
                      placeholder={col.notePlaceholder}
                      className="w-full bg-[#1e1d1d] border border-white/15 px-3 py-2 text-xs text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:border-[#c8ff00] transition-colors"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setShowNoteInput((prev) => ({ ...prev, [col.id]: !prev[col.id] }))
                      }
                      className="text-xs text-[#f4f4f4]/60 hover:text-[#f4f4f4] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {showNoteInput[col.id] ? 'Ocultar observação' : '+ Observação opcional'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSubmitDraft(col.id)}
                      disabled={!draft.text.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold bg-[#c8ff00] text-[#1e1d1d] hover:bg-[#d8ff4d] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Adicionar</span>
                    </button>
                  </div>
                </div>

                {/* Items List */}
                <div className="p-5 space-y-3 min-h-[200px]">
                  {colItems.length === 0 ? (
                    <div className="py-8 text-center space-y-2 border border-dashed border-white/12 px-4">
                      <p className="font-display text-xs text-[#f4f4f4]/65">
                        Nenhum item em {col.title} ainda.
                      </p>
                      <p className="text-xs text-[#f4f4f4]/45 leading-relaxed">
                        Escreva acima pelo menos 3 itens para construir uma boa base de pesquisa.
                      </p>
                    </div>
                  ) : (
                    colItems.map((item, idx) => {
                      const isEditing = editingId === item.id;
                      return (
                        <article
                          key={item.id}
                          className="bg-[#1e1d1d] border border-white/10 p-4 space-y-3"
                        >
                          {isEditing ? (
                            <div className="space-y-2.5">
                              <textarea
                                rows={3}
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className="w-full bg-[#262525] border border-[#c8ff00]/60 px-2.5 py-2 text-sm text-[#f4f4f4] resize-y"
                              />
                              <input
                                type="text"
                                value={editNote}
                                onChange={(e) => setEditNote(e.target.value)}
                                placeholder={col.notePlaceholder}
                                className="w-full bg-[#262525] border border-white/15 px-2.5 py-1.5 text-xs text-[#f4f4f4] placeholder:text-[#f4f4f4]/35"
                              />
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setEditingId(null)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#f4f4f4]/75 border border-white/15 hover:text-[#f4f4f4] cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Cancelar</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => saveEdit(item.id)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#c8ff00] text-[#1e1d1d] cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Salvar</span>
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="flex items-start justify-between gap-3">
                                <span
                                  className="font-display text-xs font-semibold tabular-nums shrink-0 mt-0.5"
                                  style={{ color: col.accentHex }}
                                >
                                  {col.letter}
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <p className="text-sm text-[#f4f4f4] leading-relaxed flex-1">
                                  {item.text}
                                </p>
                              </div>

                              {item.note && (
                                <p className="text-xs text-[#f4f4f4]/60 pl-7 leading-relaxed">
                                  Nota: {item.note}
                                </p>
                              )}

                              {/* Card Controls */}
                              <div className="pt-2.5 border-t border-white/8 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1">
                                  {prevCategory && (
                                    <button
                                      type="button"
                                      onClick={() => onMoveItem(item.id, prevCategory)}
                                      title={`Mover para ${CATEGORY_SHORT_NAME[prevCategory]}`}
                                      aria-label={`Mover item para ${CATEGORY_SHORT_NAME[prevCategory]}`}
                                      className="p-1.5 text-[#f4f4f4]/60 hover:text-[#f4f4f4] hover:bg-white/5 transition-colors cursor-pointer"
                                    >
                                      <ArrowLeft className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                  {nextCategory && (
                                    <button
                                      type="button"
                                      onClick={() => onMoveItem(item.id, nextCategory)}
                                      title={`Mover para ${CATEGORY_SHORT_NAME[nextCategory]}`}
                                      aria-label={`Mover item para ${CATEGORY_SHORT_NAME[nextCategory]}`}
                                      className="p-1.5 text-[#f4f4f4]/60 hover:text-[#f4f4f4] hover:bg-white/5 transition-colors cursor-pointer"
                                    >
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => startEditing(item)}
                                    title="Editar item"
                                    aria-label="Editar item"
                                    className="p-1.5 text-[#f4f4f4]/60 hover:text-[#f4f4f4] hover:bg-white/5 transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onDeleteItem(item.id)}
                                    title="Remover item"
                                    aria-label="Remover item"
                                    className="p-1.5 text-[#f4f4f4]/60 hover:text-[#f80000] hover:bg-white/5 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                {(col.id === 'suposicoes' || col.id === 'duvidas') && (
                                  <button
                                    type="button"
                                    onClick={() => onCreateQuestionFromItem(item)}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c8ff00] hover:underline cursor-pointer whitespace-nowrap"
                                  >
                                    <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Criar pergunta</span>
                                  </button>
                                )}
                              </div>
                            </>
                          )}
                        </article>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Helpful bottom callout leading to Document Export if ready */}
        {items.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 bg-[#262525] px-5 py-4">
            <p className="text-sm text-[#f4f4f4]/80">
              Seu progresso fica salvo automaticamente neste navegador. Quando terminar a matriz e as perguntas abaixo, gere o documento final.
            </p>
            <button
              type="button"
              onClick={onGoToDocument}
              className="px-4 py-2 text-xs font-display font-bold border border-[#c8ff00] text-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#1e1d1d] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Visualizar documento
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
