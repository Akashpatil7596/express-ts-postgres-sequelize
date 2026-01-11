import { Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import { User } from '@models';
import { UserRoles } from '@enums';
import { sequelize } from '@database/db';
import { UserRoleSlugs } from '@constants';

class Role extends Model<InferAttributes<Role>, InferCreationAttributes<Role>> {
    declare id: CreationOptional<string>;
    declare name: UserRoles;
    declare slug: (typeof UserRoleSlugs)[keyof typeof UserRoleSlugs];
    declare created_at: CreationOptional<Date>;
    declare updated_at: CreationOptional<Date>;
    declare deleted_at: CreationOptional<Date> | null;

    static associate(models: { User: typeof User }) {
        Role.hasMany(models.User, { foreignKey: 'role_id', as: 'users' });
    }
}

Role.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.ENUM(...Object.values(UserRoles)),
            allowNull: false,
            unique: true,
            comment: 'Role name (e.g., Construction Admin, Job Poster, Operator Admin, Job Accepter, Driver, Super Admin)',
        },
        slug: {
            type: DataTypes.CHAR(2),
            allowNull: false,
            unique: true,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        deleted_at: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    },
    {
        sequelize,
        modelName: 'Role',
        tableName: 'roles',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        defaultScope: {
            attributes: {
                exclude: ['created_at', 'updated_at', 'deleted_at'],
            },
        },
    },
);

export default Role;
