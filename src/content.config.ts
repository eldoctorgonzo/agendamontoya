import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const capitulos = defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/capitulos' }),
    schema: ({ image }) => z.object({
        orden: z.number().int().positive(),
        titulo: z.string(),
        tituloCorto: z.string().optional(),
        subtitulo: z.string().optional(),
        autor: z.string().optional(),
        estado: z.enum(['listo', 'borrador']).default('borrador'),
        imagenPortada: image().optional(),
        imagenPortadaAlt: z.string().optional(),
    }),
});

export const collections = { capitulos };