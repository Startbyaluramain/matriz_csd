import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { DATA_FORMAT_LABELS, formatProblemSentence } from '../data/csdData';
import type { CsdWorkspaceData } from '../types/csd';

const ORIGIN_MAP = {
  suposicoes: 'Suposição',
  duvidas: 'Dúvida',
  geral: 'Geral',
};

function sanitizeFileName(name: string): string {
  const cleaned = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'matriz-csd-projeto';
}

function formatDatePtBr(): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());
}

export async function downloadCsdDocx(data: CsdWorkspaceData): Promise<void> {
  const certezas = data.items.filter((i) => i.category === 'certezas');
  const suposicoes = data.items.filter((i) => i.category === 'suposicoes');
  const duvidas = data.items.filter((i) => i.category === 'duvidas');

  const today = formatDatePtBr();
  const projectName = data.project.projectName.trim() || 'Projeto sem título';

  const subtleBorder = {
    style: BorderStyle.SINGLE,
    size: 4,
    color: 'D4D4D4',
  };

  const cellBorders = {
    top: subtleBorder,
    bottom: subtleBorder,
    left: subtleBorder,
    right: subtleBorder,
  };

  const cellMargins = {
    top: 120,
    bottom: 120,
    left: 150,
    right: 150,
  };

  const makeMetaRow = (label: string, value: string) =>
    new TableRow({
      children: [
        new TableCell({
          width: { size: 28, type: WidthType.PERCENTAGE },
          shading: { type: ShadingType.CLEAR, fill: 'F4F4F4' },
          borders: cellBorders,
          margins: cellMargins,
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: label,
                  bold: true,
                  font: 'Calibri',
                  size: 20,
                  color: '1E1D1D',
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 72, type: WidthType.PERCENTAGE },
          borders: cellBorders,
          margins: cellMargins,
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: value.trim() || 'Não preenchido',
                  font: 'Calibri',
                  size: 20,
                  color: value.trim() ? '1E1D1D' : '737373',
                }),
              ],
            }),
          ],
        }),
      ],
    });

  const buildColumnCellParagraphs = (
    letter: 'C' | 'S' | 'D',
    items: typeof certezas,
    accentColor: string,
    emptyText: string
  ): Paragraph[] => {
    if (items.length === 0) {
      return [
        new Paragraph({
          children: [
            new TextRun({
              text: emptyText,
              italics: true,
              font: 'Calibri',
              size: 19,
              color: '737373',
            }),
          ],
        }),
      ];
    }

    const paragraphs: Paragraph[] = [];
    items.forEach((item, index) => {
      paragraphs.push(
        new Paragraph({
          spacing: { before: index === 0 ? 40 : 120, after: item.note ? 30 : 80 },
          children: [
            new TextRun({
              text: `${letter}${String(index + 1).padStart(2, '0')}  `,
              bold: true,
              font: 'Consolas',
              size: 18,
              color: accentColor,
            }),
            new TextRun({
              text: item.text,
              font: 'Calibri',
              size: 20,
              color: '1E1D1D',
            }),
          ],
        })
      );

      if (item.note) {
        paragraphs.push(
          new Paragraph({
            spacing: { after: 80 },
            indent: { left: 260 },
            children: [
              new TextRun({
                text: `Obs.: ${item.note}`,
                italics: true,
                font: 'Calibri',
                size: 18,
                color: '525252',
              }),
            ],
          })
        );
      }
    });

    return paragraphs;
  };

  const csdTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          new TableCell({
            width: { size: 33.33, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, fill: '2076AA' },
            borders: cellBorders,
            margins: cellMargins,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `C — CERTEZAS (${certezas.length})`,
                    bold: true,
                    font: 'Consolas',
                    size: 21,
                    color: 'F4F4F4',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: 'Fatos já conhecidos e comprovados',
                    font: 'Calibri',
                    size: 17,
                    color: 'E6F4FF',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 33.33, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, fill: 'FFCD40' },
            borders: cellBorders,
            margins: cellMargins,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `S — SUPOSIÇÕES (${suposicoes.length})`,
                    bold: true,
                    font: 'Consolas',
                    size: 21,
                    color: '1E1D1D',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: 'Hipóteses que precisam ser testadas',
                    font: 'Calibri',
                    size: 17,
                    color: '3D351A',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 33.34, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, fill: 'E20000' },
            borders: cellBorders,
            margins: cellMargins,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `D — DÚVIDAS (${duvidas.length})`,
                    bold: true,
                    font: 'Consolas',
                    size: 21,
                    color: 'F4F4F4',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: 'O que ainda é preciso investigar',
                    font: 'Calibri',
                    size: 17,
                    color: 'FFE6E6',
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 33.33, type: WidthType.PERCENTAGE },
            borders: cellBorders,
            margins: cellMargins,
            children: buildColumnCellParagraphs(
              'C',
              certezas,
              '2076AA',
              'Nenhuma certeza registrada.'
            ),
          }),
          new TableCell({
            width: { size: 33.33, type: WidthType.PERCENTAGE },
            borders: cellBorders,
            margins: cellMargins,
            children: buildColumnCellParagraphs(
              'S',
              suposicoes,
              '9C6500',
              'Nenhuma suposição registrada.'
            ),
          }),
          new TableCell({
            width: { size: 33.34, type: WidthType.PERCENTAGE },
            borders: cellBorders,
            margins: cellMargins,
            children: buildColumnCellParagraphs(
              'D',
              duvidas,
              'E20000',
              'Nenhuma dúvida registrada.'
            ),
          }),
        ],
      }),
    ],
  });

  const questionsChildren: (Paragraph | Table)[] = [
    new Paragraph({
      spacing: { before: 360, after: 120 },
      children: [
        new TextRun({
          text: '03. ROTEIRO DE PERGUNTAS PARA OS COLEGAS (BASE PARA ANÁLISE DE DADOS)',
          bold: true,
          font: 'Consolas',
          size: 22,
          color: '1E1D1D',
        }),
      ],
    }),
  ];

  if (data.questions.length === 0) {
    questionsChildren.push(
      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: 'Nenhuma pergunta de pesquisa adicionada neste documento.',
            italics: true,
            font: 'Calibri',
            size: 20,
            color: '737373',
          }),
        ],
      })
    );
  } else {
    const hasAnalysisGoals = data.questions.some((q) => Boolean(q.analysisGoal?.trim()));
    const questionRows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        children: [
          new TableCell({
            width: { size: 8, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, fill: '1E1D1D' },
            borders: cellBorders,
            margins: cellMargins,
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: '#', bold: true, font: 'Consolas', size: 18, color: 'F4F4F4' }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: hasAnalysisGoals ? 42 : 62, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, fill: '1E1D1D' },
            borders: cellBorders,
            margins: cellMargins,
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: 'Pergunta para os colegas', bold: true, font: 'Consolas', size: 18, color: 'F4F4F4' }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: hasAnalysisGoals ? 22 : 30, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, fill: '1E1D1D' },
            borders: cellBorders,
            margins: cellMargins,
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: 'Origem / Formato', bold: true, font: 'Consolas', size: 18, color: 'F4F4F4' }),
                ],
              }),
            ],
          }),
          ...(hasAnalysisGoals
            ? [
                new TableCell({
                  width: { size: 28, type: WidthType.PERCENTAGE },
                  shading: { type: ShadingType.CLEAR, fill: '1E1D1D' },
                  borders: cellBorders,
                  margins: cellMargins,
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: 'Objetivo na análise de dados',
                          bold: true,
                          font: 'Consolas',
                          size: 18,
                          color: 'F4F4F4',
                        }),
                      ],
                    }),
                  ],
                }),
              ]
            : []),
        ],
      }),
      ...data.questions.map(
        (q, idx) =>
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                margins: cellMargins,
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `P${String(idx + 1).padStart(2, '0')}`,
                        bold: true,
                        font: 'Consolas',
                        size: 18,
                        color: '1E1D1D',
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                borders: cellBorders,
                margins: cellMargins,
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: q.question,
                        bold: true,
                        font: 'Calibri',
                        size: 20,
                        color: '1E1D1D',
                      }),
                    ],
                  }),
                  ...(q.originText
                    ? [
                        new Paragraph({
                          spacing: { before: 50 },
                          children: [
                            new TextRun({
                              text: `Ref.: "${q.originText}"`,
                              italics: true,
                              font: 'Calibri',
                              size: 17,
                              color: '525252',
                            }),
                          ],
                        }),
                      ]
                    : []),
                ],
              }),
              new TableCell({
                borders: cellBorders,
                margins: cellMargins,
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: ORIGIN_MAP[q.originCategory],
                        bold: true,
                        font: 'Calibri',
                        size: 19,
                        color: '1E1D1D',
                      }),
                    ],
                  }),
                  new Paragraph({
                    spacing: { before: 40 },
                    children: [
                      new TextRun({
                        text: DATA_FORMAT_LABELS[q.dataFormat].label,
                        font: 'Calibri',
                        size: 18,
                        color: '525252',
                      }),
                    ],
                  }),
                ],
              }),
              ...(hasAnalysisGoals
                ? [
                    new TableCell({
                      borders: cellBorders,
                      margins: cellMargins,
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({
                              text: q.analysisGoal || '—',
                              font: 'Calibri',
                              size: 19,
                              color: q.analysisGoal ? '1E1D1D' : '737373',
                            }),
                          ],
                        }),
                      ],
                    }),
                  ]
                : []),
            ],
          })
      ),
    ];

    questionsChildren.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: questionRows,
      })
    );
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 900,
              right: 900,
              bottom: 900,
              left: 900,
            },
          },
        },
        children: [
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: 'START BY ALURA  |  CIÊNCIA DE DADOS: CONSTRUINDO UMA ANÁLISE DE DADOS COM PYTHON',
                bold: true,
                font: 'Consolas',
                size: 18,
                color: '9A4CBF',
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: `MATRIZ CSD — ${projectName.toUpperCase()}`,
                bold: true,
                font: 'Consolas',
                size: 32,
                color: '1E1D1D',
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 240 },
            children: [
              new TextRun({
                text: `Levantamento de hipóteses e roteiro de pesquisa com estudantes · Gerado em ${today}`,
                font: 'Calibri',
                size: 20,
                color: '525252',
              }),
            ],
          }),
          new Paragraph({
            spacing: { before: 80, after: 120 },
            children: [
              new TextRun({
                text: '01. IDENTIFICAÇÃO DO PROJETO',
                bold: true,
                font: 'Consolas',
                size: 22,
                color: '1E1D1D',
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              makeMetaRow('Nome do App / Projeto', data.project.projectName),
              makeMetaRow('Estudante(s) / Integrantes', data.project.students),
              makeMetaRow('Problema Investigado', formatProblemSentence(data.project.problemStatement)),
              makeMetaRow('Público-alvo (Colegas)', data.project.targetAudience),
            ],
          }),
          new Paragraph({
            spacing: { before: 340, after: 120 },
            children: [
              new TextRun({
                text: '02. MATRIZ CSD (CERTEZAS, SUPOSIÇÕES E DÚVIDAS)',
                bold: true,
                font: 'Consolas',
                size: 22,
                color: '1E1D1D',
              }),
            ],
          }),
          csdTable,
          ...questionsChildren,
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { before: 360 },
            children: [
              new TextRun({
                text: 'Start by Alura | Ciência de Dados: Construindo uma Análise de Dados com Python',
                italics: true,
                font: 'Calibri',
                size: 16,
                color: '737373',
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${sanitizeFileName(projectName)}-matriz-csd.docx`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function formatPlainTextDoc(data: CsdWorkspaceData): string {
  const certezas = data.items.filter((i) => i.category === 'certezas');
  const suposicoes = data.items.filter((i) => i.category === 'suposicoes');
  const duvidas = data.items.filter((i) => i.category === 'duvidas');

  const lines: string[] = [
    `MATRIZ CSD — ${data.project.projectName || 'Projeto sem título'}`,
    `Start by Alura | Ciência de Dados: Construindo uma Análise de Dados com Python (${formatDatePtBr()})`,
    '',
    '01. IDENTIFICAÇÃO DO PROJETO',
    `Estudante(s): ${data.project.students || 'Não preenchido'}`,
    `Problema investigado: ${formatProblemSentence(data.project.problemStatement) || 'Não preenchido'}`,
    `Público-alvo: ${data.project.targetAudience || 'Não preenchido'}`,
    '',
    '02. MATRIZ CSD',
    '',
    `[C] CERTEZAS (${certezas.length})`,
    ...(certezas.length
      ? certezas.map((item, i) => `C${String(i + 1).padStart(2, '0')}. ${item.text}${item.note ? ` (Obs: ${item.note})` : ''}`)
      : ['- Nenhum item registrado']),
    '',
    `[S] SUPOSIÇÕES (${suposicoes.length})`,
    ...(suposicoes.length
      ? suposicoes.map((item, i) => `S${String(i + 1).padStart(2, '0')}. ${item.text}${item.note ? ` (Obs: ${item.note})` : ''}`)
      : ['- Nenhum item registrado']),
    '',
    `[D] DÚVIDAS (${duvidas.length})`,
    ...(duvidas.length
      ? duvidas.map((item, i) => `D${String(i + 1).padStart(2, '0')}. ${item.text}${item.note ? ` (Obs: ${item.note})` : ''}`)
      : ['- Nenhum item registrado']),
    '',
    `03. ROTEIRO DE PERGUNTAS PARA OS COLEGAS (${data.questions.length})`,
    ...(data.questions.length
      ? data.questions.map(
          (q, i) =>
            `P${String(i + 1).padStart(2, '0')}. ${q.question}\n   Origem: ${ORIGIN_MAP[q.originCategory]} | Formato: ${DATA_FORMAT_LABELS[q.dataFormat].label}${
              q.analysisGoal ? `\n   Objetivo na análise: ${q.analysisGoal}` : ''
            }`
        )
      : ['- Nenhuma pergunta registrada']),
  ];

  return lines.join('\n');
}
