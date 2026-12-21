import { useEffect, useState } from 'react';
import { FileDown } from 'lucide-react';
import { BrandWordmark, SelectionBoxTitle } from './components/BrandMark';
import { DocumentExportView } from './components/DocumentExportView';
import { ExamplesView } from './components/ExamplesView';
import { MatrixEditor } from './components/MatrixEditor';
import { ResearchQuestionsSection } from './components/ResearchQuestionsSection';
import { PROBLEM_PREFIX } from './data/csdData';
import type {
  ActiveTab,
  CsdCategory,
  CsdItem,
  CsdWorkspaceData,
  ProjectInfo,
  ResearchQuestion,
} from './types/csd';

const STORAGE_KEY = 'start-em-matriz-csd-v2';

const EMPTY_WORKSPACE: CsdWorkspaceData = {
  project: {
    projectName: '',
    problemStatement: '',
    targetAudience: '',
    students: '',
    classroom: '',
  },
  items: [],
  questions: [],
  updatedAt: new Date().toISOString(),
};

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeLegacyProblemStatement(raw: string | undefined): string {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (value.startsWith(PROBLEM_PREFIX)) return value;
  if (
    value.includes('Muitos estudantes acumulam trabalhos') ||
    value.includes('gerando estresse e queda no rendimento') ||
    value.includes('gerando sobrecarga e queda no rendimento')
  ) {
    return 'Um app para ajudar estudantes a resolver o acúmulo de trabalhos e revisões na véspera das provas.';
  }
  if (value.includes('Estudantes travam em dúvidas pontuais')) {
    return 'Um app para ajudar estudantes a resolver a dificuldade de tirar dúvidas de matérias fora da aula.';
  }
  if (value.includes('Durante o intervalo, a fila da cantina')) {
    return 'Um app para ajudar estudantes a resolver as longas filas na cantina durante o intervalo.';
  }
  return value;
}

function loadInitialWorkspace(): CsdWorkspaceData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_WORKSPACE;
    const parsed = JSON.parse(raw) as Partial<CsdWorkspaceData>;
    return {
      project: {
        projectName: parsed.project?.projectName ?? '',
        problemStatement: normalizeLegacyProblemStatement(parsed.project?.problemStatement),
        targetAudience: parsed.project?.targetAudience ?? '',
        students: parsed.project?.students ?? '',
        classroom: parsed.project?.classroom ?? '',
      },
      items: Array.isArray(parsed.items) ? parsed.items : [],
      questions: Array.isArray(parsed.questions)
        ? parsed.questions.map((q) => ({
            ...q,
            dataFormat:
              q.dataFormat === 'numerica' ||
              q.dataFormat === 'escala_1_5' ||
              q.dataFormat === 'multipla_escolha' ||
              q.dataFormat === 'lista_suspensa'
                ? q.dataFormat
                : 'multipla_escolha',
          }))
        : [],
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return EMPTY_WORKSPACE;
  }
}

