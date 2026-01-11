import { BaseRoute } from '@core/routes/base.routes';

export default class UserRouter extends BaseRoute {
    constructor() {
        super('/user');
    }

    protected initializeRoutes(): void {}
}
