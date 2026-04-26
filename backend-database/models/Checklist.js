import mongoose from 'mongoose';

const checklistSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true
  },
  task: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['watering', 'fertilizing', 'inspection', 'other'],
    required: true
  },
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  dueDate: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

const Checklist = mongoose.model('Checklist', checklistSchema);

export default Checklist;
