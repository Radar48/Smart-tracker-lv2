const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: String,
    company: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // who posted it
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);