export type CsdCategory = 'certezas' | 'suposicoes' | 'duvidas';

export type DataFormat =
  | 'numerica'
  | 'escala_1_5'
  | 'multipla_escolha'
  | 'lista_suspensa';

export interface ProjectInfo {
  projectName: string;
  problemStatement: string;
  targetAudience: string;
  students: string;
  classroom: string;
}

export interface CsdItem {
  id: string;
  category: CsdCategory;
  text: string;
  note?: string;
}

export interface ResearchQuestion {
  id: string;
  question: string;
  originCategory: 'suposicoes' | 'duvidas' | 'geral';
  originText?: string;
  dataFormat: DataFormat;
  analysisGoal: string;
}

export interface CsdWorkspaceData {
  project: ProjectInfo;
  items: CsdItem[];
  questions: ResearchQuestion[];
  updatedAt: string;
}

export interface CsdExample extends Omit<CsdWorkspaceData, 'updatedAt'> {
  id: string;
  shortLabel: string;
  themeArea: string;
  summary: string;
  pedagogicalTip: string;
  analysisPreview: string[];
}

export type ActiveTab = 'matriz' | 'exemplos' | 'documento';
