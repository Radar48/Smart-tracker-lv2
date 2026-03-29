const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

// Signup
router.post('/signup', async (req,res)=>{
    const { name,email,password,role } = req.body;
    try{
        const existing = await User.findOne({email});
        if(existing) return res.status(400).json({message:'Email already exists'});
        const user = await User.create({name,email,password,role});
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'});
        res.json({user:{name:user.name,email:user.email,role:user.role}, token});
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

// Login
router.post('/login', async (req,res)=>{
    const {email,password} = req.body;
    try{
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message:'Invalid credentials'});
        const isMatch = await user.matchPassword(password);
        if(!isMatch) return res.status(400).json({message:'Invalid credentials'});
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'});
        res.json({user:{name:user.name,email:user.email,role:user.role}, token});
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

// protected route
router.get('/profile', protect, (req,res)=>{
    res.json({user:req.user});
});

// admin-only route
router.get('/admin', protect, authorize('admin'), (req,res)=>{
    res.json({message:'Welcome Admin'});
});

module.exports = router;