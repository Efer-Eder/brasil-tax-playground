/* eslint-disable @next/next/no-html-link-for-pages -- "/" e os caminhos de /projeto, /jogo e /api são de outros projetos do domínio, fora do basePath do app */
import { PontoPergunta } from "@/components/ponto-pergunta";
import { LINKS } from "@/lib/links";

/**
 * Rodapé padrão de efer.online (modelo C, cartão de vidro). O span
 * data-ponto-ninho é onde o Ponto pousa quando o rodapé aparece.
 */
export function SiteFooter() {
  return (
    <footer
      className="fc-palco"
      data-ponto="Rodapé do site: todos os projetos, o GitHub e um atalho para me perguntar qualquer coisa."
      data-ponto-title="Rodapé"
      data-ponto-hint="Pergunta no campo da direita."
    >
      <div className="fc-card glass">
        <span className="fc-ponto" data-ponto-ninho aria-hidden="true" />
        <div className="fc-head">
          <div>
            <h3>
              efer<span className="marca-dot">.</span>online
            </h3>
            <p>Projetos open source, jogos e ferramentas, feitos e mantidos por Efer Eder.</p>
          </div>
          <div className="fc-status">
            <span className="chip glass">
              <span className="dot" />9 projetos no ar
            </span>
            <span className="chip glass">
              <span className="dot" />5 open source
            </span>
            <a className="chip glass no-underline" href="/#infra-t">
              Ver status
            </a>
          </div>
        </div>
        <div className="fc-grid">
          <div className="ft-col">
            <h4>Open source</h4>
            <ul>
              <li><a href="/projeto/brasil-dev-kit/">Brasil Dev Kit</a></li>
              <li><a href="/projeto/brasil-tax-playground">Brasil Tax Playground</a></li>
              <li><a href="/projeto/agent-orchestra/">Agent Orchestra</a></li>
              <li><a href="/projeto/contraprova/">Contraprova</a></li>
              <li><a href="/projeto/qr-livre/">QR Livre</a></li>
            </ul>
          </div>
          <div className="ft-col">
            <h4>Jogos e CS2</h4>
            <ul>
              <li>
                <a href="/jogo/fdpsa/">FDP S/A</a>
                <span className="tag">+18</span>
              </li>
              <li><a href="/jogo/cs2-life/">CS2 Life</a></li>
              <li><a href="/projeto/revengy-cs2/">Revengy</a></li>
            </ul>
          </div>
          <div className="ft-col">
            <h4>Ferramentas</h4>
            <ul>
              <li><a href="/projeto/gerenciador-de-rede/">Gerenciador de Rede</a></li>
              <li><a href="/api/brasil-dev-kit/">API pública</a></li>
            </ul>
          </div>
          <div className="ft-col">
            <h4>Site</h4>
            <ul>
              <li><a href="/">Início</a></li>
              <li><a href="/#atualizacoes">Novidades</a></li>
              <li><a href="/#contribuicoes">Contribuições</a></li>
              <li><a href="https://github.com/Efer-Eder">GitHub</a></li>
            </ul>
          </div>
          <PontoPergunta />
        </div>
        <div className="fc-base">
          <span className="ft-legal">© 2026 Efer Eder · MIT · motor oficial da Receita Federal do Brasil (MIT), sem vínculo com o órgão</span>
          <span className="ft-legal">
            <a href="/">Todos os projetos</a> · <a href={LINKS.repo}>github.com/Efer-Eder/brasil-tax-playground</a> · <a href="#conteudo">Voltar ao topo</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
