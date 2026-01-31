import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema({
  // Link this medicine to the user who created it
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  name: {
    type: String,
    required: [true, 'Please provide a medicine name'],
    trim: true,
  },
  dosage: {
    type: String,
    required: [true, 'Please provide a dosage'],
  },
  // We will store all reminder times in a simple array
  // e.g., ["08:00", "14:30", "21:00"]
  reminderTimes: {
    type: [String],
    required: true,
    validate: v => Array.isArray(v) && v.length > 0,
  },
  // Optional: For tracking adherence
  dosesTaken: [
    {
      timestamp: { type: Date, default: Date.now },
      time: { type: String } // e.g., "08:00"
    }
  ]
}, { timestamps: true });

const Medicine = mongoose.model('Medicine', medicineSchema);
export default Medicine;