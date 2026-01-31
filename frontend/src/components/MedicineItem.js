import React, { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

// Helper to format 24-hr time to 12-hr time
const formatTime = (time24) => {
  const [hour, minute] = time24.split(':');
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minute} ${ampm}`;
};

const MedicineItem = ({ medicine, onDelete, onDoseTaken, onShowInfo }) => {
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [loadingDose, setLoadingDose] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleDelete = async () => {
    setLoadingDelete(true);
    if (window.confirm(`Are you sure you want to delete ${medicine.name}?`)) {
      try {
        await api.delete(`/medicines/${medicine._id}`);
        toast.success(`${medicine.name} deleted.`);
        onDelete(); // Tell dashboard to refresh
      } catch (error) {
        toast.error('Failed to delete medicine.');
        setLoadingDelete(false);
      }
    } else {
      setLoadingDelete(false);
    }
  };

  const handleLogDose = async (time) => {
    setLoadingDose(true);
    try {
      await api.post(`/medicines/${medicine._id}/log`, { time });
      toast.success(`Dose of ${medicine.name} logged!`);
      onDoseTaken(); // Tell dashboard to refresh
      setShowTimePicker(false);
    } catch (error) {
      toast.error('Failed to log dose.');
    } finally {
      setLoadingDose(false);
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50 transition-shadow hover:shadow-md">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-blue-700">{medicine.name}</h3>
          <p className="text-gray-600">{medicine.dosage}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {medicine.reminderTimes.map(time => (
              <span key={time} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {formatTime(time)}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 ml-2">
          <button
            onClick={() => onShowInfo(medicine.name)}
            className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            Info
          </button>
          <button
            onClick={handleDelete}
            disabled={loadingDelete}
            className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            {loadingDelete ? '...' : 'Delete'}
          </button>
        </div>
      </div>

      {/* "Mark as Taken" Section */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        {!showTimePicker ? (
          <button
            onClick={() => setShowTimePicker(true)}
            disabled={loadingDose}
            className="w-full bg-green-100 text-green-800 px-3 py-2 rounded-md text-sm font-medium hover:bg-green-200 transition-colors"
          >
            + Mark as Taken
          </button>
        ) : (
          <div className="flex gap-2 items-center">
            <p className="text-sm font-medium text-gray-700">Which dose?</p>
            {medicine.reminderTimes.map(time => (
              <button
                key={time}
                onClick={() => handleLogDose(time)}
                disabled={loadingDose}
                className="bg-green-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-green-600 transition-colors disabled:opacity-50"
              >
                {formatTime(time)}
              </button>
            ))}
            <button
              onClick={() => setShowTimePicker(false)}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineItem;