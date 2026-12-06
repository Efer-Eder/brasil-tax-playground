"use client";

import { useEffect } from "react";

type PontoApi = {
  ask: (t: string) => { found?: boolean; text: string; title?: string } | undefined;
  companionInstance?: { say: (t: string, o?: { title?: string }) => void };
};

/**
 * Liga o campo "Pergunta pro Ponto" do rodapé compartilhado (HTML injetado pelo
 * Nginx, sem handler de React) ao Ponto. O rodapé pode chegar depois da
 * hidratação ou ser trocado, então a ligação é por delegação no document: um
 * único listener, sem duplicar e sem depender de o form já existir.
 */
export function PontoPerguntaLigacao() {
  useEffect(() => {
    function aoEnviar(e: Event) {
      const form = e.target instanceof Element ? e.target.closest("form[data-ponto-pergunta]") : null;
      if (!form) return;
      e.preventDefault();
      const campo = form.querySelector("input");
      const t = campo?.value.trim() ?? "";
      const ponto = (window as unknown as { Ponto?: PontoApi }).Ponto;
      if (!campo || !t || !ponto) return;
      const r = ponto.ask(t);
      ponto.companionInstance?.say(r?.found ? r.text : "Ainda não sei responder isso. Tenta perguntar de outro jeito.", {
        title: r?.found ? r.title : "Ponto",
      });
      campo.value = "";
    }
    document.addEventListener("submit", aoEnviar);
    return () => document.removeEventListener("submit", aoEnviar);
  }, []);
  return null;
}
