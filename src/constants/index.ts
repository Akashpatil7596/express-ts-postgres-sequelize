import { UserRoles } from '@enums';

export const UserRoleSlugs: Record<UserRoles, string> = {
    [UserRoles.CONSTRUCTION_ADMIN]: 'CA',
    [UserRoles.JOB_POSTER]: 'JP',
    [UserRoles.OPERATOR_ADMIN]: 'OA',
    [UserRoles.JOB_ACCEPTER]: 'JA',
    [UserRoles.DRIVER]: 'DR',
    [UserRoles.SUPER_ADMIN]: 'SA',
};

export const JWT_CONFIG = {
    SECRET: process.env.JWT_SECRET || 'your-secret-key',
};

export const UPLOAD_DIRS = {
    USER: {
        PROFILE: '/uploads/users/profile/',
    },
    COMPANY: {
        LOGO: '/uploads/company/logo/',
    },
    ADMIN: {
        AUDIT_LOGS: '/uploads/audit_logs/files/',
    },
    AGREEMENT: {
        AGREEMENT: 'uploads/agreement/files',
    },
    TRUCK_TYPE: {
        IMAGES: '/uploads/truck_type/images',
    },
};
