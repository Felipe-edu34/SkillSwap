/**
 * ============================================================================
 * LAYOUT RAIZ DA APLICAÇÃO (RootLayout)
 * Referência Pedagógica: Receita 15 (Next.js: layouts e links)
 * ============================================================================
 * No App Router, `app/layout.tsx` define a moldura HTML global (`<html>` e `<body>`)
 * que envolve todas as páginas do sistema. Ele é montado no servidor e preserva seu
 * estado durante a navegação entre rotas via `<Link>`.
 */

import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Fonte sem serifa (Inter) para interface, formulários, tabelas, badges e dados numéricos
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Fonte display open-source (Plus Jakarta Sans, SIL OFL) para títulos e identidade acadêmica
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

// Metadados institucionais de SEO da plataforma
export const metadata: Metadata = {
  title: {
    default: "SkillSwap — Rede Acadêmica de Troca de Conhecimentos",
    template: "%s | SkillSwap Acadêmico",
  },
  description:
    "Plataforma acadêmica e colaborativa onde estudantes, pesquisadores e mentores compartilham competências e aprendem de forma recíproca sem custos financeiros.",
};

const themeInitScript = `(function(){try{if(localStorage.getItem('skillswap-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased flex flex-col">
        <a href="#main-content" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
