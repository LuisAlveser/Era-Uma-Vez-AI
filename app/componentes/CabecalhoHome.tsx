'use client'

import { useEffect, useState } from 'react';
import { Usuario } from "@/app/api/usuario/info/route"
import { toast } from 'sonner';
import { UserCircle2, Book, BookCheck } from "lucide-react"
export default function CabecalhoHome() {

    const [usuario, setUsuario] = useState<Usuario | null>(null);
    console.log(usuario?.plano)
    useEffect(() => {
        async function carregarPerfil() {
            try {
                const response = await fetch('/api/usuario/info', {
                    method: "GET"

                });
                if (response.status === 200) {
                    const dados = await response.json();
                    setUsuario(dados.usuario);
                }
            } catch (error) {
                toast.error("Erro ao carregar perfil !")
            }
        }

        carregarPerfil();
    }, []);
    return (
        <header className="border-b border-[#e9e5db] bg-[#fbf9f4]/90">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-4 sm:px-10 md:flex-row lg:px-12">
                <a
                    aria-label="Era uma vez AI - início"
                    className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#286b53]"
                    href="#inicio"
                >
                    <span
                        aria-hidden="true"
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e7eee0] text-xl"
                    >
                        📖
                    </span>
                    <span className="font-serif text-xl font-semibold tracking-tight text-[#293e35]">
                        Era uma vez <span className="text-[#c1764e]">AI</span>
                    </span>
                </a>

                <nav className="flex flex-row justify-center items-center gap-4">
                    <div className="flex flex-row justify-center items-center gap-2 ">
                        <div>
                            <UserCircle2 className="h-10 w-10 text-[#293e35] cursor-pointer" />
                        </div>
                        <h1 className="font-semibold tracking-tight text-[#293e35] cursor-pointer">{usuario?.nome}</h1>
                    </div>

                    <div className="flex flex-row justify-center items-center gap-2 ">
                        <div>
                            <Book className="h-10 w-10 text-[#293e35] cursor-pointer" />
                        </div>
                        <h1 className="font-semibold tracking-tight text-[#293e35] cursor-pointer">{usuario?.historias_geradas}</h1>
                    </div>

                    <div className="flex flex-row justify-center items-center gap-2 ">
                        <div>
                            <BookCheck className="h-10 w-10 text-[#293e35] cursor-pointer" />
                        </div>
                        <h1 className="font-semibold tracking-tight text-[#293e35] cursor-pointer ">{usuario?.historias_salvas}</h1>
                    </div>
                    <h1 className="font-semibold tracking-tight text-white cursor-pointer p-4 bg-[#286b53] rounded-2xl">
                        {usuario?.plano == "GRATIS" ? "Grátis" : usuario?.plano == "BASICO" ? "Básico" : "Pro"}
                    </h1>
                </nav>
            </div>

        </header>
    )
}