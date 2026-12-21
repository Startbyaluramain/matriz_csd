import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, Check, X } from 'lucide-react';
import { DATA_FORMAT_LABELS } from '../data/csdData';
import type { CsdItem, DataFormat, ResearchQuestion } from '../types/csd';

interface ResearchQuestionsSectionProps {
  questions: ResearchQuestion[];
  linkedSourceItem: CsdItem | null;
  onClearLinkedSource: () => void;
  onAddQuestion: (q: Omit<ResearchQuestion, 'id'>) => void;
  onUpdateQuestion: (id: string, q: Omit<ResearchQuestion, 'id'>) => void;
  onDeleteQuestion: (id: string) => void;
}

const ORIGIN_LABELS: Record<ResearchQuestion['originCategory'], string> = {
  suposicoes: 'Suposição (validar hipótese)',
  duvidas: 'Dúvida (investigar cenário)',
  geral: 'Perfil / Contexto geral',
};

export function ResearchQuestionsSection({
  questions,
  linkedSourceItem,
  onClearLinkedSource,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
}: ResearchQuestionsSectionProps) {
  const [questionText, setQuestionText] = useState('');
  const [originCategory, setOriginCategory] =
    useState<ResearchQuestion['originCategory']>('suposicoes');
  const [originText, setOriginText] = useState('');
  const [dataFormat, setDataFormat] = useState<DataFormat>('numerica');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Omit<ResearchQuestion, 'id'> | null>(null);

  useEffect(() => {
    if (linkedSourceItem) {
      setOriginCategory(
        linkedSourceItem.category === 'suposicoes' ? 'suposicoes' : 'duvidas'
      );
      setOriginText(linkedSourceItem.text);
      if (linkedSourceItem.category === 'suposicoes') {
        setDataFormat('escala_1_5');
      } else {
        setDataFormat('numerica');
      }
    }
  }, [linkedSourceItem]);

  const handleAdd = () => {
    const cleanQ = questionText.trim();
    if (!cleanQ) return;
    onAddQuestion({
      question: cleanQ,
      originCategory,
      originText: originText.trim() || undefined,
      dataFormat,
      analysisGoal: '',
    });
    setQuestionText('');
    setOriginText('');
    onClearLinkedSource();
  };

  const startEdit = (q: ResearchQuestion) => {
    setEditingId(q.id);
    setEditDraft({
      question: q.question,
      originCategory: q.originCategory,
      originText: q.originText,
      dataFormat: q.dataFormat,
      analysisGoal: q.analysisGoal,
    });
  };

  const saveEdit = () => {
    if (!editingId || !editDraft || !editDraft.question.trim()) return;
    onUpdateQuestion(editingId, {
      ...editDraft,
      question: editDraft.question.trim(),
      originText: editDraft.originText?.trim() || undefined,
      analysisGoal: editDraft.analysisGoal.trim(),
    });
    setEditingId(null);
    setEditDraft(null);
  };

  return (
    <section
      id="roteiro-pesquisa"
      aria-labelledby="section-perguntas-title"
      className="space-y-6 pt-4"
    >
      <div className="border-b border-white/10 pb-4 space-y-1">
        <h2
          id="section-perguntas-title"
          className="font-display text-xl sm:text-2xl font-semibold text-[#f4f4f4]"
        >
          03. Roteiro de Perguntas para os Colegas
        </h2>
        <p className="text-sm text-[#f4f4f4]/70 max-w-3xl">
          Transforme suas <strong className="text-[#ffcd40] font-semibold">Suposições</strong> e{' '}
          <strong className="text-[#f80000] font-semibold">Dúvidas</strong> em perguntas objetivas prontas para montar no Google Forms (Resposta curta numérica, Escala linear, Múltipla escolha ou Lista suspensa), sem perguntas abertas de texto livre.
        </p>
      </div>

      {/* Composer Box */}
      <div className="bg-[#262525] border border-white/12 p-6 space-y-5">
        {linkedSourceItem && (
          <div className="bg-[#1e1d1d] border border-[#c8ff00]/50 px-4 py-3 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-xs font-semibold text-[#c8ff00]">
                Criando pergunta a partir de {linkedSourceItem.category === 'suposicoes' ? 'Suposição' : 'Dúvida'} selecionada
              </p>
              <p className="text-sm text-[#f4f4f4]/90">{linkedSourceItem.text}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClearLinkedSource();
                setOriginText('');
              }}
              aria-label="Desvincular item"
              className="p-1 text-[#f4f4f4]/60 hover:text-[#f4f4f4] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="new-question" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Pergunta para os colegas
            </label>
            <p className="text-xs text-[#f4f4f4]/65">
              Dica: crie perguntas que devolvam números (minutos, horas, dias, nota de 1 a 5) ou opções fixas no Google Forms para facilitar a organização dos resultados depois.
            </p>
            <textarea
              id="new-question"
              rows={2}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Ex: Quantos minutos por dia você gasta procurando avisos de tarefas escolares? (Digite apenas o número)"
              className="w-full bg-[#1e1d1d] border border-white/15 px-3.5 py-2.5 text-sm text-[#f4f4f4] placeholder:text-[#f4f4f4]/35 focus:border-[#c8ff00] transition-colors resize-y"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="origin-category" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Origem na Matriz CSD
            </label>
            <p className="text-xs text-[#f4f4f4]/65">
              Essa pergunta busca testar uma Suposição ou esclarecer uma Dúvida?
            </p>
            <select
              id="origin-category"
              value={originCategory}
              onChange={(e) =>
                setOriginCategory(e.target.value as ResearchQuestion['originCategory'])
              }
              className="w-full bg-[#1e1d1d] border border-white/15 px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#c8ff00] transition-colors"
            >
              <option value="suposicoes">{ORIGIN_LABELS.suposicoes}</option>
              <option value="duvidas">{ORIGIN_LABELS.duvidas}</option>
              <option value="geral">{ORIGIN_LABELS.geral}</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="data-format" className="block font-display text-sm font-semibold text-[#f4f4f4]">
              Tipo de pergunta no Google Forms
            </label>
            <p className="text-xs text-[#f4f4f4]/65">
              {DATA_FORMAT_LABELS[dataFormat].analysisHint}
            </p>
            <select
              id="data-format"
              value={dataFormat}
              onChange={(e) => setDataFormat(e.target.value as DataFormat)}
              className="w-full bg-[#1e1d1d] border border-white/15 px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#c8ff00] transition-colors"
            >
              {Object.entries(DATA_FORMAT_LABELS).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!questionText.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-display font-bold bg-[#c8ff00] text-[#1e1d1d] hover:bg-[#d8ff4d] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Adicionar pergunta ao roteiro</span>
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {questions.length === 0 ? (
          <div className="border border-dashed border-white/15 bg-[#222121] px-6 py-8 text-center space-y-2">
            <p className="font-display text-sm text-[#f4f4f4]/75">
              Nenhuma pergunta no roteiro ainda.
            </p>
            <p className="text-xs text-[#f4f4f4]/50 max-w-lg mx-auto leading-relaxed">
              Você pode clicar em &ldquo;Criar pergunta&rdquo; em qualquer card de Suposição ou Dúvida da matriz acima, ou escrever sua pergunta diretamente no formulário.
            </p>
          </div>
        ) : (
          questions.map((q, index) => {
            const isEditing = editingId === q.id && editDraft !== null;
            const originAccent =
              q.originCategory === 'suposicoes'
                ? '#ffcd40'
                : q.originCategory === 'duvidas'
                ? '#f80000'
                : '#31b1ff';

            return (
              <article
                key={q.id}
                className="bg-[#262525] border border-white/10 p-5 space-y-3"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <textarea
                      rows={2}
                      value={editDraft.question}
                      onChange={(e) =>
                        setEditDraft({ ...editDraft, question: e.target.value })
                      }
                      className="w-full bg-[#1e1d1d] border border-[#c8ff00]/60 px-3 py-2 text-sm text-[#f4f4f4]"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <select
                        value={editDraft.originCategory}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            originCategory: e.target.value as ResearchQuestion['originCategory'],
                          })
                        }
                        className="bg-[#1e1d1d] border border-white/15 px-3 py-2 text-xs text-[#f4f4f4]"
                      >
                        <option value="suposicoes">{ORIGIN_LABELS.suposicoes}</option>
                        <option value="duvidas">{ORIGIN_LABELS.duvidas}</option>
                        <option value="geral">{ORIGIN_LABELS.geral}</option>
                      </select>
                      <select
                        value={editDraft.dataFormat}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            dataFormat: e.target.value as DataFormat,
                          })
                        }
                        className="bg-[#1e1d1d] border border-white/15 px-3 py-2 text-xs text-[#f4f4f4]"
                      >
                        {Object.entries(DATA_FORMAT_LABELS).map(([key, info]) => (
                          <option key={key} value={key}>
                            {info.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditDraft(null);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-white/15 text-[#f4f4f4]/75 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Cancelar</span>
                      </button>
                      <button
                        type="button"
                        onClick={saveEdit}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#c8ff00] text-[#1e1d1d] cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Salvar</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#f4f4f4]/65">
                        <span className="font-display font-bold tabular-nums text-[#c8ff00]">
                          P{String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span style={{ color: originAccent }} className="font-medium">
                          {ORIGIN_LABELS[q.originCategory]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Formato: {DATA_FORMAT_LABELS[q.dataFormat].label}</span>
                      </div>

                      <p className="text-sm sm:text-base font-medium text-[#f4f4f4] leading-relaxed">
                        {q.question}
                      </p>

                      {q.originText && (
                        <p className="text-xs text-[#f4f4f4]/60 leading-relaxed">
                          Baseada no item: &ldquo;{q.originText}&rdquo;
                        </p>
                      )}

                      {q.analysisGoal && (
                        <p className="text-xs text-[#f4f4f4]/75 leading-relaxed">
                          <span className="font-semibold text-[#f4f4f4]">Objetivo na análise:</span>{' '}
                          {q.analysisGoal}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(q)}
                        aria-label="Editar pergunta"
                        title="Editar pergunta"
                        className="p-2 text-[#f4f4f4]/60 hover:text-[#f4f4f4] hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteQuestion(q.id)}
                        aria-label="Remover pergunta"
                        title="Remover pergunta"
                        className="p-2 text-[#f4f4f4]/60 hover:text-[#f80000] hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
