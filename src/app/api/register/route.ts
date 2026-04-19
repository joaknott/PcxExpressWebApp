import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

export async function POST(req: Request) {
  const { email, password, nombre } = await req.json()

  if (!email || !password) {
    return NextResponse.json({ error: "Email y contraseña requeridos" }, { status: 400 })
  }

  const existente = await prisma.usuario.findUnique({ where: { email } })
  if (existente) {
    return NextResponse.json({ error: "El usuario ya existe" }, { status: 400 })
  }

  const contrasenaHasheada = await bcrypt.hash(password, 10)

  const usuario = await prisma.usuario.create({
    data: { email, contrasena: contrasenaHasheada, nombre },
  })

  return NextResponse.json({ message: "Usuario creado", usuarioId: usuario.id })
}