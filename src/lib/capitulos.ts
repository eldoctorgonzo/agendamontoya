import { getCollection, type CollectionEntry } from 'astro:content';

export interface CapituloItem {
	entry: CollectionEntry<'capitulos'>;
	slug: string;
	href: string;
	ordenFormateado: string;
	tituloMenu: string;
}

export interface NavegacionCapitulo {
	anterior: CapituloItem | null;
	siguiente: CapituloItem | null;
}

/**
 * Quita el prefijo numérico inicial (ej. "01-reflexiones-de-la-rectora" -> "reflexiones-de-la-rectora")
 * para obtener URLs limpias manteniendo el orden controlado por `data.orden`.
 */
export function obtenerSlugCapitulo(id: string): string {
	return id.replace(/\.mdx?$/i, '').replace(/^\d+-/, '');
}

export function formatearOrden(orden: number): string {
	return String(orden).padStart(2, '0');
}

/**
 * Devuelve todos los capítulos ordenados ascendentemente por `data.orden`.
 * Cuando el proyecto pase a producción y se quiera ocultar borradores,
 * se puede filtrar aquí por `entry.data.estado === 'listo'`.
 */
export async function obtenerCapitulosOrdenados(): Promise<CapituloItem[]> {
	const entradas = await getCollection('capitulos');

	return entradas
		.sort((a, b) => a.data.orden - b.data.orden)
		.map((entry) => {
			const slug = obtenerSlugCapitulo(entry.id);
			return {
				entry,
				slug,
				href: `/capitulos/${slug}`,
				ordenFormateado: formatearOrden(entry.data.orden),
				tituloMenu: entry.data.tituloCorto?.trim() || entry.data.titulo,
			};
		});
}

export function obtenerNavegacionCapitulo(
	capitulos: CapituloItem[],
	slugActual: string,
): NavegacionCapitulo {
	const indice = capitulos.findIndex((c) => c.slug === slugActual);

	if (indice === -1) {
		return { anterior: null, siguiente: null };
	}

	return {
		anterior: indice > 0 ? capitulos[indice - 1] : null,
		siguiente: indice < capitulos.length - 1 ? capitulos[indice + 1] : null,
	};
}