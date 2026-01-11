import { compareSync, hashSync } from 'bcrypt';

class BcryptHelper {
    saltRounds: number = 10;

    hashPassword(password: string): string {
        return hashSync(password, this.saltRounds);
    }

    comparePassword(password: string, hash: string): boolean {
        return compareSync(password, hash);
    }
}

export default new BcryptHelper();
