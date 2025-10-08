'use client'

import { useState } from "react";

export function Button() {
    const [nome, setNome] = useState("maycon");

    function handleChangeName() {
        setNome("Henrique");
    }
   
    return (
        <div>
            <button onClick={handleChangeName} className="px-4 py-2 bg-blue-500 text-white rounded">Alterar Nome</button>
            <br />
            <h3 className="mt-2 text-lg font-medium">Nome: {nome}</h3>
        </div>
    );
}