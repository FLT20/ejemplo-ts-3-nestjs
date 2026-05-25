import { NextResponse } from 'next/server';
import { ProductController } from '@/backend/controllers/productController';
import { verifyToken } from '@/backend/middleware/jwt';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { message: 'Debes estar logueado para ver los productos (JWT Guard)' },
      { status: 401 }
    );
  }

  const token = authHeader.split(' ')[1];
  const payload = await verifyToken(token);

  if (!payload) {
    return NextResponse.json(
      { message: 'Token inválido o expirado' },
      { status: 401 }
    );
  }

  const products = await ProductController.getAllProducts();
  return NextResponse.json(products);
}
