import "@/app/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const title = "Adalberto Alves | Personal Dog Training";
const description =
  "Compartilhe fotos, vídeos e notificações com clientes do adestrador Adalberto Alves. Gerencie clientes e comprovantes em um painel moderno.";

export const metadata: Metadata = {
  title,
  description
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
