import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET() {
    try {
        const usuarios = await prisma.usuario.findMany({ orderBy: { id: 'asc' } });
        return NextResponse.json(usuarios);
    } catch (error) {
        return NextResponse.json({ error: "Error al obtener usuarios" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const nuevoUsuario = await prisma.usuario.create({
            data: { nombre: body.nombre, rol: body.rol }
        });
        return NextResponse.json(nuevoUsuario, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear usuario" }, { status: 500 });
    }
}