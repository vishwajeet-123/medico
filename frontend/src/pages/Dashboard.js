import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import MedicineForm from '../components/MedicineForm';
import MedicineList from '../components/MedicineList';
import InfoModal from '../components/InfoModal';
import AdherenceLog from '../components/AdherenceLog';
import Loader from '../components/Loader';
import api from '../services/api';

const Dashboard = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalInfo, setModalInfo] = useState({ isVisible: false, medicineName: '' });

  const fetchMedicines = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/medicines');
      setMedicines(response.data);
    } catch (error) {
      console.error('Failed to fetch medicines:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMedicines();
  }, [fetchMedicines]);

  const refreshData = () => {
    fetchMedicines();
  };

  const handleShowInfo = (medicineName) => {
    setModalInfo({ isVisible: true, medicineName: medicineName });
  };

  const handleCloseModal = () => {
    setModalInfo({ isVisible: false, medicineName: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Form + Adherence Log */}
          <div className="lg:col-span-1 space-y-6">
            <MedicineForm onMedicineAdded={refreshData} />
            <AdherenceLog medicines={medicines} />
          </div>

          {/* Right Column: Medicine List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Loader />
                <p className="mt-2 text-gray-600">Loading your reminders...</p>
              </div>
            ) : (
              <MedicineList
                medicines={medicines}
                onDataChange={refreshData}
                onShowInfo={handleShowInfo}
              />
            )}
          </div>

        </div>
      </main>
      
      {modalInfo.isVisible && (
        <InfoModal
          medicineName={modalInfo.medicineName}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Dashboard;