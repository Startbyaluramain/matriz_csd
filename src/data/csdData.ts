import type { CsdCategory, CsdExample, DataFormat } from '../types/csd';

export interface ColumnLegend {
  id: CsdCategory;
  letter: 'C' | 'S' | 'D';
  title: string;
  subtitle: string;
  whatToPut: string;
  guidingQuestion: string;
  nextStepLink: string;
  quickStarters: string[];
  placeholder: string;
  notePlaceholder: string;
  /* Brandbook colors (Page 3, 5 & 6) */
  headerBg: string;
  headerText: string;
  accentHex: string;
  docHex: string;
}

export const CSD_COLUMNS: ColumnLegend[] = [
  {
    id: 'certezas',
    letter: 'C',
    title: 'Certezas',
    subtitle: 'Fatos já conhecidos e comprovados',
    whatToPut:
      'Informações reais sobre o problema, a rotina da escola ou os estudantes das quais você (ou seu grupo) já tem certeza absoluta — sem palpites.',
    guidingQuestion: 'É possível comprovar isso agora, sem precisar coletar dados com os colegas?',
    nextStepLink:
      'Serve como contexto fixo do projeto. Você não precisa criar perguntas repetindo o que já é fato comprovado.',
    quickStarters: [
      'Na escola, o intervalo dura...',
      'A maioria dos colegas leva celular para...',
      'As entregas de trabalho se concentram em...',
    ],
    placeholder: 'Ex: O intervalo da escola dura 20 minutos e todas as turmas saem no mesmo horário.',
    notePlaceholder: 'Opcional: Como comprovar que isso é um fato?',
    headerBg: '#31b1ff',
    headerText: '#1e1d1d',
    accentHex: '#31b1ff',
    docHex: '#2076aa',
  },
  {
    id: 'suposicoes',
    letter: 'S',
    title: 'Suposições',
    subtitle: 'Hipóteses que precisam ser testadas',
    whatToPut:
      'Palpites e hipóteses sobre causas do problema, relações entre hábitos ou recursos que os colegas usariam no app. Tudo aqui precisa ser testado com dados!',
    guidingQuestion: 'Parece verdade ou que duas variáveis estão ligadas, mas ainda precisa ser medido com a turma?',
    nextStepLink:
      'Transforme em perguntas objetivas no Google Forms para confirmar ou refutar a hipótese com dados reais.',
    quickStarters: [
      'Quanto mais tempo o colega passa em..., mais...',
      'Um app ajudaria mais se tivesse...',
      'A maior concentração de problemas ocorre em...',
    ],
    placeholder: 'Ex: Supõe-se que estudantes sentem menos vergonha de tirar dúvidas com colegas pelo app.',
    notePlaceholder: 'Opcional: O que mudaria no app se os dados mostrarem o contrário?',
    headerBg: '#ffcd40',
    headerText: '#1e1d1d',
    accentHex: '#ffcd40',
    docHex: '#9c6500',
  },
  {
    id: 'duvidas',
    letter: 'D',
    title: 'Dúvidas',
    subtitle: 'O que ainda é preciso medir e descobrir',
    whatToPut:
      'Lacunas sobre quantidades, frequências, horários, ferramentas ou escolhas reais dos colegas que você (ou seu grupo) ainda não conhece.',
    guidingQuestion: 'Qual número, frequência ou categoria falta coletar no formulário para entender a turma?',
    nextStepLink:
      'Vira perguntas fechadas no Google Forms (Resposta curta numérica, Escala linear, Múltipla escolha ou Lista suspensa).',
    quickStarters: [
      'Quantos minutos/horas/dias, em média, os colegas...',
      'Qual ferramenta ou opção é a mais escolhida entre...',
      'Quantas vezes por semana esse problema acontece?',
    ],
    placeholder: 'Ex: Quantos minutos por semana cada colega estaria disposto a ajudar outro estudante?',
    notePlaceholder: 'Opcional: Por que descobrir esse dado é importante para o app?',
    headerBg: '#f80000',
    headerText: '#f4f4f4',
    accentHex: '#f80000',
    docHex: '#e20000',
  },
];

export const DATA_FORMAT_LABELS: Record<
  DataFormat,
  { label: string; short: string; analysisHint: string }
