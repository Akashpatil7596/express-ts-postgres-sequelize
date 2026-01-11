import Role from '@models/roles.model';
import { BaseRepository } from '@core/repository/base.repository';

class RoleRepository extends BaseRepository<Role> {
    constructor() {
        super(Role);
    }
}

export default new RoleRepository();
