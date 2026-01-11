import jwt, { SignOptions } from 'jsonwebtoken';
import { User } from '@models';
import { JWT_CONFIG } from '@constants';

type ExpiresIn = SignOptions['expiresIn'];

interface IJWTUtils {
    createJWTToken(payload: Partial<User>, expiresIn?: ExpiresIn): string;
    verifyJWTToken(token: string): Partial<User>;
}

class JWTUtils implements IJWTUtils {
    private JWT_SECRET: string;

    constructor() {
        this.JWT_SECRET = JWT_CONFIG.SECRET;
    }

    createJWTToken(payload: Partial<User>, expiresIn: ExpiresIn = '24h'): string {
        const options: SignOptions = { expiresIn };
        return jwt.sign(payload, this.JWT_SECRET, options);
    }

    verifyJWTToken(token: string): Partial<User> {
        return jwt.verify(token, this.JWT_SECRET) as Partial<User>;
    }
}

export default new JWTUtils();

// export const verifyJWTToken = (token: string): AuthTokenPayload => {
//     return jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
// };

// export const decodeJWTToken = (token: string): AuthTokenPayload => {
//     return jwt.decode(token) as AuthTokenPayload;
// };

// export function generateInviteToken(roomId: string, role: UserRoleSlugType, userId: string) {
//     return jwt.sign({ roomId, role, userId }, JWT_SECRET, { expiresIn: '2h' });
// }

// export function verifyInviteToken(token: string) {
//     return jwt.verify(token, JWT_SECRET) as InvitePayload;
// }
