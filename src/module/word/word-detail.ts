import { Prisma } from '../../../generated/prisma/client';

/** So'z sahifasi uchun to'liq daraxt: GET /words/:id va lug'at eksporti bir xil shaklda qaytaradi */
export const WORD_DETAIL_INCLUDE = {
  partOfSpeech: { select: { id: true, title: true } },
  meanings: {
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    include: {
      examples: { orderBy: { id: 'asc' } },
      properties: {
        select: {
          property: {
            select: {
              id: true,
              value: true,
              category: { select: { id: true, title: true } },
            },
          },
        },
      },
    },
  },
  pronunciations: {
    include: { category: { select: { id: true, title: true } } },
  },
} satisfies Prisma.WordInclude;
