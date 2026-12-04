function normalizeOrigin(value: string, variable: string): string {
  const origin = value.trim();
  let url: URL;

  try {
    url = new URL(origin);
  } catch {
    throw new Error(`${variable} debe contener únicamente orígenes HTTP(S) válidos`);
  }

  if (
    origin.includes('*') ||
    (url.protocol !== 'http:' && url.protocol !== 'https:') ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    url.origin !== origin.replace(/\/$/, '')
  ) {
    throw new Error(`${variable} debe contener únicamente orígenes HTTP(S) válidos, sin rutas ni comodines`);
  }

  return url.origin;
}

/** Origen canónico más orígenes adicionales exactos; nunca admite comodines o patrones de dominio. */
export function parseCorsOrigins(canonicalOrigin: string, additionalOrigins?: string): string[] {
  const additions = additionalOrigins?.trim();
  const values = [canonicalOrigin];

  if (additions) {
    const entries = additions.split(',');
    if (entries.some((entry) => !entry.trim())) {
      throw new Error('CORS_ALLOWED_ORIGINS no puede contener entradas vacías');
    }
    values.push(...entries);
  }

  return [
    ...new Set(
      values.map((value, index) =>
        normalizeOrigin(value, index === 0 ? 'CORS_ORIGIN' : 'CORS_ALLOWED_ORIGINS'),
      ),
    ),
  ];
}
