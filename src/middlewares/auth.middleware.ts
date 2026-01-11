import { NextFunction, Request, Response } from 'express';
import { errorResponse } from '@utils/responseHandler';
import logger from '@utils/logger';
import jwtUtils from '@utils/jwt';
import { authRepository } from '@modules/auth';
import { Role, User } from '@models';
import { UserRoles } from '@enums';
import { UserRoleSlugs } from '@constants';

export const verifyAdminHelper = async (req: Request, res: Response) => {
    const { id } = (req as { user?: Partial<User> }).user as Partial<User>;

    if (!id) {
        return errorResponse(res, 'User ID is required', 400);
    }

    const admin = await authRepository.findOne({
        where: {
            id,
        },
        include: [
            {
                model: Role,
                as: 'role',
                where: { slug: UserRoleSlugs[UserRoles.SUPER_ADMIN] },
            },
        ],
    });

    if (!admin) {
        return errorResponse(res, 'Admin not found', 404);
    }
};

export const verifyJWTTokenHelper = (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return errorResponse(res, 'Access token is required', 401);
        }

        const token = authHeader.substring(7);

        const decoded = jwtUtils.verifyJWTToken(token);

        (req as { user?: Partial<User> }).user = {
            id: decoded.id,
            email: decoded.email,
            role_id: decoded.role_id,
        };

        return req;
    } catch (error) {
        logger.error('JWT verification failed:', error as Error);

        throw new Error((error as Error)?.message || 'Invalid or expired token');
    }
};

export const verifyJWTToken = (req: Request, res: Response, next: NextFunction) => {
    try {
        const isValid = verifyJWTTokenHelper(req, res);

        if (!isValid) {
            return;
        }
        return next();
    } catch (error) {
        logger.error('JWT verification failed:', error as Error);
        return errorResponse(res, 'Invalid or expired token', 401);
    }
};

export const authAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await verifyJWTTokenHelper(req, res);
        await verifyAdminHelper(req, res);
        return next();
    } catch (error) {
        logger.error('Admin verification failed:', error as Error);
        return errorResponse(res, 'Admin verification failed', 401);
    }
};

export default { verifyJWTToken };
