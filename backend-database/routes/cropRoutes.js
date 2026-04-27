import express from 'express';
import Crop from '../models/Crop.js';

const router = express.Router();

// @desc    Save or Update crop details
// @route   POST /api/crops
router.post('/', async (req, res) => {
  try {
    const { farmerId, cropType, soilType, fieldSize, fieldUnit, sowingDate, irrigationType } = req.body;

    if (!farmerId) {
      return res.status(400).json({ message: 'Farmer ID is required' });
    }

    // Use findOneAndUpdate with upsert to either update existing or create new
    const crop = await Crop.findOneAndUpdate(
      { farmerId },
      {
        cropType,
        soilType,
        fieldSize,
        fieldUnit,
        sowingDate,
        irrigationType
      },
      { new: true, upsert: true }
    );

    res.status(201).json(crop);
  } catch (error) {
    console.error('Error saving crop:', error);
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get crop details by farmer ID
// @route   GET /api/crops/:farmerId
router.get('/:farmerId', async (req, res) => {
  try {
    const crop = await Crop.findOne({ farmerId: req.params.farmerId });
    if (crop) {
      res.json(crop);
    } else {
      res.status(404).json({ message: 'Crop details not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
