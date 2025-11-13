// src/controllers/resourceController.ts

import { Request, Response } from 'express';
import { AppDataSource } from '../data/dataSource';
import { CreateResourceDto, UpdateResourceDto, Resource } from '../models/Resource';

const resourceRepository = AppDataSource.getRepository(Resource);

export const createResource = async (req: Request<{}, {}, CreateResourceDto>, res: Response) => {
    try {
        const { name, description } = req.body;

        if (!name || !description) {
            return res.status(400).json({ message: 'Name and Description is required.' });
        }

        // Tạo Entity mới và lưu vào DB
        const newResource = resourceRepository.create({ name, description });
        await resourceRepository.save(newResource);

        return res.status(200).json(newResource);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// 2. LIST Resources with Basic Filter (GET /api/resources?search=...)
export const listResources = async (req: Request<{}, {}, {}, { search?: string }>, res: Response) => {
    try {
        const { search } = req.query;

        let query = resourceRepository.createQueryBuilder('resource');

        if (search) {
            query = query.where(
                'LOWER(resource.name) LIKE LOWER(:search) OR LOWER(resource.description) LIKE LOWER(:search)',
                { search: `%${search}%` }
            );
        }

        const resources = await query.getMany();
        return res.status(200).json(resources);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// 3. GET Resource Details (GET /api/resources/:id)
export const getResourceDetails = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;

        // Tìm theo id
        const resource = await resourceRepository.findOneBy({ id });

        if (!resource) {
            return res.status(404).json({ message: 'No found' });
        }

        return res.status(200).json(resource);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// 4. UPDATE Resource (PUT /api/resources/:id)
export const updateResource = async (req: Request<{ id: string }, {}, UpdateResourceDto>, res: Response) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const resource = await resourceRepository.findOneBy({ id });

        if (!resource) {
            return res.status(404).json({ message: 'No found' });
        }

        if (name !== undefined) resource.name = name;
        if (description !== undefined) resource.description = description;
        await resourceRepository.save(resource);

        return res.status(200).json(resource);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// 5. DELETE Resource (DELETE /api/resources/:id)
export const deleteResource = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;

        // Xóa tài nguyên theo ID
        const deleteResult = await resourceRepository.delete(id);

        if (deleteResult.affected === 0) {
            return res.status(404).json({ message: 'No found' });
        }

        return res.status(200).send();
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};