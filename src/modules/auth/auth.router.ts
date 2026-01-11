import { authController } from '@modules/auth';
import { resetPasswordDto } from '@modules/auth';
import { validationMiddleware } from '@middlewares/validation.middleware';
import asyncHandler from '@helper/async-handler.helper';
import { BaseRoute } from '@core/routes/base.routes';
import uploadFile from '@middlewares/multer.middleware';

export default class AuthRouter extends BaseRoute {
    constructor() {
        super('/auth');
    }

    protected initializeRoutes(): void {
        this.router.post(
            '/login',
            uploadFile.fields([
                { name: 'fleetImages', maxCount: 4 },
                { name: 'truckTypeDocuments', maxCount: 10 },
                { name: 'operatorRequirements', maxCount: 10 },
                { name: 'vehicleRegistrationCertificate', maxCount: 1 },
                { name: 'publicLiabilityInsurance', maxCount: 1 },
                { name: 'maintenanceRecords', maxCount: 1 },
                { name: 'truckInsurance', maxCount: 1 },
                { name: 'motorVehicleRegistrationCertificate', maxCount: 1 },
                { name: 'vehicleInsuranceDocument', maxCount: 1 },
                { name: 'swmsDocument', maxCount: 1 },
            ]),
            asyncHandler(authController.login),
        );

        this.router.post('/validate-token', asyncHandler(authController.validateToken));

        this.router.post('/reset-password', validationMiddleware(resetPasswordDto), asyncHandler(authController.resetPassword));
    }
}
