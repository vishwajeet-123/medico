import React, { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const MedicineForm = ({ onMedicineAdded }) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [times, setTimes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const reminderTimes = times.split(',').map(t => t.trim()).filter(t => t && /^\d{2}:\d{2}$/.test(t));

    if (reminderTimes.length === 0) {
      toast.error('Please enter at least one valid time in HH:MM format (e.g., 08:00).');
      setLoading(false);
      return;
    }

    try {
      const payload = { name, dosage, reminderTimes };
      await api.post('/medicines', payload);
      
      toast.success(`${name} added successfully!`);
      onMedicineAdded(); // Tell the dashboard to refresh
      
      setName('');
      setDosage('');
      setTimes('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add medicine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Reminder</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Medicine Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Paracetamol"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="dosage" className="block text-sm font-medium text-gray-700">
            Dosage
          </label>
          <input
            type="text"
            id="dosage"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            placeholder="e.g., 500mg"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="times" className="block text-sm font-medium text-gray-700">
            Reminder Times
          </label>
          <input
            type="text"
            id="times"
            value={times}
            onChange={(e) => setTimes(e.target.value)}
            placeholder="e.g., 08:00, 14:00, 20:00"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Use 24-hr format, separated by commas.</p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50"
        >
          {loading ? 'Adding...' : '+ Add Reminder'}
        </button>
      </form>
    </div>
  );
};

export default MedicineForm;