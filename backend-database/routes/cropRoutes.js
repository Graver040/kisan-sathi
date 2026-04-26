import express from 'express';
import Crop from '../models/Crop.js';

const router = express.Router();

// @desc    Save crop details
// @route   POST /api/crops
router.post('/', async (req, res) => {
  try {
    const { farmerId, cropType, soilType, fieldSize, fieldUnit, sowingDate, irrigationType } = req.body;

    const crop = await Crop.create({
      farmerId,
      cropType,
      soilType,
      fieldSize,
      fieldUnit,
      sowingDate,
      irrigationType
    });

    res.status(201).json(crop);
  } catch (error) {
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
