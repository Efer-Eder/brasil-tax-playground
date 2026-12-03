import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Play, Terminal } from "lucide-react";
import { EngineStatusPanel } from "@/components/engine-status-panel";
import { GithubCard } from "@/components/github-card";
import { GithubIcon } from "@/components/icons";
import { LINKS } from "@/lib/links";
import { ENGINES } from "@/lib/tax-engine";

export const metadata: Metadata = {
  other: {
    "ponto-pagina": "Brasil Tax Playground",
    "ponto-ola": "Esta é a página do projeto. Dá para ver o estado dos motores oficiais, abrir o simulador e usar a API.",
  },
};

const STAGE = {
  "em-integracao": { rotulo: "Integrado", classe: "badge ok" },
  planejado: { rotulo: "Planejado", classe: "badge" },
} as const;

const INDICE = [
  { n: "01", nome: "Simulador", rota: "/simular", href: "/simular", interno: true },
  { n: "02", nome: "API: status do motor", rota: "GET /engine/status", href: `${LINKS.api}/engine/status`, interno: false },
  { n: "03", nome: "Código", rota: "github.com/Efer-Eder/brasil-tax-playground", href: LINKS.repo, interno: false },
];

export default function Home() {
  return (
    <>
      <div className="wrap">
        <Hero />
        <section
          className="reveal flex flex-col gap-3"
          aria-label="Estado dos motores"
          data-ponto="Estado dos três serviços oficiais: se estão respondendo agora e a versão que cada um informa."
          data-ponto-title="Estado dos motores"
          data-ponto-hint="Use Verificar novamente para consultar de novo."
          data-ponto-tip="Sem motor respondendo, nenhuma simulação roda e nenhum valor aparece. É assim de propósito."
        >
          <EngineStatusPanel motor="regime-regular" />
          <EngineStatusPanel motor="simples-nacional" />
          <EngineStatusPanel motor="danfse" />
        </section>
        <Repositorio />
        <ComoFunciona />
      </div>
      <Api />
      <div className="wrap">
        <RodarLocal />
        <Integracoes />
        <Qualidade />
      </div>
    </>
  );
}

