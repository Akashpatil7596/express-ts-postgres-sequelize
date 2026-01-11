import { User } from '@models';
import { BaseRepository } from '@core/repository/base.repository';

class UserRepository extends BaseRepository<User> {
    constructor() {
        super(User);
    }
}

export default new UserRepository();
