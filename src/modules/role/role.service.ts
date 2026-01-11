import { roleRepository } from '@/modules/role';


class RoleService {
    async getRoles() {
        return await roleRepository.findAllWithPagination({ page: 1, limit: 10 });
    }

    async findOneBySlug(slug: string) {
        return await roleRepository.findOne({
            where: {
                slug,
            },
        });
    }
}

export default new RoleService();
