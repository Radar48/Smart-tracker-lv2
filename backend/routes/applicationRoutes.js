const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const { protect } = require('../middleware/authMiddleware');

// GET applications
router.get('/', protect, async (req, res) => {
    try {
        let apps;

        if (req.user.role === 'admin') {
            apps = await Application.find().populate('user', 'name email');
        } else if(req.user.role === 'company') {
        // Company sees applications submitted to their company
            apps = await Application.find({ company: req.user.name }).populate('user', 'name email');
        } else {
        // Normal user sees their own applications
            apps = await Application.find({ user: req.user._id }).sort({ createdAt: -1 });
        }

        res.json(apps);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST new application (user only)
router.post('/', protect, async (req, res) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({ message: 'Only users can create applications' });
        }

        const { title, company, status } = req.body;
        const app = new Application({ title, company, status, user: req.user._id });
        await app.save();
        res.json(app);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// PUT update application status
router.put('/:id', protect, async (req, res) => {
    try {
        const { status } = req.body;
        const app = await Application.findById(req.params.id);

        if (!app) return res.status(404).json({ message: 'Application not found' });

        // Admin can update any, user can update their own
        if (req.user.role !== 'admin' && app.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        app.status = status;
        await app.save();
        res.json(app);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE application
router.delete('/:id', protect, async (req, res) => {
    try {
        const app = await Application.findById(req.params.id);

        if (!app) return res.status(404).json({ message: 'Application not found' });

        // Admin can delete any, user can delete their own
        if (req.user.role !== 'admin' && app.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await app.deleteOne();
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;