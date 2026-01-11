import { roleController } from '@modules/role';
import asyncHandler from '@helper/async-handler.helper';
import { BaseRoute } from '@core/routes/base.routes';

export default class RoleRouter extends BaseRoute {
    constructor() {
        super('/role');
    }

    protected initializeRoutes(): void {
        this.router.get('/', asyncHandler(roleController.getRoles));
    }
}
