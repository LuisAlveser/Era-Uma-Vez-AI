import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/prisma/prima"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { cookies } from 'next/headers';

export type Usuario = {
    id: string,
    email: string,
    nome: string,
    historias_salvas: number,
    historias_geradas: number
}
export async function GET(request: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get('cookie')?.value;


    if (!token) {

        return NextResponse.json({ mensagem: "Token não encontrado" }, { status: 400 })
    }
    const usuario: Usuario = jwt.decode(token) as Usuario;
    const usuario_banco = await prisma.usuario.findUnique({
        where: { id: usuario.id }, include: {
            crianca: true,
            senha: false,
            plano: false,


        },

    })
    console.log(usuario_banco)
    return NextResponse.json({ usuario: usuario_banco }, { status: 200 })

}