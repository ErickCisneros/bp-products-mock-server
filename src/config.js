export const PORT = Number(process.env.PORT ?? 3002);
export const BASE_PATH = "/ipf-msa-productosfinancieros";

/** Dueño de los datos de prueba. Debe coincidir con AUTHOR_ID del frontend. */
export const SEED_AUTHOR_ID = process.env.SEED_AUTHOR_ID ?? "bp-author-001";

/** Retraso artificial en ms para ver los skeletons. Ej: LATENCY_MS=1200 */
export const LATENCY_MS = Number(process.env.LATENCY_MS ?? 0);
