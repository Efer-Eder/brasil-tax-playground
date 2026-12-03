import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { headers } from "next/headers";
import Script from "next/script";
import { Inter } from "next/font/google";
import { Aluminio } from "@/components/aluminio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PONTO_FAQ } from "@/lib/ponto-faq";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Brasil Tax Playground · efer.online",
  description:
    "Playground open source para os motores da Reforma Tributária do Consumo (CBS, IBS e IS) publicados pela Receita Federal. Ferramenta independente e não oficial.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='1' y='1' width='30' height='30' rx='8' fill='%2316171B' stroke='%23343640'/%3E%3Cpath d='M10.5 16.5h10a5 5 0 1 0-1.6 3.7' fill='none' stroke='%23EDEEF0' stroke-width='2.4' stroke-linecap='round'/%3E%3Ccircle cx='24' cy='24' r='2.4' fill='%237377F0'/%3E%3C/svg%3E",
  },
  other: {
    "ponto-pagina": "Brasil Tax Playground",
    "ponto-ola": "Aqui você testa os motores oficiais da Reforma Tributária. Eu não calculo nada: quem responde é o motor da Receita.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F5F7",
  colorScheme: "light",
};

/**
 * As páginas são renderizadas por requisição: a Content-Security-Policy usa um
 * nonce novo a cada resposta (proxy.ts), e o Next só consegue aplicá-lo aos
 * próprios scripts quando a página é gerada na hora. `instant = false` diz ao
 * Next que esta rota pode bloquear a navegação até o HTML chegar (não há shell
 * estático com scripts sem nonce).
 */
export const instant = false;

const faqHtml = PONTO_FAQ.map(
  (f) =>
    `<details data-ponto-faq data-ponto-keywords="${f.palavras}"><summary>${f.pergunta}</summary><p>${f.resposta}</p></details>`,
).join("");

export default async function RootLayout({ children }: LayoutProps<"/">) {
  await connection();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <body className="relative flex min-h-full flex-col overflow-x-hidden">
        <a href="#conteudo" className="skip btn">
          Pular para o conteúdo
        </a>
        <Aluminio />
        <SiteHeader />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <template id="ponto-faq" dangerouslySetInnerHTML={{ __html: faqHtml }} />
        {/* O Ponto é servido pelo hub, na raiz do domínio (fora do basePath do app). */}
        <Script src="/ponto.js?v=11" data-companion="" nonce={nonce} strategy="afterInteractive" />
      </body>
    </html>
  );
}