function Hero() {
  return (
    <section
      className="hero"
      aria-labelledby="hero-t"
      data-ponto="Topo da página: o Brasil Tax Playground coloca uma interface e uma API na frente dos motores oficiais da Receita Federal. Ele não calcula tributo nenhum."
      data-ponto-title="Brasil Tax Playground"
      data-ponto-hint="Começa pelo botão azul."
      data-ponto-mood="happy"
      data-ponto-tip="Quer testar? O botão azul abre o simulador. Os exemplos são fictícios."
    >
      <span className="badge glass">
        <span className="dot" aria-hidden="true" />
        open source · MIT · 3 serviços oficiais
      </span>
      <h1 id="hero-t" className="t-hero mt-6">
        Brasil Tax Playground
      </h1>
      <p className="t-lead">Um playground para os motores open source da Reforma Tributária.</p>
      <p className="mx-auto mt-4 max-w-[680px] text-[17px] leading-7 text-fg-2 max-sm:text-base">
        Você monta uma operação, ela vai para o motor de cálculo que a Receita Federal publicou no GitHub (regime regular
        ou Simples Nacional) e volta a resposta crua: CBS, IBS e IS por item, a memória de cálculo em texto e a versão do
        motor que gerou cada número. Com o XML de uma NFS-e, o gerador oficial devolve o PDF do DANFSe. Esta aplicação não
        calcula tributo nenhum; ela só valida o formato, chama o serviço oficial e mostra o que ele devolveu.
      </p>
      <div className="actions">
        <Link
          className="btn btn-lg btn-primary"
          href="/simular"
          data-ponto="Abre o simulador: você escolhe o motor, monta a operação e vê a resposta dele."
          data-ponto-title="Abrir o simulador"
          data-ponto-hint="Use um exemplo fictício para começar."
        >
          <Play aria-hidden="true" />
          Abrir o simulador
        </Link>
        <a
          className="btn btn-lg btn-tinted"
          href={LINKS.repo}
          target="_blank"
          rel="noopener"
          data-ponto="Código-fonte no GitHub, com licença MIT."
          data-ponto-title="Código"
        >
          <GithubIcon />
          Código no GitHub
        </a>
        <Link
          className="btn btn-lg btn-ghost"
          href="/#api"
          data-ponto="Pula para a seção da API pública, com exemplos de curl."
          data-ponto-title="API"
        >
          <Terminal aria-hidden="true" />
          Usar a API
        </Link>
      </div>
      <nav
        className="glass mx-auto mt-12 max-w-[640px] overflow-hidden rounded-[28px] text-left"
        aria-label="Acesso rápido"
        data-ponto="Atalhos: o simulador, o endereço de status da API e o repositório."
        data-ponto-title="Acesso rápido"
      >
        <ul className="m-0 list-none p-0">
          {INDICE.map((item) => {
            const conteudo = (
              <>
                <span className="font-mono text-xs text-fg-3">{item.n}</span>
                <span>{item.nome}</span>
                <span className="truncate font-mono text-xs text-fg-3 max-sm:hidden">{item.rota}</span>
                <ArrowUpRight className="h-4 w-4 text-fg-3" aria-hidden="true" />
              </>
            );
            const classe =
              "grid min-h-[52px] grid-cols-[32px_1fr_auto_20px] items-center gap-3 px-5 py-3 text-[15px] text-fg-1 no-underline hover:bg-[var(--surface-hover)] hover:no-underline max-sm:grid-cols-[28px_1fr_20px]";
            return (
              <li key={item.n} className="border-line [&+li]:border-t">
                {item.interno ? (
                  <Link href={item.href} className={classe}>
                    {conteudo}
                  </Link>
                ) : (
                  <a href={item.href} className={classe} target="_blank" rel="noopener">
                    {conteudo}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}

function SecHead({ label, titulo, id, children }: { label: string; titulo: string; id: string; children?: React.ReactNode }) {
  return (
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow label">{label}</span>
        <h2 id={id}>{titulo}</h2>
      </div>
      {children && <p>{children}</p>}
    </div>
  );
}

function Repositorio() {
  return (
    <section
      id="github"
      className="sec"
      aria-labelledby="gh-t"
      data-ponto="Dados ao vivo do repositório no GitHub: estrelas, forks, commits, issues, PRs, contribuidores e o último CI."
      data-ponto-title="Repositório"
      data-ponto-hint="Issue, PR e estrela contam."
      data-ponto-tip="Achou algo estranho no motor ou na tela? Abrir uma issue ajuda."
    >
      <SecHead label="/github" titulo="Repositório" id="gh-t">
        Dados ao vivo do GitHub. Issue, PR e estrela contam.
      </SecHead>
      <div className="reveal">
        <GithubCard repoUrl={LINKS.repo} />
      </div>
    </section>
  );
}

function ComoFunciona() {
  const passos = [
    {
      n: "01",
      titulo: "Navegador",
      texto: "Editor da operação em JSON, no formato OperacaoInput do motor. Nada fica salvo.",
      tag: "Next.js 16",
    },
    {
      n: "02",
      titulo: "BFF (route handlers)",
      texto: "Valida só a estrutura com zod, aplica teto de itens, fila e timeout, e repassa a operação sem mexer nela.",
      tag: "zod · fila 3",
    },
    {
      n: "03",
      titulo: "Motor oficial",
      texto:
        "Regime regular 1.7.2, Simples Nacional 1.0.2 e gerador de DANFSe 1.0.0, sem modificações, em containers sem porta publicada e sem saída para a internet.",
      tag: "Java 25 · Go",
    },
  ];
  const regras = [
    {
      n: "01",
      titulo: "Número só do motor",
      texto: "Nenhuma alíquota, redução ou regra está no código. Se o motor cair, a tela diz que caiu; não existe simulador alternativo.",
    },
    {
      n: "02",
      titulo: "Contrato espelhado",
      texto: "Os schemas copiam a Bean Validation das classes de entrada do upstream, com link para o commit. Regra de negócio fica com o motor.",
    },
    {
      n: "03",
      titulo: "Testado contra o real",
      texto: "Fixtures gravadas do motor de verdade, teste de paridade entre resposta e tela, e regressão que falha se o upstream mudar a saída.",
    },
  ];
  return (
    <section
      id="como"
      className="sec"
      aria-labelledby="como-t"
      data-ponto="Como funciona: o navegador fala com o BFF deste app, que valida o formato e repassa ao motor oficial. Só a última camada faz conta."
      data-ponto-title="Como funciona"
      data-ponto-hint="Três camadas e três regras."
      data-ponto-tip="A regra que guia tudo: nenhum número fiscal é escrito neste código."
    >
      <SecHead label="/como-funciona" titulo="Como funciona" id="como-t">
        Três camadas, e só a última sabe fazer conta.
      </SecHead>
      <ol className="m-0 grid list-none grid-cols-3 gap-5 p-0 max-lg:grid-cols-1 max-lg:gap-3">
        {passos.map((p) => (
          <li key={p.n} className="card reveal flex flex-col gap-3 p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-accent-text">{p.n}</span>
              <span className="badge">{p.tag}</span>
            </div>
            <h3 className="t-h3 !text-xl">{p.titulo}</h3>
            <p className="text-[15px] leading-6 text-fg-2">{p.texto}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 grid grid-cols-3 gap-6 max-lg:grid-cols-1">
        {regras.map((r) => (
          <div key={r.n} className="reveal border-t border-line-strong pt-5">
            <span className="font-mono text-xs text-accent-text">{r.n}</span>
            <h3 className="mt-3 text-lg leading-6 font-semibold">{r.titulo}</h3>
            <p className="mt-2 max-w-[340px] text-[15px] leading-6 text-fg-2">{r.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Api() {
  const endpoints = [
    { metodo: "GET", rota: "/engine/{motor}/status", desc: "Estado e versão de regime-regular, simples-nacional ou danfse." },
    {
      metodo: "POST",
      rota: "/simular/regime-regular",
      desc: "Corpo: OperacaoInput. Resposta: requisição, resposta crua do motor, versão e x-warning-dados-simulados.",
    },
    {
      metodo: "POST",
      rota: "/simular/simples-nacional",
      desc: "Corpo: OperacaoSimplesNaoAssistidaInput, com as alíquotas efetivas do contribuinte. Mesma resposta.",
    },
    { metodo: "POST", rota: "/danfse", desc: "Corpo: XML da NFS-e. Resposta: o PDF do DANFSe gerado pelo serviço oficial." },
  ];
  const codigos = [
    ["200", "ok", "Cálculo feito. Erro por item vem dentro de objetos[].estadoItem, como no motor."],
    ["400", "bad", "JSON inválido."],
    ["413", "warn", "Mais de 50 itens ou corpo acima de 512 KB."],
    ["422", "warn", "Falhou na validação estrutural; a lista traz o caminho de cada problema."],
    ["429", "warn", "Rate limit. Respeite o Retry-After."],
    ["502", "bad", "O motor recusou (ProblemDetail repassado como veio) ou respondeu fora do contrato."],
    ["503", "info", "Fila cheia ou motor fora do ar. Retry-After quando for fila."],
    ["504", "info", "O motor não respondeu em 8 s."],
  ] as const;
  const limites = [
    ["2 req/s", "por cliente, rajada de 20"],
    ["30 req/s", "no total da instância"],
    ["50 itens", "por operação"],
    ["512 KB", "de corpo"],
    ["3 em paralelo", "chamadas ao motor, fila de 32"],
    ["8 s", "timeout do motor"],
  ];
  return (
    <div className="sec-dark sec-band">
      <div className="wrap">
        <section
          id="api"
          className="sec"
          aria-labelledby="api-t"
          data-ponto="API pública do projeto: sem cadastro, sem chave, com CORS aberto. Os endpoints, os limites e os códigos de resposta estão aqui."
          data-ponto-title="API pública"
          data-ponto-hint="Copie um dos exemplos de curl."
          data-ponto-tip="Para testar a API sem montar nada, comece pelo curl do status do motor."
        >
          <SecHead label="/api" titulo="API pública" id="api-t">
            Sem cadastro, sem chave, CORS aberto. Base: <span className="font-mono text-fg-1">{LINKS.api.replace("https://", "")}</span>
          </SecHead>
          <div className="grid grid-cols-12 gap-5 max-lg:gap-3">
            <div className="card col-span-7 flex flex-col gap-4 p-7 max-lg:col-span-12">
              <ul className="m-0 list-none border-t border-line-subtle p-0">
                {endpoints.map((e) => (
                  <li key={e.rota} className="grid grid-cols-[56px_1fr] gap-x-3 gap-y-1 border-b border-line-subtle py-3">
                    <span className={e.metodo === "GET" ? "badge ok w-fit" : "badge accent w-fit"}>{e.metodo}</span>
                    <span className="font-mono text-[13px]">{e.rota}</span>
                    <span className="col-start-2 text-[13px] leading-5 text-fg-2">{e.desc}</span>
                  </li>
                ))}
              </ul>
              <pre
                className="code"
                data-ponto="Exemplos de curl: estado do motor, uma operação fictícia de 2026 e o DANFSe a partir de um XML."
                data-ponto-title="Exemplos de curl"
                data-ponto-hint="Troque o corpo pelos seus dados."
              >
                <span className="c"># Estado do motor{"\n"}</span>
                {`curl ${LINKS.api}/engine/status\n\n`}
                <span className="c"># Uma operação fictícia de 2026 (antes de 2027 o motor não aceita aliquotasNominais){"\n"}</span>
                {`curl -X POST ${LINKS.api}/simular/regime-regular \\
  -H 'Content-Type: application/json' \\
  -d '{"id":"teste","versao":"1.0.0","dhFatoGerador":"2026-06-01T10:00:00-03:00",
       "municipio":4314902,"uf":"RS",
       "itens":[{"numero":1,"ncm":"22030000","cst":"000","cClassTrib":"000001","baseCalculo":100}]}'\n\n`}
                <span className="c"># DANFSe em PDF a partir do XML de uma NFS-e (stc e canhoto opcionais){"\n"}</span>
                {`curl -X POST "${LINKS.api}/danfse?canhoto=false" \\
  -H 'Content-Type: application/xml' --data-binary @nfse.xml -o danfse.pdf`}
              </pre>
              <p className="text-[13px] leading-5 text-fg-3">
                Os campos são os do motor oficial. A página{" "}
                <Link className="text-accent-text hover:underline" href="/simular">
                  /simular
                </Link>{" "}
                tem exemplos prontos e mostra a requisição e a resposta lado a lado.
              </p>
            </div>
            <div className="col-span-5 flex flex-col gap-5 max-lg:col-span-12 max-lg:gap-3">
              <div className="card p-7" data-ponto="Limites medidos da instância pública." data-ponto-title="Limites">
                <h3 className="text-base font-semibold">Limites da instância</h3>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                  {limites.map(([valor, desc]) => (
                    <div key={valor}>
                      <dt className="font-mono text-base font-medium tabular-nums">{valor}</dt>
                      <dd className="text-xs text-fg-3">{desc}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[13px] leading-5 text-fg-2">
                  Os números saíram de teste de carga no servidor (cerca de 30 req/s com 1 item e 6 req/s com 50). Precisa de
                  mais? Rode o motor na sua máquina; o passo a passo está no repositório.
                </p>
              </div>
              <div className="card p-7" data-ponto="Códigos de resposta da API e o que cada um quer dizer." data-ponto-title="Códigos de resposta">
                <h3 className="text-base font-semibold">Códigos de resposta</h3>
                <ul className="m-0 mt-3 list-none border-t border-line-subtle p-0 font-mono text-xs">
                  {codigos.map(([codigo, tom, desc]) => (
                    <li key={codigo} className="grid grid-cols-[44px_1fr] items-start gap-3 border-b border-line-subtle py-2">
                      <span className={`badge ${tom} justify-center`}>{codigo}</span>
                      <span className="font-sans text-[13px] leading-5 text-fg-2">{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function RodarLocal() {
  return (
    <section
      id="local"
      className="sec"
      aria-labelledby="local-t"
      data-ponto="Como rodar o app na sua máquina e, se quiser, subir o motor oficial."
      data-ponto-title="Rodar na sua máquina"
      data-ponto-hint="Sem motor configurado, nenhuma simulação roda."
      data-ponto-tip="Subir o app local é rápido; o motor Java é a parte que pede mais passos."
    >
      <SecHead label="/rodar-local" titulo="Rodar na sua máquina" id="local-t">
        Node 20.9+ para o app. Java 25 para o motor, se quiser subir o seu.
      </SecHead>
      <div className="grid grid-cols-2 gap-5 max-lg:grid-cols-1 max-lg:gap-3">
        <div className="card reveal flex flex-col gap-3 p-7">
          <h3 className="text-base font-semibold">App</h3>
          <pre className="code">
            {`git clone ${LINKS.repo}.git
cd brasil-tax-playground
npm ci
npm run dev`}
          </pre>
          <p className="text-[13px] leading-5 text-fg-2">
            Sem motor configurado, o painel mostra <span className="font-mono">nao-configurado</span> e nenhuma simulação roda. É o
            comportamento esperado.
          </p>
        </div>
        <div className="card reveal flex flex-col gap-3 p-7">
          <h3 className="text-base font-semibold">Motor oficial (Windows)</h3>
          <pre className="code">
            <span className="c"># fora da pasta do app{"\n"}</span>
            {`git -c core.longpaths=true clone --branch 1.7.2 \\
  ${LINKS.upstreamRegimeRegular}.git
mkdir calculadora\\db
.\\mvnw.cmd flyway:migrate "-Dflyway.configFiles=flyway\\flyway-pro.conf"
.\\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=offline"`}
            <span className="c">{"\n\n"}# no .env.local do app{"\n"}</span>
            {`REGIME_REGULAR_ENGINE_URL=http://localhost:8080/api`}
          </pre>
          <p className="text-[13px] leading-5 text-fg-2">
            Precisa de <span className="font-mono">JAVA_HOME</span> definido. Detalhes e armadilhas em{" "}
            <a className="text-accent-text hover:underline" href={`${LINKS.repo}/blob/main/docs/upstream-integration.md`} target="_blank" rel="noopener">
              docs/upstream-integration.md
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

function Integracoes() {
  return (
    <section
      id="motores"
      className="sec"
      aria-labelledby="motores-t"
      data-ponto="Os repositórios oficiais da Receita Federal usados aqui, todos MIT. Ativo só o que está integrado e testado."
      data-ponto-title="Motores oficiais"
      data-ponto-hint="O link à direita abre o repositório do motor."
      data-ponto-tip="Cada motor tem versão própria; o simulador mostra a que respondeu."
    >
      <SecHead label="/motores" titulo="Motores oficiais" id="motores-t">
        Repositórios da Receita Federal, todos MIT. Ativo aqui só o que está integrado e testado.
      </SecHead>
      <ul className="glass reveal m-0 list-none overflow-hidden rounded-[28px] p-0">
        {ENGINES.map((engine) => (
          <li
            key={engine.id}
            className="grid grid-cols-[112px_1fr_auto] items-center gap-4 border-line px-6 py-4 max-sm:grid-cols-[auto_1fr] max-sm:gap-y-1.5 [&+li]:border-t"
          >
            <span>
              <span className={STAGE[engine.stage].classe}>{STAGE[engine.stage].rotulo}</span>
            </span>
            <span className="min-w-0">
              <span className="block font-medium">{engine.nome}</span>
              <span className="block text-[13px] leading-5 text-fg-2">{engine.descricao}</span>
            </span>
            <a
              className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-2 hover:text-fg-1 max-sm:col-span-2"
              href={engine.upstreamRepo}
              target="_blank"
              rel="noopener"
            >
              {engine.upstreamReferencia}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Qualidade() {
  const itens = [
    ["Unitários", "Vitest: validação, erros do motor, fila, cache e o card do GitHub."],
    ["Paridade", "A tela é renderizada a partir de respostas gravadas do motor real e comparada número a número."],
    ["Regressão", "Opcional, contra um motor rodando: falha se o upstream mudar a saída."],
    ["Ponta a ponta", "Playwright contra um servidor que só reproduz respostas gravadas."],
  ];
  return (
    <section
      id="qualidade"
      className="sec"
      aria-labelledby="qual-t"
      data-ponto="Como o projeto é testado: unitários, paridade com o motor real, regressão e ponta a ponta."
      data-ponto-title="Testes e CI"
      data-ponto-hint="O resultado do último run aparece no card do repositório."
    >
      <SecHead label="/qualidade" titulo="Testes e CI" id="qual-t">
        CI no Ubuntu e no Windows, mais varredura de segredos. O resultado do último run aparece no card do repositório.
      </SecHead>
      <div className="card reveal grid grid-cols-4 divide-x divide-line-subtle max-lg:grid-cols-2 max-lg:divide-x-0 max-sm:grid-cols-1">
        {itens.map(([titulo, desc]) => (
          <div key={titulo} className="p-7">
            <h3 className="text-base font-semibold">{titulo}</h3>
            <p className="mt-2 text-[14px] leading-5 text-fg-2">{desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-end">
        <a className="btn btn-ghost" href={`${LINKS.repo}/actions`} target="_blank" rel="noopener">
          Ver os runs no GitHub
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
