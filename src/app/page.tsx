import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Home - Aula Next.js do zero',
  description: 'Esta é a página inicial do projeto Aula Next.js do zero.',
}

export default 
function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to the Home Page</h1>
    </main>
  );
}