> = {
  numerica: {
    label: 'Resposta curta (validação: Número)',
    short: 'Resposta curta (Número)',
    analysisHint:
      'No Google Forms, escolha “Resposta curta” e ative “Validação da resposta → Número” para coletar apenas valores numéricos (ex: minutos, horas, dias).',
  },
  escala_1_5: {
    label: 'Escala linear (1 a 5)',
    short: 'Escala linear (1–5)',
    analysisHint:
      'No Google Forms, use “Escala linear” de 1 a 5 definindo os rótulos dos extremos (ex: 1 = Muito baixo, 5 = Muito alto).',
  },
  multipla_escolha: {
    label: 'Múltipla escolha',
    short: 'Múltipla escolha',
    analysisHint:
      'No Google Forms, use “Múltipla escolha” quando o colega deve selecionar apenas uma opção entre alternativas fixas.',
  },
  lista_suspensa: {
    label: 'Lista suspensa',
    short: 'Lista suspensa',
    analysisHint:
      'No Google Forms, use “Lista suspensa” para listas maiores de opções únicas (ex: todas as matérias escolares) sem poluir o formulário.',
  },
};

export const PROBLEM_PREFIX = 'Um app para ajudar estudantes a resolver ';

export function formatProblemSentence(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const body = trimmed.replace(/\.+$/, '');
  const full = body.startsWith(PROBLEM_PREFIX)
    ? body
    : `${PROBLEM_PREFIX}${body}`;
  return `${full}.`;
}

export const FIELD_LEGENDS = {
  projectName:
    'Dê um nome provisório para a ideia de aplicativo ou solução que você (ou seu grupo) está investigando.',
  problemStatement:
    'Complete a frase seguindo exatamente o modelo “Um app para ajudar estudantes a resolver [problema do dia a dia].”',
  targetAudience:
    'Defina exatamente quem vai responder ao formulário (ex: estudantes do 2º ano, colegas do período matutino).',
  students:
    'Escreva seu nome completo (trabalho individual) ou os nomes dos integrantes (trabalho em grupo).',
  classroom: 'Informe a turma ou série.',
};

