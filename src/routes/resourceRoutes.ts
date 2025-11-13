// src/routes/resourceRoutes.ts

import { Router } from 'express';
import {
    createResource,
    listResources,
    getResourceDetails,
    updateResource,
    deleteResource
} from '../controller/resourceController';

const router = Router();

// CRUD Endpoints
router.post('/', createResource);           // CREATE
router.get('/', listResources);             // LIST (with filter)
router.get('/:id', getResourceDetails);     // GET Details
router.put('/:id', updateResource);         // UPDATE
router.delete('/:id', deleteResource);      // DELETE

export default router;