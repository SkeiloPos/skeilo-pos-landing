/** Moneda es-CO sin decimales: 12000 → "$12.000". */
export const formatCOP = (n: number): string => '$' + Math.round(n).toLocaleString('es-CO');
