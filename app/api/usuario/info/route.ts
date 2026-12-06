import { NextResponse, NextRequest } from "next/server";
import jwt from "jsonwebtoken"
import { cookies } from 'next/headers';

export type Usuario = {
    id: string,
    email: string,
    nome: string,
    historias_salvas: number,
    historias_geradas: number
    plano: string
}
export async function GET(request: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get('cookie')?.value;


    if (!token) {

        return NextResponse.json({ mensagem: "Token não encontrado" }, { status: 400 })
    }
    const usuario: Usuario = jwt.decode(token) as Usuario;

    return NextResponse.json({ usuario: usuario }, { status: 200 })
}