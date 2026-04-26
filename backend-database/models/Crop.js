import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true
  },
  cropType: {
    type: String,
    required: true
  },
  soilType: {
    type: String,
    required: true
  },
  fieldSize: {
    type: Number,
    required: true
  },
  fieldUnit: {
    type: String,
    enum: ['acre', 'hectare', 'bigha'],
    required: true
  },
  sowingDate: {
    type: Date,
    required: true
  },
  irrigationType: {
    type: String,
    enum: ['drip', 'sprinkler', 'flood', 'rainfed'],
    required: true
  }
}, {
  timestamps: true
});

const Crop = mongoose.model('Crop', cropSchema);

export default Crop;
