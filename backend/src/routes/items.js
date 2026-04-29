import express from 'express';
import { Item } from '../models/Item.js';

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json({ data: items });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, description = '' } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Item name is required' });
    }

    const item = await Item.create({
      name: name.trim(),
      description: description.trim()
    });

    return res.status(201).json({ data: item });
  } catch (error) {
    return next(error);
  }
});

export default router;