const NAV_TABS: { id: ActiveTab; label: string }[] = [
  { id: 'matriz', label: 'Minha Matriz' },
  { id: 'exemplos', label: 'Exemplo' },
  { id: 'documento', label: 'Documento' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('matriz');
  const [workspace, setWorkspace] = useState<CsdWorkspaceData>(() =>
    loadInitialWorkspace()
  );
  const [linkedSourceItem, setLinkedSourceItem] = useState<CsdItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors in private browsing modes
    }
  }, [workspace]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const handleProjectChange = (project: ProjectInfo) => {
    setWorkspace((prev) => ({
      ...prev,
      project,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleAddItem = (category: CsdCategory, text: string, note?: string) => {
    const newItem: CsdItem = {
      id: generateId('csd'),
      category,
      text,
      note,
    };
    setWorkspace((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateItem = (id: string, text: string, note?: string) => {
    setWorkspace((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, text, note } : item
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleDeleteItem = (id: string) => {
    setWorkspace((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleMoveItem = (id: string, targetCategory: CsdCategory) => {
    setWorkspace((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, category: targetCategory } : item
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleAddQuestion = (q: Omit<ResearchQuestion, 'id'>) => {
    const newQuestion: ResearchQuestion = {
      ...q,
      id: generateId('q'),
    };
    setWorkspace((prev) => ({
      ...prev,
      questions: [...prev.questions, newQuestion],
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateQuestion = (id: string, q: Omit<ResearchQuestion, 'id'>) => {
    setWorkspace((prev) => ({
      ...prev,
      questions: prev.questions.map((item) =>
        item.id === id ? { ...q, id } : item
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleDeleteQuestion = (id: string) => {
    setWorkspace((prev) => ({
      ...prev,
      questions: prev.questions.filter((item) => item.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleCreateQuestionFromItem = (item: CsdItem) => {
    setLinkedSourceItem(item);
    setTimeout(() => {
      const target = document.getElementById('roteiro-pesquisa');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleResetAll = () => {
    setWorkspace({
      ...EMPTY_WORKSPACE,
      updatedAt: new Date().toISOString(),
    });
    setLinkedSourceItem(null);
    showToast('Rascunho limpo. Pronto para começar um novo projeto.');
  };

  return (
    <div className="min-h-screen hud-grid-bg text-[#f4f4f4] flex flex-col">
      {/* Top Signature Gradient Accent Line (Brandbook Page 14) */}
      <div className="no-print h-1 w-full brand-gradient-strip" aria-hidden="true" />

      {/* 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 bg-[#1e1d1d]/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('matriz')}
            className="text-left cursor-pointer whitespace-nowrap shrink-0"
          >
            <BrandWordmark />
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#f4f4f4] font-semibold'
                      : 'text-[#f4f4f4]/65 hover:text-[#f4f4f4]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c8ff00]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('documento')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-display font-bold bg-[#c8ff00] text-[#1e1d1d] hover:bg-[#d8ff4d] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Gerar Doc</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip (kept compact within mobile sticky cap) */}
        <nav
          aria-label="Navegação móvel"
          className="md:hidden border-t border-white/10 px-4 flex items-center justify-between gap-2 overflow-x-auto"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 px-1 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#c8ff00] text-[#f4f4f4] font-semibold'
                    : 'border-transparent text-[#f4f4f4]/65'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Hero Intro Band (Visible on main workspace view, hidden on print) */}
      {activeTab === 'matriz' && (
        <section className="no-print border-b border-white/10 bg-[#1e1d1d]/80">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
            <div className="max-w-3xl space-y-4">
              <p className="font-display text-xs text-[#c8ff00]">
                Start by Alura <span aria-hidden="true">·</span> Ciência de Dados: Construindo uma Análise de Dados com Python
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-[#f4f4f4] [text-wrap:balance]">
                Organize hipóteses com a{' '}
                <SelectionBoxTitle accent="#c8ff00">Matriz CSD</SelectionBoxTitle>
              </h1>
              <p className="text-sm sm:text-base text-[#f4f4f4]/75 leading-relaxed max-w-2xl">
                Mapeie o que você (ou seu grupo) sabe, supõe e precisa descobrir sobre um problema dos estudantes. Depois, transforme suas hipóteses em perguntas para os colegas, analise os dados e exporte tudo em um documento pronto.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div className="no-print max-w-[1240px] w-full mx-auto px-4 sm:px-6 pt-5">
          <div
            role="status"
            className="bg-[#262525] border border-[#c8ff00] px-4 py-3 text-xs sm:text-sm text-[#f4f4f4]"
          >
            {toastMessage}
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'matriz' && (
          <div className="space-y-12">
            <MatrixEditor
              project={workspace.project}
              items={workspace.items}
              onProjectChange={handleProjectChange}
              onAddItem={handleAddItem}
              onUpdateItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem}
              onMoveItem={handleMoveItem}
              onCreateQuestionFromItem={handleCreateQuestionFromItem}
              onResetAll={handleResetAll}
              onGoToExamples={() => {
                setActiveTab('exemplos');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onGoToDocument={() => {
                setActiveTab('documento');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <ResearchQuestionsSection
              questions={workspace.questions}
              linkedSourceItem={linkedSourceItem}
              onClearLinkedSource={() => setLinkedSourceItem(null)}
              onAddQuestion={handleAddQuestion}
              onUpdateQuestion={handleUpdateQuestion}
              onDeleteQuestion={handleDeleteQuestion}
            />
          </div>
        )}

        {activeTab === 'exemplos' && <ExamplesView />}

        {activeTab === 'documento' && (
          <DocumentExportView
            data={workspace}
            onBackToEditor={() => {
              setActiveTab('matriz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="no-print border-t border-white/10 mt-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#f4f4f4]/50">
          <p className="font-display">
            Start by Alura · Ciência de Dados: Construindo uma Análise de Dados com Python
          </p>
          <p>
            Artefato de Levantamento de Hipóteses (Matriz CSD) · Salvamento automático local
          </p>
        </div>
      </footer>
    </div>
  );
}
