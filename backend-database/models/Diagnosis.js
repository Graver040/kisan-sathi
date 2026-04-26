import mongoose from 'mongoose';

const diagnosisSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  problem: {
    type: String,
    required: true
  },
  confidence: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  solutions: [String],
  preventiveMeasures: [String]
}, {
  timestamps: true
});

const Diagnosis = mongoose.model('Diagnosis', diagnosisSchema);

export default Diagnosis;
