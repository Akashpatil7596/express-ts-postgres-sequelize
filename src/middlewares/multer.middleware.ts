import path from 'path';
import fs from 'fs';

import multer from 'multer';

const storage = multer.diskStorage({
    destination(req, file, cb) {
        let uploadPath;

        switch (file.fieldname) {
            case 'company_logo':
                uploadPath = path.join(process.cwd(), 'uploads', 'company', 'logos');
                break;
            case 'truck_type_images':
                uploadPath = path.join(process.cwd(), 'uploads', 'truck_type', 'images');
                break;
            case 'chat':
                uploadPath = path.join(process.cwd(), 'uploads', 'chat', 'files');
                break;
            case 'audit_trail':
                uploadPath = path.join(process.cwd(), 'uploads', 'audit_logs', 'files');
                break;
            case 'agreement':
                uploadPath = path.join(process.cwd(), 'uploads', 'agreement', 'files');
                break;
            case 'form_file':
                uploadPath = path.join(process.cwd(), 'uploads', 'forms');
                break;
            default:
                uploadPath = path.join(process.cwd(), 'uploads', 'others');
        }

        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }

        cb(null, uploadPath);
    },
    filename(req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        if (file.fieldname === 'agreement') {
            cb(null, file.fieldname + '-' + file.originalname.split('.')[0] + '-' + uniqueSuffix + ext);
        } else {
            cb(null, file.fieldname + '-' + uniqueSuffix + ext);
        }
    },
});

export const uploadFile = multer({ storage });
export default uploadFile;
