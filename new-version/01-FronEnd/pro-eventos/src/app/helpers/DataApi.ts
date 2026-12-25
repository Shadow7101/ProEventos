// A API converte as datas em texto na cultura do servidor, como "25/12/2026 14:30:00".
const DATA_BR = /^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}):(\d{2})(?::(\d{2}))?)?$/;

/** Lê a data enviada pela API (formato brasileiro ou ISO). Retorna null se não reconhecer. */
export function lerDataApi(value: string | null | undefined): Date | null {
  if (!value) return null;

  const partes = DATA_BR.exec(value);
  const data = partes
    ? new Date(+partes[3], +partes[2] - 1, +partes[1], +(partes[4] ?? 0), +(partes[5] ?? 0), +(partes[6] ?? 0))
    : new Date(value);

  return Number.isNaN(data.getTime()) ? null : data;
}
