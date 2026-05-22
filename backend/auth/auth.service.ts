import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  // Credenciales exactas que pediste
  private readonly validUser = "usuario";
  private readonly validPassword = "12345";

  async login(credentials: any) {
    const { username, password } = credentials;

    if (username === this.validUser && password === this.validPassword) {
      return {
        access_token: 'TOKEN_JWT_TIENDA_FLT_SECRET',
        user: { name: "Admin FLT", username: "usuario" }
      };
    }
    throw new UnauthorizedException('Usuario o contraseña incorrectos');
  }
}
