import { Router } from 'express';
import { KeepSercice } from '../service/service.js';

const router = Router();

const keepService = new KeepSercice()

router.post('/', (req, res) => {
    const keep = keepService.createKeep(req.body)
    res.status(201).json(keep)
})

export const keepRouter = router;
