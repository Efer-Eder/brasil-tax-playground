/* eslint-disable @next/next/no-html-link-for-pages -- "/" e os caminhos de /projeto, /jogo e /api são de outros projetos do domínio, fora do basePath do app */
import Link from "next/link";
import { Menu } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { LINKS } from "@/lib/links";

/**
 * Barra flutuante de vidro do Alumínio, com o aviso legal fixo logo abaixo.
 * "efer.online" e "Todos os projetos" apontam para a raiz do domínio, fora do
 * basePath do app.
 */
export function SiteHeader() {
  return (
    <>
      <div className="nav-wrap">
        <nav
          className="nav glass glass--host"
          aria-label="Principal"
          data-ponto="Barra do projeto. Volta para o efer.online, abre o simulador ou pula para as seções da página."
          data-ponto-title="Barra"
          data-ponto-hint="Simulador é onde se testa o motor."
        >
          <span className="glass-bg" aria-hidden="true" />
          <a className="brand" href="/" aria-label="efer.online, página inicial">
            <span className="mark" aria-hidden="true" data-ponto-origin="">
              e
            </span>
            <span>
              efer<span className="dim">.online</span>
              <span className="sub"> / brasil-tax-playground</span>
            </span>
          </a>
          <Link className="nav-link" href="/simular">
            Simulador
          </Link>
          <Link className="nav-link" href="/#api">
            API
          </Link>
          <Link className="nav-link" href="/#motores">
            Motores
          </Link>
          <button className="btn btn-sm" type="button" data-ponto-open="faq">
            Perguntas
          </button>
          <a className="btn btn-sm btn-icon" href={LINKS.repo} target="_blank" rel="noopener" aria-label="Código no GitHub">
            <GithubIcon />
          </a>
          <div className="relative">
            <button
              className="btn btn-sm btn-icon"
              type="button"
              data-menu="menu-mais"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="Mais"
            >
              <Menu aria-hidden="true" strokeWidth={1.75} />
            </button>
            <div className="menu glass glass--host menu-right" id="menu-mais" role="menu">
              <span className="glass-bg" aria-hidden="true" />
              <Link role="menuitem" href="/simular">
                Simulador
              </Link>
              <Link role="menuitem" href="/#api">
                API
              </Link>
              <Link role="menuitem" href="/#motores">
                Motores oficiais
              </Link>
              <hr />
              <a role="menuitem" href="/">
                Todos os projetos
              </a>
            </div>
          </div>
        </nav>
      </div>
      <div
        role="note"
        aria-label="Aviso legal"
        className="aviso glass"
        data-ponto="Aviso fixo do projeto: esta ferramenta é independente e não oficial, e não substitui orientação contábil ou tributária."
        data-ponto-title="Aviso legal"
        data-ponto-mood="focus"
      >
        Ferramenta independente, não oficial e não substitui orientação contábil ou tributária
      </div>
    </>
  );
}
