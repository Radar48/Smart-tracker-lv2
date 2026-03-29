const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { protect } = require('../middleware/authMiddleware');

// GET all jobs (any logged-in user can see)
router.get('/', protect, async (req, res) => {
    try {
        const jobs = await Job.find().populate('user', 'name email role');
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST new job (company/admin only)
router.post('/', protect, async (req, res) => {
    try {
        if (req.user.role !== 'company' && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Only companies/admins can post jobs' });
        }

        const { title, company } = req.body;
        if (!title || !company) {
            return res.status(400).json({ message: 'Title and company are required' });
        }

        const job = new Job({ title, company, user: req.user._id });
        await job.save();
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// PUT update job (admin can edit any, company can edit their own)
router.put('/:id', protect, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        if (req.user.role !== 'admin' && job.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        job.title = req.body.title || job.title;
        job.company = req.body.company || job.company;
        await job.save();
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE job (admin can delete any, company can delete their own)
router.delete('/:id', protect, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        if (req.user.role !== 'admin' && job.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await job.deleteOne();
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;