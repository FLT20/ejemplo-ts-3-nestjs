export declare class AuthController {
    static login(username: string, password: string): Promise<{
        token: any;
        user: {
            name: string;
            username: string;
        };
    }>;
}
