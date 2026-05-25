"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const jwt_1 = require("../middleware/jwt");
class AuthController {
    static async login(username, password) {
        if (username === 'usuario' && password === '12345') {
            const token = await (0, jwt_1.signToken)({ username, role: 'admin' });
            return { token, user: { name: 'Admin FLT', username: 'usuario' } };
        }
        return null;
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map