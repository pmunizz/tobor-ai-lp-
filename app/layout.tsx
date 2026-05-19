import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Meu Projeto",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-background text-foreground antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
