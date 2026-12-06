'use client'
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { map } from "zod"

type TemasFavoritos = {
    id: String
    nome: String

}

type TemasEvitar = {
    id: String
    nome: String

}




type Crianca = {
    id: String
    nome: String
    idade: String
    paginas: Number
    usuarioid: String
    temas_favoritos: TemasFavoritos[]
    temas_evitar: TemasEvitar[]
}

export type Usuario = {
    id: string,
    email: string,
    nome: string,
    historias_salvas: number,
    historias_geradas: number
    crianca: Crianca[]
}

export default function PainelCriancas() {
    const [usuario, setUsuario] = useState<Usuario | null>(null);

    useEffect(() => {
        async function carregarPerfil() {
            try {
                const response = await fetch('/api/usuario', {
                    method: "GET"

                });
                if (response.status === 200) {
                    const dados = await response.json();
                    setUsuario(dados.usuario);
                    console.log(dados.usuario)
                }
            } catch (error) {
                toast.error("Erro ao carregar perfil !")
            }
        }

        carregarPerfil();
    }, []);
    return (
        <div className=" flex flex-col border-b border-[#293e35] bg-[#293e35] rounded-2xl p-4 gap-4">
            <h1 className="text-xl font-serif tracking-tight  text-[#c1764e]">Boa vindo , {usuario?.nome}</h1>
            <h1 className="text-4xl font-serif font-extrabold tracking-tight  text-white ">Que história vamos<br /> criar hoje ?</h1>
            <p className="text-lg font-serif text-[#e0e0e0]">Escolha para quem é a história e deixe a IA cuidar do resto!</p>
            <div className="felx flex-row gap-4">
                <p className="font-serif text-[#e0e0e0]">Crie uma história para : {
                    usuario?.crianca.length === 0 ? "Nenhuma criança cadastrada" :
                        usuario?.crianca.map((crianca, index) => (
                            <span key={index} className="">
                                {+ crianca!.nome} {crianca.idade} anos
                            </span>
                        ))
                }</p>
            </div>
            <button className=" cursor-pointer rounded-2xl text-[#233a32] bg-white p-4  font-serif">
                + Adicionar criança
            </button>
        </div>

    )
}