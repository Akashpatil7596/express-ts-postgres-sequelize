import { Transaction } from 'sequelize';
import { Role, User } from '@models';

import { authRepository } from '@/modules/auth';

class AuthService {
    async getUserByEmail(email: string) {
        return await authRepository.findOne({
            where: { email },
            attributes: ['id', 'email', 'password'],
            include: [{ model: Role, as: 'role', attributes: ['name', 'slug'] }],
        });
    }

    async getUserById(id: string) {
        return await authRepository.findOne({ where: { id } });
    }

    async updateUser(id: string, data: Partial<User>, transaction?: Transaction) {
        return await authRepository.update(data, { where: { id }, transaction }, transaction);
    }
}

export default new AuthService();
