import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/prisma/prima"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { cookies } from 'next/headers';


export async function POST(request: NextRequest) {
    const body = await request.json()
    const { nome, email, senha } = body

    if (!nome || !email || !senha || !email.includes("@")) {
        return NextResponse.json({ "mensagem": "Dados inválidos" }, { status: 400 })
    }
    const usuario_existente = await prisma.usuario.findUnique({ where: { email: email } })
    if (usuario_existente) {
        return NextResponse.json({ mensagem: "Usuário já existe" }, { status: 400 })
    }
    const salt = 10
    const hashSenha = await bcrypt.hash(senha, salt)

    const usuario = await prisma.usuario.create({ data: { nome, email, senha: hashSenha, plano: "GRATIS" } })
    if (!usuario) {
        return NextResponse.json({ mensagem: "Erro ao criar usuário" }, { status: 500 })
    }
    const token_payload = {
        id: usuario.id,
        email: usuario.email,
        nome: usuario.nome,
        plano: usuario.plano,
        historias_salvas: usuario.historias_salvas,
        historias_geradas: usuario.historias_geradas,
    }
    const token = jwt.sign(token_payload, process.env.SEGREDO_JWT as string, { expiresIn: "1h" })
    const cookie = await cookies()
    cookie.set('cookie', token, {
        httpOnly: true,
        secure: process.env.SEGREDO_JWT === 'production',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
    })

    return NextResponse.json({ mensagem: "Usuário criado com sucesso" }, { status: 201 })
}