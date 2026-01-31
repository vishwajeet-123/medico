import React from 'react';

// Helper to format 24-hr time to 12-hr time
const formatTime = (time24) => {
  const [hour, minute] = time24.split(':');
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minute} ${ampm}`;
};

// Helper to format a full timestamp
const formatTimestamp = (dateString) => {
    const date = new Date(dateString);
    return `${date.toLocaleDateString()} at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

const AdherenceLog = ({ medicines }) => {
  // 1. Flatten all doses from all medicines into one array
  const allDoses = medicines
    .flatMap(med => 
      med.dosesTaken.map(dose => ({
        ...dose,
        medicineName: med.name,
      }))
    )
    // 2. Sort them by timestamp, most recent first
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Adherence Log</h2>
      <div className="max-h-64 overflow-y-auto space-y-3">
        {allDoses.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No doses logged yet. Use the "Mark as Taken" button!</p>
        ) : (
          allDoses.map(dose => (
            <div key={dose._id} className="bg-green-50 border-l-4 border-green-500 p-3 rounded-r-md">
              <p className="font-semibold text-green-800">
                Taken: {dose.medicineName} at {formatTime(dose.time)}
              </p>
              <p className="text-xs text-gray-600">
                Logged on: {formatTimestamp(dose.timestamp)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdherenceLog;