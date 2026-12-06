'use client'
import { Dispatch, SetStateAction, useState } from "react";
import { X, EyeOff, Eye, Loader } from "lucide-react"
import { cadastroSchema, loginSchema } from "../zod/zod"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm as useRHForm } from "react-hook-form";
import { useRouter } from 'next/navigation';

import { toast } from "sonner"
type AbaAtiva = {
    setAbativa: Dispatch<SetStateAction<boolean>>
}

type CadastroFormData = z.infer<typeof cadastroSchema>;
type LoginFormData = z.infer<typeof loginSchema>;

export default function Cadastro({ setAbativa }: AbaAtiva) {
    const [versenha, setVerSenha] = useState<boolean>(false)
    const [carregando, setCarregando] = useState<boolean>(false)
    const [loginAtivo, setLoginAtivo] = useState<boolean>(false)
    const rota = useRouter()
    type FormValues = {
        nome?: string;
        email: string;
        senha: string;
    };
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useRHForm<FormValues>({
        resolver: zodResolver(loginAtivo ? loginSchema : cadastroSchema),
    });

    async function cadastro(data: FormValues) {
        try {
            setCarregando(true)
            const { email, nome, senha } = data
            const response = await fetch('/api/usuario/cadastro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, nome, senha }),
            })
            if (response.status === 201) {
                toast.success("Usuário criado com sucesso")
                rota.push("/home")
            }
        } catch (error) {

            toast.error("Erro ao cadastrar usuário")
        } finally {
            setCarregando(false)
        }
    }
    async function login(data: FormValues) {
        try {
            setCarregando(true)
            const { email, senha } = data
            const response = await fetch("/api/usuario/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, senha })
            })
            if (response.status === 200) {
                toast.success("Login realizado com sucesso")
                rota.push("/home")
            } else {
                toast.error("Email ou senha incorretos !")
            }
        } catch (erro) {
            toast.error("Erro ao realizar login !")
        } finally {
            setCarregando(false)
        }
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="flex w-full max-w-md flex-col justify-center gap-5 rounded-2xl bg-amber-50 p-5 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="titulo-cadastro">
                <div className=" relative w-full flex flex-row items-center justify-center">
                    <h1 id="titulo-cadastro" className="font-serif text-xl font-semibold leading-[1.08] tracking-tight text-[#233a32]  justify-center">
                        {loginAtivo ? "Bem-vindo de volta !" : "Comece sua história"}
                    </h1>
                    <button type="button" aria-label="Fechar cadastro" className="shrink-0 absolute right-0 cursor-pointer rounded-full p-1 transition hover:bg-[#e9e0c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286b53] justify-end flex " onClick={() => setAbativa(false)}>
                        <X className="h-6 w-6 text-[#233a32]" />
                    </button>
                </div>
                <form action="" className="flex flex-col gap-4 " onSubmit={loginAtivo ? handleSubmit(login) : handleSubmit(cadastro)}>

                    {loginAtivo ? null : (
                        <>
                            <label htmlFor="nome" className="font-serif font-semibold leading-[1.08] tracking-tight text-[#233a32]">Nome</label>
                            <input id="nome" type="text" autoComplete="name" placeholder="Digite seu nome" className="w-full rounded-2xl border border-[#dce8d9] bg-white/80 px-4 py-2 text-sm font-semibold text-[#47765f] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#286b53]"  {...register("nome")} />
                            {errors.nome && <p className="text-red-500 text-sm">{errors.nome.message}</p>}
                        </>
                    )}

                    <label htmlFor="email" className="font-serif font-semibold leading-[1.08] tracking-tight text-[#233a32]">Email</label>
                    <input id="email" type="email" autoComplete="email" placeholder="Digite seu email" className="w-full rounded-2xl border border-[#dce8d9] bg-white/80 px-4 py-2 text-sm font-semibold text-[#47765f] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#286b53]"  {...register("email")} />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

                    <label htmlFor="senha" className="font-serif font-semibold leading-[1.08] tracking-tight text-[#233a32]">Senha</label>
                    <div className="relative w-full">
                        <input
                            id="senha"
                            type={versenha ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="Digite sua senha"
                            className="w-full rounded-2xl border border-[#dce8d9] bg-white/80 py-2 pl-4 pr-12 text-sm font-semibold text-[#47765f] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#286b53]"
                            {...register("senha")}
                        />
                        {errors.senha && <p className="text-red-500 text-sm">{errors.senha.message}</p>}
                        <button
                            type="button"
                            aria-label={versenha ? "Ocultar senha" : "Mostrar senha"}
                            aria-pressed={versenha}
                            onClick={() => setVerSenha((valorAtual) => !valorAtual)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-2 text-[#47765f] transition hover:bg-[#edf1e8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#286b53]"
                        >
                            {versenha ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                        </button>
                    </div>
                    <button type="submit" className=" justify-center flex  items-center cursor-pointer bg-[#286b53] text-white py-2 px-4 rounded-2xl hover:bg-[#235a45] focus:outline-none focus:ring-2 focus:ring-[#286b53]" disabled={carregando} >
                        {carregando ? <Loader className=" justify-center flex  h-5 w-5 animate-spin " /> : loginAtivo ? "Fazer Login" : "Cadastrar"}
                    </button>
                    <p className=" flex text-sm text-[#47765f] justify-center gap-2">
                        {loginAtivo ? "Não tem uma conta?" : "Já tem uma conta?"}
                        <a href="#" className="text-[#286b53] hover:underline  cursor-poiter" onClick={() => setLoginAtivo(!loginAtivo)}>
                            {loginAtivo ? "Cadastrar" : "Faça login"}
                        </a>
                    </p>
                </form>
            </div>
        </div>
    );
}


