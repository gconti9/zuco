import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "./fonts/RedHatDisplay-VF.ttf",
  variable: "--font-red-hat-display",
  weight: "300 900",
  display: "swap",
});

const text = localFont({
  src: "./fonts/RedHatText-VF.ttf",
  variable: "--font-red-hat-text",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zucotecnologia.com.br"),
  title: "Zuco Tecnologia | Sistemas, aplicativos e automação em Ilhéus",
  description:
    "Sistemas sob medida, aplicativos e automação com IA para empresas do Sul da Bahia. Do problema ao pronto, com prazo e em português claro.",

  openGraph: {
    title: "Zuco Tecnologia",
    description: "Sistemas, aplicativos e automação para empresas do Sul da Bahia. Do problema ao pronto.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0C2B30",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
