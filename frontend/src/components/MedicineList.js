import React, { useEffect } from 'react';
import MedicineItem from './MedicineItem';
import toast from 'react-hot-toast';

const MedicineList = ({ medicines, onDataChange, onShowInfo }) => {

  // --- Reminder Notification Logic ---
  useEffect(() => {
    // 1. Ask for permission on component mount
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // 2. Set up an interval to check the time every minute
    const interval = setInterval(() => {
      checkReminders();
    }, 60000); // 60,000 ms = 1 minute

    // 3. Clean up the interval when the component is unmounted
    return () => clearInterval(interval);
  }, [medicines]); // Rerun this setup if the list of medicines changes

  const checkReminders = () => {
    if (Notification.permission !== 'granted' || medicines.length === 0) {
      return;
    }

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    medicines.forEach(med => {
      if (med.reminderTimes.includes(currentTime)) {
        // Use browser notification
        new Notification('MediConnect Reminder', {
          body: `It's time to take your ${med.dosage} of ${med.name}.`,
          icon: '/favicon.ico', // You can use a better icon
        });
        
        // Also send a toast notification
        toast.success(`Time for: ${med.name} (${med.dosage})`, {
            icon: '💊',
            duration: 5000 // Show toast for 5 seconds
        });
      }
    });
  };
  // --- End of Reminder Logic ---

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Reminders</h2>
      {medicines.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          <p className="text-lg">No reminders set yet.</p>
          <p>Add a new medicine to get started!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {medicines.map(med => (
            <MedicineItem
              key={med._id}
              medicine={med}
              onDelete={onDataChange}
              onDoseTaken={onDataChange}
              onShowInfo={onShowInfo}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MedicineList;