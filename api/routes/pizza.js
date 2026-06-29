import express from 'express';
import { getAll, getById } from '../controllers/pizzaController.js';

const router = express.Router();

// GET /api/pizza
router.get('/', getAll);

// GET /api/pizzas/:id
router.get('/:id', getById);

export default router;