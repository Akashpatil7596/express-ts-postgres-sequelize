'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('roles', {
            id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.literal('gen_random_uuid()'),
                primaryKey: true,
                allowNull: false,
            },
            name: {
                type: Sequelize.ENUM('super_admin', 'construction_admin', 'job_poster', 'operator_admin', 'job_accepter', 'driver'),
                allowNull: false,
                unique: true,
                comment: 'Role name (e.g., Construction Admin, Job Poster, Operator Admin, Job Accepter, Driver, Super Admin)',
            },
            slug: {
                type: Sequelize.CHAR(2),
                allowNull: false,
                unique: true,
            },
            created_at: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
            },
            updated_at: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
            },
            deleted_at: {
                allowNull: true,
                type: Sequelize.DATE,
            },
        });

        await queryInterface.addIndex('roles', ['slug']);
    },

    async down(queryInterface) {
        await queryInterface.dropTable('roles');

        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_roles_name";');
    },
};
