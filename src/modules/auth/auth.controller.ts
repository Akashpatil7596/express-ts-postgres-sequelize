import { Request, Response } from 'express';
import { successResponse } from '@utils/responseHandler';
import jwtUtils from '@utils/jwt';
import { authService } from '@modules/auth';
import { sequelize } from '@models';
import { HttpException } from '@helper/response/httpException';
import bcryptHelper from '@helper/bcrypt';

class AuthController {
    async login(req: Request, res: Response) {
        const { email, password } = req.body;

        const isExist = await authService.getUserByEmail(email);

        if (!isExist) {
            throw new HttpException(404, 'User not found');
        }

        const passwordMatch = bcryptHelper.comparePassword(password, isExist.password);

        if (!passwordMatch) {
            throw new HttpException(400, 'Invalid credentials');
        }

        const token = jwtUtils.createJWTToken({ id: isExist.id, email: isExist.email, role_id: isExist.role_id });

        const response = {
            ...JSON.parse(JSON.stringify(isExist)),
            token: token,
        };

        return successResponse(res, response, 'Login successful');
    }

    async validateToken(req: Request, res: Response) {
        const { token } = req.body;

        const payload = jwtUtils.verifyJWTToken(token);

        if (!payload || !payload.id || !payload.email || !payload.role_id) {
            throw new HttpException(400, 'Invalid token');
        }

        return successResponse(res, {}, 'Token is valid');
    }

    async resetPassword(req: Request, res: Response) {
        const { password, token } = req.body;

        const payload = jwtUtils.verifyJWTToken(token);

        if (!payload || !payload.id || !payload.email || !payload.role_id) {
            throw new HttpException(400, 'Invalid token');
        }

        const user = await authService.getUserById(payload.id);

        if (!user) {
            throw new HttpException(404, 'User not found');
        }

        const hashPassword = bcryptHelper.hashPassword(password);

        await sequelize.transaction(async transaction => {
            await authService.updateUser(user.id, { password: hashPassword }, transaction);
        });

        return successResponse(res, {}, 'Password reset successfully');
    }
}

export default new AuthController();
