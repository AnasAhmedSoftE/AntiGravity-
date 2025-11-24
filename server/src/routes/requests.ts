import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const prisma = new PrismaClient();

// Public: Create a new request
router.post('/', async (req, res) => {
    const { coupleNames, weddingDate, location, submittedByEmail, details } = req.body;
    try {
        const request = await prisma.weddingRequest.create({
            data: {
                coupleNames,
                weddingDate: new Date(weddingDate),
                location,
                submittedByEmail,
                details,
            },
        });
        res.status(201).json(request);
    } catch (error) {
        res.status(500).json({ message: 'Error creating request' });
    }
});

// Public: Get all APPROVED requests
router.get('/approved', async (req, res) => {
    try {
        const requests = await prisma.weddingRequest.findMany({
            where: { status: 'APPROVED' },
            orderBy: { weddingDate: 'asc' },
        });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching requests' });
    }
});

// Admin: Get ALL requests (Protected)
router.get('/all', authenticateToken, async (req, res) => {
    try {
        const requests = await prisma.weddingRequest.findMany({
            orderBy: { createdAt: 'desc' },
        });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching requests' });
    }
});

// Admin: Update status (Protected)
router.patch('/:id/status', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    try {
        const request = await prisma.weddingRequest.update({
            where: { id: parseInt(id) },
            data: { status },
        });
        res.json(request);
    } catch (error) {
        res.status(500).json({ message: 'Error updating status' });
    }
});

export default router;
