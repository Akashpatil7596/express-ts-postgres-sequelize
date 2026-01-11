import 'dotenv/config';
import path from 'path';
import http from 'http';
import fs from 'fs';

import express from 'express';
import cors from 'cors';
import { globalRateLimiter } from '@middlewares/rateLimiter.middleware';
import { globalErrorHandler } from '@middlewares/globalErrorHandler.middleware';
import { sequelize } from '@database/db';
import { BaseRoute } from '@core/routes/base.routes';

export default class App {
    public app: express.Application;
    public port: number;
    private server: http.Server | null = null;

    constructor(routes: BaseRoute[]) {
        this.app = express();
        this.port = Number(process.env.PORT) || 3000;

        this.initializeMiddlewares();
        this.initializeRoutes(routes);
        this.initializeErrorHandling(this.app);
    }

    private initializeMiddlewares(): void {
        this.app.use(
            cors({
                origin: '*',
                methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
                allowedHeaders: ['Content-Type', 'Authorization'],
                credentials: true,
            }),
        );

        this.app.use(globalRateLimiter);

        // const uploadsDir = path.join(__dirname, '..', 'uploads');

        // const subDirs = [path.join('users', 'profile')];

        // if (!fs.existsSync(uploadsDir)) {
        //     fs.mkdirSync(uploadsDir, { recursive: true });
        // }

        // subDirs.forEach(sub => {
        //     const subPath = path.join(uploadsDir, sub);
        //     if (!fs.existsSync(subPath)) {
        //         fs.mkdirSync(subPath, { recursive: true });
        //     }
        // });

        this.app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

        this.app.use(express.static(path.join(__dirname, '..', 'public')));

        this.app.use(express.json({ limit: '10mb' }));

        this.app.use(express.urlencoded({ limit: '10mb', extended: true }));
    }

    private initializeRoutes(routes: BaseRoute[]): void {
        routes.forEach(route => {
            this.app.use(`/api${route.path}`, route.router);
        });
    }

    public async listen(): Promise<void> {
        try {
            await sequelize.authenticate();
            console.log('✅ Database connection established successfully.');

            this.server = http.createServer(this.app);

            this.server.listen(this.port, () => {
                console.log(`🚀 Server running at http://localhost:${this.port}`);
            });
        } catch (error) {
            console.error('❌ Failed to start server:', error);
            process.exit(1);
        }
    }

    private initializeErrorHandling(app: express.Application): void {
        app.use(globalErrorHandler);
    }
}
