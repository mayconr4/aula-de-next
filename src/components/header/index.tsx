import Link from "next/link";

export function Header() {
    return (
        <header className="w-full p-4 bg-blue-600 text-white text-center">
            <h1 className="text-2xl font-bold"> Header do projeto </h1>
            <nav>
                <ul>
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li><Link href="/dashboard">Dashboard</Link></li>
                    <li><Link href="/contatos">Contatos</Link></li>
                </ul>
            </nav>
        </header>
    );
}