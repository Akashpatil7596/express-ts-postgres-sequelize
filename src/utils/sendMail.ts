import * as path from 'path';

import 'dotenv/config';
import SMTPTransport from 'nodemailer/lib/smtp-transport';
import { Attachment } from 'nodemailer/lib/mailer';
import nodemailer from 'nodemailer';
import ejs from 'ejs';

import logger from './logger';

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST || 'localhost',
    port: process.env.MAIL_PORT || 587,
    secure: false,
    requireTLS: true,
    pool: true, // Enable connection pooling
    maxConnections: 5, // Limit simultaneous connections
    maxMessages: 100, // Max emails per connection
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD,
    },
} as SMTPTransport.Options);

export const sendMail = async ({
    to,
    subject,
    templateName,
    replacement = {},
    cc,
    bcc,
    attachments,
}: {
    to: string[];
    subject: string;
    templateName: string;
    replacement?: object;
    cc?: string[];
    bcc?: string[];
    attachments?: Attachment[];
}) => {
    const mail_from = 'TruckMatch';
    const filePath = path.join(__dirname, '../templates', `${templateName}.ejs`);

    const result = await ejs.renderFile(filePath, replacement);
    const mailOptions = {
        from: {
            name: mail_from,
            address: process.env.MAIL_FROM || '',
        },
        to: to.join(),
        subject,
        cc: (cc || []).join(),
        bcc: (bcc || []).join(),
        html: result,
        attachments,
    };

    try {
        await transporter.sendMail(mailOptions);
        logger.info('✉️ Mail Sent Successfully');
        return 'Email Sent Successful';
    } catch (error) {
        logger.error('❌ Send mail error', error);
        return 'Email Failed';
    }
};
