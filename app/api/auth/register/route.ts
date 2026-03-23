import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    try {
    // 1. Recibimos el JSON que nos manda el frontend
    const body = await request.json();
    const { email, password } = body;

    // 2. Validación básica
    if (!email || !password) {
      return NextResponse.json(
        { message: "El correo y la contraseña son obligatorios" },
        { status: 400 }
      );
    }

    // 3. Verificamos si el usuario ya existe en Prisma
    const usuarioExistente = await prisma.user.findUnique({
      where: { email: email }
    });

    if (usuarioExistente) {
      return NextResponse.json(
        { message: "Este correo ya está registrado" },
        { status: 400 }
      );
    }

    // 4. Encriptamos la contraseña (el '10' es el nivel de seguridad)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Guardamos el nuevo usuario en la base de datos
    const nuevoUsuario = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        // Si tu modelo de Prisma requiere otros campos obligatorios, ponlos aquí
      }
    });

    // 6. Respondemos que todo salió perfecto
    return NextResponse.json(
      { message: "Usuario creado exitosamente", user: nuevoUsuario.email },
      { status: 201 }
    );

  } catch (error) {
    console.error("Error en el registro:", error);
    return NextResponse.json(
      { message: "Ocurrió un error en el servidor" },
      { status: 500 }
    );
  }
}