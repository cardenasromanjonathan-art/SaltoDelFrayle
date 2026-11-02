/**
 * Utilidad `cn` — combina clases de Tailwind de forma condicional.
 * Equivalente liviano a clsx/tailwind-merge sin dependencias extra.
 */
export function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}

/**
 * Fecha local en formato YYYY-MM-DD (para inputs type="date").
 * No usar toISOString(): devuelve la fecha en UTC y en Lima (UTC-5)
 * después de las 7 pm ya marca el día siguiente.
 */
export function todayLocalISO(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}