export const CSD_EXAMPLES: CsdExample[] = [
  {
    id: 'rede-monitoria',
    shortLabel: 'Monitoria entre Colegas',
    themeArea: 'Aprendizagem Colaborativa',
    summary:
      'Exploração estatística para um app que conecte estudantes que dominam uma matéria com colegas que precisam de ajuda rápida fora do horário de aula.',
    pedagogicalTip:
      'Observe como a pergunta de minutos por semana (P02) ajuda a detectar outliers: se 2 alunos muito engajados responderem 180 minutos e o resto responder 15, a mediana representa a turma muito melhor que a média!',
    project: {
      projectName: 'ConectaEM — Monitoria entre Colegas',
      problemStatement:
        'Um app para ajudar estudantes a resolver a dificuldade de tirar dúvidas de matérias fora da aula.',
      targetAudience: 'Estudantes do Ensino Médio que estudam para provas escolares e vestibulares',
      students: 'Equipe Exemplo — Rede Colaborativa',
      classroom: '3º Ano EM — Start by Alura',
    },
    items: [
      {
        id: 'ex3-c1',
        category: 'certezas',
        text: 'Muitos estudantes já trocam fotos de caderno e resumos informalmente nos grupos de turma antes das provas.',
        note: 'Prática observada em todas as semanas de prova.',
      },
      {
        id: 'ex3-c2',
        category: 'certezas',
        text: 'Existem colegas com facilidade em Exatas que têm dificuldade em Humanas, e vice-versa.',
      },
      {
        id: 'ex3-c3',
        category: 'certezas',
        text: 'Os professores nem sempre estão disponíveis no contraturno para responder dúvidas rápidas.',
      },
      {
        id: 'ex3-s1',
        category: 'suposicoes',
        text: 'Matemática e Física concentram a maior frequência (moda) de pedidos de ajuda extra na escola.',
      },
      {
        id: 'ex3-s2',
        category: 'suposicoes',
        text: 'Estudantes que travam mais vezes por mês em exercícios tendem a demonstrar maior interesse em usar o app de monitoria.',
        note: 'Hipótese de correlação entre frequência de dúvidas e interesse no app.',
      },
      {
        id: 'ex3-s3',
        category: 'suposicoes',
        text: 'A maioria dos colegas conseguiria doar entre 15 e 30 minutos por semana para ajudar em uma matéria que domina.',
      },
      {
        id: 'ex3-d1',
        category: 'duvidas',
        text: 'Qual disciplina aparece com maior frequência como a mais difícil para estudar sozinho?',
      },
      {
        id: 'ex3-d2',
        category: 'duvidas',
        text: 'Quantos minutos por semana cada colega estaria disposto a ajudar outro estudante em uma matéria que domina?',
      },
      {
        id: 'ex3-d3',
        category: 'duvidas',
        text: 'Quantas vezes por mês o estudante trava em um exercício em casa sem ter para quem perguntar?',
      },
      {
        id: 'ex3-d4',
        category: 'duvidas',
        text: 'Qual incentivo tem maior frequência de escolha para atuar como monitor (troca de matéria, horas complementares, revisão própria ou ranking)?',
      },
    ],
    questions: [
      {
        id: 'ex3-q1',
        question:
          'Em qual matéria você mais sente necessidade de ajuda extra fora da aula? (Matemática / Física / Química / Redação / Biologia / Inglês / Outra)',
        originCategory: 'suposicoes',
        originText: 'Matemática e Física concentram a maior frequência de pedidos de ajuda.',
        dataFormat: 'lista_suspensa',
        analysisGoal:
          'Gerar tabela de frequência (%) e identificar a moda para escolher as matérias prioritárias da primeira versão do app.',
      },
      {
        id: 'ex3-q2',
        question:
          'Quantos minutos por semana você estaria disposto(a) a dedicar para ajudar um colega em uma matéria que domina? (Digite um número, ex: 0, 15, 30, 60)',
        originCategory: 'suposicoes',
        originText: 'A maioria conseguiria doar entre 15 e 30 minutos por semana.',
        dataFormat: 'numerica',
        analysisGoal:
          'Criar histograma no Colab para ver a concentração, detectar outliers (ex: 180 min) e usar a mediana para estimar a oferta real de monitores.',
      },
      {
        id: 'ex3-q3',
        question:
          'Quantas vezes por mês você trava em um exercício em casa e fica sem conseguir tirar a dúvida com ninguém? (Digite um número inteiro)',
        originCategory: 'duvidas',
        originText: 'Quantas vezes por mês o estudante trava sem ter para quem perguntar?',
        dataFormat: 'numerica',
        analysisGoal:
          'Calcular média, mediana e dispersão no histograma e cruzar esse valor com a intenção de uso do app (P04).',
      },
      {
        id: 'ex3-q4',
        question:
          'De 1 a 5, qual a chance de você usar um app da escola para tirar dúvidas com colegas de outras turmas? (1 = muito baixa, 5 = muito alta)',
        originCategory: 'suposicoes',
        originText: 'Quem trava mais vezes por mês tende a ter maior interesse no app.',
        dataFormat: 'escala_1_5',
        analysisGoal:
          'Verificar a moda das notas e testar no Colab se há correlação entre travar em exercícios (P03) e interesse no app (P04), separando correlação de causalidade.',
      },
      {
        id: 'ex3-q5',
        question:
          'Qual incentivo mais motivaria você a ajudar colegas no app? (Trocar ajuda em outra matéria / Horas complementares / Revisar o conteúdo / Ranking de pontos)',
        originCategory: 'duvidas',
        originText: 'Qual incentivo tem maior frequência de escolha para atuar como monitor?',
        dataFormat: 'multipla_escolha',
        analysisGoal:
          'Calcular frequência relativa (%) e moda para escolher a principal mecânica de engajamento do aplicativo.',
      },
    ],
    analysisPreview: [
      'Gerar no Colab o histograma dos minutos ofertados por semana (P02) para localizar outliers e justificar o uso da mediana em vez da média.',
      'Calcular frequência (%) e moda das matérias com mais dificuldade (P01) e do incentivo mais votado (P05).',
      'Explorar a correlação entre frequência de dúvidas sem resposta (P03) e chance de usar o app (P04), avaliando outros fatores como timidez ou acesso à internet (correlação ≠ causalidade).',
    ],
  },
];
