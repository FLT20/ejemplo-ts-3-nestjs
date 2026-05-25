import { signToken } from '../middleware/jwt';

export class AuthController {
  static async login(username: string, password: string) {
    if (username === 'usuario' && password === '12345') {
      const token = await signToken({ username, role: 'admin' });
      return { token, user: { name: 'Admin FLT', username: 'usuario' } };
    }
    return null;
  }
}
