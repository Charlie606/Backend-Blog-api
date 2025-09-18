export class JwtPayload {
    sub: string;
    email: string;
    role: 'ADMIN' | 'USER'
}