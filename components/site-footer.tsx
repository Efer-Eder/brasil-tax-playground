import { PontoPerguntaLigacao } from "@/components/ponto-pergunta-ligacao";

/**
 * O rodapé é único para todo efer.online: o HTML vive em /partes/rodape.html no
 * hub. Aqui o servidor emite só a diretiva SSI; o Nginx (ssi on nas rotas das
 * páginas) troca a linha pelo rodapé antes de enviar. Em `next dev` ou sem o
 * Nginx a diretiva fica como comentário HTML e o rodapé não aparece.
 *
 * Um comentário não existe em JSX, então vai em innerHTML de um wrapper
 * `display: contents` via classe (a CSP não admite style inline). O conteúdo é constante e o Nginx o
 * substitui depois do React, daí o suppressHydrationWarning: o React não
 * compara nem reescreve o innerHTML de um elemento que não muda. No payload
 * RSC embutido na página o "<" sai como <, então o SSI não o confunde
 * com uma diretiva.
 */
const DIRETIVA_RODAPE = '<!--# include virtual="/partes/rodape.html" -->';

export function SiteFooter() {
  return (
    <>
      <div className="rodape-ssi" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: DIRETIVA_RODAPE }} />
      <PontoPerguntaLigacao />
    </>
  );
}
