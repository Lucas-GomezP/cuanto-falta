import { z, defineCollection } from 'astro:content';

const fechasCollection = defineCollection({
  type: 'content',
  schema: z.object({
    titulo: z.string(),
    anio: z.number(),
    mes: z.number(),
    dia: z.number(),
    hora: z.number(),
    minuto: z.number(),
    segundo: z.number(),
    descripcion: z.string().optional(),
  }),
});

export const collections = {
  'fechas': fechasCollection,
};