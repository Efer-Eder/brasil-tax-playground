/**
 * Avisa o Ponto (mascote do efer.online) do que aconteceu na tela. Não faz
 * nada se o Ponto não carregou ou se estiver fora do navegador.
 */
export type PontoTipo = "sucesso" | "erro" | "info" | "carregando";

export function pontoEvento(tipo: PontoTipo, titulo: string, texto: string): void {
  if (typeof document === "undefined") return;
  document.dispatchEvent(new CustomEvent("ponto:evento", { detail: { tipo, titulo, texto } }));
}
