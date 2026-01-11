import { userRepository } from '@modules/user';
import { User } from '@models';

class UserService {
    async createUser(data: Partial<User>, _, transaction) {
        return await userRepository.create(data, {}, transaction);
    }
}

export default new UserService();
