/**
 * Perguntas do Ponto para o app. Cada resposta vem do README, da página do
 * projeto ou do código; nada aqui é número fiscal.
 */
export const PONTO_FAQ: { pergunta: string; palavras: string; resposta: string }[] = [
  {
    pergunta: "O que é o Brasil Tax Playground?",
    palavras: "o que e isso projeto playground reforma tributaria cbs ibs",
    resposta:
      "É uma interface e uma API pública na frente dos motores open source que a Receita Federal publicou no GitHub para a Reforma Tributária do Consumo (CBS, IBS e Imposto Seletivo). Serve para estudar e testar como o motor se comporta sem montar o ambiente.",
  },
  {
    pergunta: "Quanto tempo demora uma simulação?",
    palavras: "quanto tempo demora demorado lento rapido velocidade latencia tempo de resposta",
    resposta:
      "Costuma ser rápido: na instância pública, o Efer mediu cerca de 60 ms (mediana) no Simples Nacional com o motor aquecido e cerca de 1 s por PDF no gerador de DANFSe. Logo depois de o motor reiniciar, as primeiras chamadas podem demorar mais. Esses números são medições dele, não promessa.",
  },
  {
    pergunta: "Qual é a alíquota?",
    palavras: "aliquota aliquotas quanto de imposto percentual valor do tributo",
    resposta:
      "Eu não dou número de alíquota. Quem calcula é o motor oficial da Receita Federal; o app só envia a operação e mostra a resposta dele. Para ver um valor, abra o Simulador e use o motor.",
  },
  {
    pergunta: "Emite nota fiscal?",
    palavras: "emite emitir emissao nota fiscal nfse nfs-e nf-e nfe",
    resposta:
      "Não. Esta ferramenta não emite nota fiscal de verdade nem envia nada à prefeitura ou à Receita. O gerador de DANFSe só desenha o PDF a partir do XML de uma NFS-e que você informa, e os exemplos são fictícios.",
  },
  {
    pergunta: "Qual é a versão dos motores?",
    palavras: "versao versoes qual a versao release atualizada atualizado",
    resposta:
      "Pela API de estado no ar: regime regular 1.7.2, Simples Nacional 1.0.2 e gerador de DANFSe 1.0.0. O painel de estado na página inicial mostra a versão que cada serviço informa agora.",
  },
  {
    pergunta: "Esta ferramenta calcula tributo?",
    palavras: "calcula calculo tributo conta aliquota numero",
    resposta:
      "Não. Nenhuma alíquota, regra ou cálculo fiscal está escrito aqui. O app valida o formato, chama o motor oficial e mostra a resposta crua, com a memória de cálculo e a versão do motor.",
  },
  {
    pergunta: "Como uso o simulador?",
    palavras: "como uso simulador simular usar comecar",
    resposta:
      "Abra o Simulador, escolha o motor (regime regular, Simples Nacional ou gerador de DANFSe), monte a operação no modo guiado ou cole o JSON no modo desenvolvedor e clique em Simular. O resultado é a resposta do motor.",
  },
  {
    pergunta: "Qual a diferença entre o modo guiado e o desenvolvedor?",
    palavras: "guiado desenvolvedor json modo diferenca formulario",
    resposta:
      "O guiado é um formulário em etapas montado a partir do contrato publicado por cada motor. O desenvolvedor é um editor JSON no formato de entrada do motor. Os dois seguem o mesmo caminho até o motor.",
  },
  {
    pergunta: "Os exemplos do simulador são reais?",
    palavras: "exemplos reais ficticios dados teste",
    resposta: "Não. Os exemplos são fictícios, feitos só para testar o formato de entrada.",
  },
  {
    pergunta: "O que acontece se o motor estiver fora do ar?",
    palavras: "motor fora do ar indisponivel caiu erro status",
    resposta:
      "A tela diz que ele caiu e nenhum valor aparece. Não existe simulador alternativo: sem o motor oficial, nada é calculado. O painel de estado na página inicial mostra a situação de cada serviço.",
  },
  {
    pergunta: "Quais motores estão integrados?",
    palavras: "motores integrados regime regular simples nacional danfse",
    resposta:
      "Regime regular (versão 1.7.2), Simples Nacional (1.0.2) e o gerador de DANFSe (1.0.0), todos repositórios da Receita Federal, sem modificações.",
  },
  {
    pergunta: "Como gero o DANFSe?",
    palavras: "danfse pdf xml nfs-e nfse gerar",
    resposta:
      "No Simulador, escolha o gerador de DANFSe, informe o XML de uma NFS-e (um exemplo fictício ou um arquivo seu) e clique em Gerar DANFSe. O gerador oficial devolve o PDF.",
  },
  {
    pergunta: "Existe API pública?",
    palavras: "api publica chave cadastro cors limites curl",
    resposta:
      "Sim, sem cadastro e sem chave, com CORS aberto, em efer.online/api/brasil-tax-playground. Os limites da instância são 2 requisições por segundo por cliente (rajada de 20), 50 itens por operação e 512 KB de corpo. A seção API da página tem exemplos de curl.",
  },
  {
    pergunta: "Meus dados ficam salvos?",
    palavras: "dados salvos historico privacidade navegador armazenamento",
    resposta: "O histórico das simulações fica só no seu navegador. O app não guarda a operação que você envia.",
  },
  {
    pergunta: "É grátis e open source?",
    palavras: "gratis open source licenca mit codigo",
    resposta: "Sim. O projeto é open source sob licença MIT e o uso da instância pública não exige cadastro.",
  },
  {
    pergunta: "Onde está o código?",
    palavras: "codigo github repositorio fonte contribuir issue",
    resposta:
      "Em github.com/Efer-Eder/brasil-tax-playground. Issue, PR e estrela contam; a página inicial tem um card ao vivo do repositório.",
  },
  {
    pergunta: "Quem fez?",
    palavras: "quem fez autor mantenedor receita federal vinculo",
    resposta:
      "O Efer Eder. É um projeto independente, sem vínculo com a Receita Federal; o motor oficial tem licença e mantenedores próprios.",
  },
  {
    pergunta: "Posso usar isto no lugar de um contador?",
    palavras: "contador orientacao contabil tributaria oficial aviso legal",
    resposta: "Não. A ferramenta é independente, não oficial e não substitui orientação contábil ou tributária.",
  },
  {
    pergunta: "Como rodo na minha máquina?",
    palavras: "rodar local maquina instalar npm node java",
    resposta:
      "Precisa de Node 20.9 ou mais. Clone o repositório, rode npm ci e npm run dev. Para simular, suba também o motor oficial (Java 25) e aponte o endereço dele no .env.local; o passo a passo está na seção Rodar na sua máquina.",
  },
];
