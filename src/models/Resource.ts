// src/models/Resource.ts

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// Định nghĩa Entity, ánh xạ đến một bảng trong database
@Entity('resources') // Tên bảng trong DB là 'resources'
export class Resource {
    @PrimaryGeneratedColumn('uuid') // Khóa chính, tự động tạo UUID
    id!: string;

    @Column()
    name!: string;

    @Column()
    description!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}

export interface CreateResourceDto {
    name: string;
    description: string;
}

export interface UpdateResourceDto {
    name?: string;
    description?: string;
}