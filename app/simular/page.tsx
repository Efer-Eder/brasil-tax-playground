import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Simulador } from "@/components/simulador/simulador";

export const metadata: Metadata = {
  title: "Simulador · Brasil Tax Playground",
  other: {
    "ponto-pagina": "Simulador",
    "ponto-ola": "Escolha o motor, monte a operação e eu aviso o que o motor respondeu. Os exemplos são fictícios.",
  },
};

export default function SimularPage() {
  return (
    <div className="wrap sim pb-4">
      <header
        className="hero !pb-10 !text-left"
        data-ponto="Topo do simulador: aqui você escolhe o motor oficial, monta a operação e vê a resposta crua dele. Esta aplicação não faz conta nenhuma."
        data-ponto-title="Simulador"
        data-ponto-hint="Escolha o motor logo abaixo."
        data-ponto-tip="Primeira vez aqui? Use um exemplo fictício no modo Desenvolvedor e clique em Simular."
      >
        <Link href="/" className="btn btn-sm btn-ghost -ml-3">
          <ArrowLeft aria-hidden="true" />
          Voltar ao projeto
        </Link>
        <span className="eyebrow mt-6 block">/simular</span>
        <h1 className="t-h1 mt-2 !text-[clamp(36px,5vw,52px)] font-bold tracking-[-0.02em]">Simulador dos motores oficiais</h1>
        <p className="t-lead !mx-0 mt-4 max-w-[720px] !text-[17px]">
          Escolha o motor: regime regular ou Simples Nacional para calcular, gerador de DANFSe para transformar o XML de uma
          NFS-e em PDF. Nos motores de cálculo, monte a operação passo a passo ou escreva o JSON direto; os dois modos vão pelo
          mesmo caminho, e o resultado é a resposta do motor, sem nenhuma conta feita por esta aplicação. Os exemplos são
          fictícios.
        </p>
      </header>
      <Simulador />
    </div>
  );
}
