import { User } from '@models';
import { BaseRepository } from '@core/repository/base.repository';

class AuthRepository extends BaseRepository<User> {
    constructor() {
        super(User);
    }
}

export default new AuthRepository();
