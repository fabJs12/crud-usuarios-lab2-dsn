import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

// Le indicamos a TypeScript que params ahora es una Promesa
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        // ¡El secreto está aquí! Esperamos a que los parámetros estén listos
        const resolvedParams = await params; 
        const body = await request.json();
        
        const usuarioActualizado = await prisma.usuario.update({
            where: { id: parseInt(resolvedParams.id) },
            data: { nombre: body.nombre, rol: body.rol }
        });
        return NextResponse.json(usuarioActualizado);
    } catch (error) {
        console.error("Error en PUT:", error);
        return NextResponse.json({ error: "Error al actualizar" }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        // También esperamos los parámetros aquí para que no falle al borrar
        const resolvedParams = await params;
        
        await prisma.usuario.delete({
            where: { id: parseInt(resolvedParams.id) }
        });
        return NextResponse.json({ mensaje: "Usuario eliminado" });
    } catch (error) {
        console.error("Error en DELETE:", error);
        return NextResponse.json({ error: "Error al eliminar" }, { status: 500 });
    }
}