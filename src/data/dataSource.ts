import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Resource } from '../models/Resource';

export const AppDataSource = new DataSource({
    type: 'mysql', // Loại database
    driver: require('mysql2'),
    host: 'localhost',
    port: 3306,
    username: 'root', // Thay thế bằng user của bạn
    password: 'new_password', // Thay thế bằng password của bạn
    database: 'challenge', // Thay thế bằng tên database của bạn
    synchronize: true, // Tự động tạo schema DB dựa trên Entity (CHỈ DÙNG TRONG DEV!)
    logging: false, // Bật/Tắt logging truy vấn SQL
    entities: [Resource], // Danh sách các Entity (Model)
    subscribers: [],
    migrations: [],
});