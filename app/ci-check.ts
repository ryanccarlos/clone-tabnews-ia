// Arquivo temporário com erros intencionais para validar o workflow de linting.

// Erro do ESLint: @typescript-eslint/no-explicit-any
export function identity(value: any): string {
  return String(value);
}

// Erro do Prettier: aspas simples, espaçamento e falta de ponto e vírgula
export const greeting   =   'Olá, TabNews'
