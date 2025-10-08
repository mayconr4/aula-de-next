import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "../components/header";


export const metadata: Metadata = {
  title: 'Home - Aula Next.js do zero',
  description: 'Esta é a página inicial do projeto Aula Next.js do zero.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
