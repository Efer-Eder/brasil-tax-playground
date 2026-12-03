"use client";

import { useState } from "react";

type PontoApi = {
  ask: (t: string) => { found?: boolean; text: string; title?: string } | undefined;
  companionInstance?: { say: (t: string, o?: { title?: string }) => void };
};

/** Campo "Pergunte ao Ponto" do rodapé: manda a pergunta para o Ponto, se ele carregou. */
export function PontoPergunta() {
  const [texto, setTexto] = useState("");
  return (
    <form
      className="fc-perg glass"
      data-ponto-pergunta
      onSubmit={(e) => {
        e.preventDefault();
        const t = texto.trim();
        const ponto = (window as unknown as { Ponto?: PontoApi }).Ponto;
        if (!t || !ponto) return;
        const r = ponto.ask(t);
        ponto.companionInstance?.say(r?.found ? r.text : "Ainda não sei responder isso. Tenta perguntar de outro jeito.", {
          title: r?.found ? r.title : "Ponto",
        });
        setTexto("");
      }}
    >
      <h4>Pergunta pro Ponto</h4>
      <p>Ele responde sobre qualquer projeto do site.</p>
      <input
        className="field glass"
        placeholder="Ex.: a API do CEP é grátis?"
        aria-label="Pergunta para o Ponto"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
    </form>
  );
}
