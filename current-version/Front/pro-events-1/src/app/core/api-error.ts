import { HttpErrorResponse } from '@angular/common/http';

/** Mensagem para a tela a partir do ProblemDetails devolvido pela API. */
export function apiErrorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return 'Ocorreu um erro inesperado.';
  if (error.status === 0) return 'Não foi possível conectar à API.';
  if (error.status === 429) return 'Muitas tentativas. Aguarde um pouco e tente novamente.';

  const problem = error.error as { detail?: string; errors?: Record<string, string[]> } | null;
  const validation = Object.values(problem?.errors ?? {}).flat();
  if (validation.length) return validation.join(' ');
  return problem?.detail ?? 'Ocorreu um erro inesperado.';
}
