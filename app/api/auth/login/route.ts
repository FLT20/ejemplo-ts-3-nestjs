import { NextResponse } from 'next/server';
import { AuthController } from '@/backend/controllers/authController';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await AuthController.login(body.username, body.password);
    
    if (result) {
      return NextResponse.json(result);
    }
    
    return NextResponse.json(
      { message: 'Usuario o contraseña incorrectos' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}
