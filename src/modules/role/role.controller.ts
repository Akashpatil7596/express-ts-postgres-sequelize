import { Request, Response } from 'express';
import { roleService } from '@modules/role';

class RoleController {
    async getRoles(_req: Request, res: Response) {
        const roles = await roleService.getRoles();
        res.json(roles);
    }
}

export default new RoleController();
