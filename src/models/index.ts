import User from '@models/user.model';
import Role from '@models/roles.model';
import sequelize from '@database/db';

const models = {
    Role,
    User,
};

Role.associate(models);
User.associate(models);

export { sequelize, Role, User };
