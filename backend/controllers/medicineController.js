import Medicine from '../models/medicineModel.js';

// @desc    Get all medicines for the logged-in user
// @route   GET /api/medicines
export const getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ user: req.user._id });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new medicine
// @route   POST /api/medicines
export const addMedicine = async (req, res) => {
  const { name, dosage, reminderTimes } = req.body;

  if (!name || !dosage || !reminderTimes || reminderTimes.length === 0) {
    return res.status(400).json({ message: 'Please fill in all fields' });
  }

  try {
    const medicine = new Medicine({
      user: req.user._id,
      name,
      dosage,
      reminderTimes,
    });

    const createdMedicine = await medicine.save();
    res.status(201).json(createdMedicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a medicine
// @route   DELETE /api/medicines/:id
export const deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (medicine) {
      // Check if the medicine belongs to the logged-in user
      if (medicine.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      await medicine.deleteOne();
      res.json({ message: 'Medicine removed' });
    } else {
      res.status(404).json({ message: 'Medicine not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Log that a dose was taken
// @route   POST /api/medicines/:id/log
export const logDoseTaken = async (req, res) => {
  const { time } = req.body; // e.g., "08:00"

  try {
    const medicine = await Medicine.findById(req.params.id);

    if (medicine) {
      // Check if the medicine belongs to the logged-in user
      if (medicine.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      medicine.dosesTaken.push({ time, timestamp: new Date() });
      const updatedMedicine = await medicine.save();
      res.json(updatedMedicine);
      
    } else {
      res.status(404).json({ message: 'Medicine not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};