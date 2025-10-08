import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
            <p>Essa página que tentou acessar não existe.</p>

            <Link href="/" className="mt-4 text-blue-600 underline">
                Voltar para a página inicial
            </Link>
        </div>
    );
}