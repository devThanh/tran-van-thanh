// src/server.ts

import 'reflect-metadata'; // Bắt buộc phải import đầu tiên
import express, { Request, Response } from 'express';
import { AppDataSource } from './data/dataSource'; // Import cấu hình DB
import resourceRoutes from './routes/resourceRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

// Khởi tạo database và khởi động server
AppDataSource.initialize()
    .then(() => {
        console.log('Data Source đã được khởi tạo thành công!');

        // Middleware
        app.use(express.json());

        // Home Route
        app.get('/', (req: Request, res: Response) => {
            res.send('CRUD API Service with TypeORM Running!');
        });

        // API Routes
        app.use('/api/resources', resourceRoutes);

        // Khởi động server
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => console.error('Lỗi khi khởi tạo Data Source:', error));