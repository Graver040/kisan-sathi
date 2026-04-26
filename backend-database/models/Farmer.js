import mongoose from 'mongoose';

const farmerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number']
  },
  state: {
    type: String,
    required: [true, 'State is required']
  },
  district: {
    type: String,
    required: [true, 'District is required']
  },
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
    match: [/^\d{6}$/, 'Please enter a valid 6-digit pincode']
  },
  village: {
    type: String,
    trim: true
  },
  subscriptionTier: {
    type: String,
    enum: ['free', 'monthly', 'annual'],
    default: 'free'
  },
  diagnosisCount: {
    type: Number,
    default: 0
  },
  extraUploads: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const Farmer = mongoose.model('Farmer', farmerSchema);

export default Farmer;
