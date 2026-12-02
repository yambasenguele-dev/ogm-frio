import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Tipografia elegante: Plus Jakarta Sans para títulos, Manrope para o corpo.
// Só carregamos os pesos realmente usados no site (menos ficheiros de fonte):
//  - Títulos (font-titulos): 700 (bold) e 800 (extrabold)
//  - Corpo: 400 (normal), 600 (semibold) e 700 (bold)
const fonteTitulos = Plus_Jakarta_Sans({
  variable: "--fonte-plus-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const fonteCorpo = Manrope({
  variable: "--fonte-manrope",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

// ---------- Metadados SEO do site ----------
export const metadata: Metadata = {
  metadataBase: new URL("https://www.ogmfrio.co.ao"),
  title: {
    default: "OGM FRIO | Frio, Climatização e Construção Civil em Luanda - 24h",
    template: "%s | OGM FRIO",
  },
  description:
    "OGM FRIO - Soluções profissionais em Frio, Climatização e Construção Civil em Luanda, Angola. Montagem, manutenção e reparação de ar condicionado, frigoríficos, arcas geleiras, mosaico, construção e desinfestação. Abertos 24 horas. Orçamento grátis no WhatsApp 929 491 933.",
  keywords: [
    "OGM FRIO",
    "ar condicionado Luanda",
    "montagem de ar condicionado Angola",
    "manutenção de ar condicionado Luanda",
    "reparação de frigorífico Angola",
    "reparação de arcas geleiras",
    "construção civil Luanda",
    "aplicação de mosaico Angola",
    "desinfestação Luanda",
    "controlo de pragas Angola",
    "climatização Luanda",
    "técnico de frio Angola",
  ],
  authors: [{ name: "OGM FRIO" }],
  creator: "OGM FRIO",
  publisher: "OGM FRIO",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "https://www.ogmfrio.co.ao",
    siteName: "OGM FRIO",
    title: "OGM FRIO | Profissionalismo mora em nós",
    description:
      "Soluções profissionais em Frio, Climatização e Construção Civil em Luanda. Abertos 24 horas. Pedir orçamento grátis no WhatsApp.",
    images: [
      {
        url: "/imagens/fundo-hero.png",
        width: 1344,
        height: 768,
        alt: "OGM FRIO - Frio, Climatização e Construção Civil em Luanda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OGM FRIO | Profissionalismo mora em nós",
    description:
      "Soluções profissionais em Frio, Climatização e Construção Civil em Luanda. Abertos 24 horas. Orçamento grátis no WhatsApp.",
    images: ["/imagens/fundo-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/imagens/logotipo.png",
    apple: "/imagens/logotipo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a2e50",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO" suppressHydrationWarning>
      <body
        className={`${fonteTitulos.variable} ${fonteCorpo.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "var(--fonte-manrope), sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
