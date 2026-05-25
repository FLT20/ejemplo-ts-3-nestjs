export declare class AuthService {
    private readonly validUser;
    private readonly validPassword;
    login(credentials: any): Promise<{
        access_token: string;
        user: {
            name: string;
            username: string;
        };
    }>;
}
