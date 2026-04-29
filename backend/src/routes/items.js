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
    const { name, rollNumber = '', course = '', email = '', description = '' } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Item name is required' });
    }

    const item = await Item.create({
      name: name.trim(),
      rollNumber: rollNumber.trim(),
      course: course.trim(),
      email: email.trim(),
      description: description.trim()
    });

    return res.status(201).json({ data: item });
  } catch (error) {
    return next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { name, rollNumber = '', course = '', email = '', description = '' } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Item name is required' });
    }

    const item = await Item.findByIdAndUpdate(
      req.params.id,
      {
        name: name.trim(),
        rollNumber: rollNumber.trim(),
        course: course.trim(),
        email: email.trim(),
        description: description.trim()
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.json({ data: item });
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.json({ data: item });
  } catch (error) {
    return next(error);
  }
});

export default router;
