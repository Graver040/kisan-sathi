import express from 'express';
import Farmer from '../models/Farmer.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

// @desc    Register a new farmer
// @route   POST /api/farmers/register
router.post('/register', async (req, res) => {
  try {
    const { name, phone, state, district, pincode, village } = req.body;

    const farmerExists = await Farmer.findOne({ phone });

    if (farmerExists) {
      return res.status(400).json({ message: 'Farmer already exists with this phone number' });
    }

    const farmer = await Farmer.create({
      name,
      phone,
      state,
      district,
      pincode,
      village
    });

    if (farmer) {
      res.status(201).json({
        _id: farmer._id,
        name: farmer.name,
        phone: farmer.phone,
        state: farmer.state,
        district: farmer.district,
        pincode: farmer.pincode,
        village: farmer.village,
        token: jwt.sign({ id: farmer._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
      });
    } else {
      res.status(400).json({ message: 'Invalid farmer data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Login farmer
// @route   POST /api/farmers/login
router.post('/login', async (req, res) => {
  try {
    const { name, phone } = req.body;

    const farmer = await Farmer.findOne({ phone });

    if (farmer && farmer.name === name) {
      res.json({
        _id: farmer._id,
        name: farmer.name,
        phone: farmer.phone,
        state: farmer.state,
        district: farmer.district,
        pincode: farmer.pincode,
        village: farmer.village,
        token: jwt.sign({ id: farmer._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
      });
    } else {
      res.status(401).json({ message: 'Invalid name or phone number' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get farmer profile
// @route   GET /api/farmers/profile
// Note: In a real app, this would use a protect middleware
router.get('/profile/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);

    if (farmer) {
      res.json(farmer);
    } else {
      res.status(404).json({ message: 'Farmer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
