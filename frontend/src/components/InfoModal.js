import React, { useState, useEffect } from 'react';
import Loader from './Loader';

const InfoModal = ({ medicineName, onClose }) => {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInfo = async () => {
      setLoading(true);
      setError('');
      try {
        const labelUrl = `https://api.fda.gov/drug/label.json?search=openfda.brand_name:"${medicineName}"&limit=1`;
        const labelResponse = await fetch(labelUrl);
        const labelData = await labelResponse.json();

        let purpose = "No purpose information found.";
        if (labelData.results && labelData.results[0].indications_and_usage) {
          purpose = labelData.results[0].indications_and_usage[0];
        }

        const eventUrl = `https://api.fda.gov/drug/event.json?search=patient.drug.openfda.brand_name:"${medicineName}"&count=patient.reaction.reactionmeddrapt.exact&limit=5`;
        const eventResponse = await fetch(eventUrl);
        const eventData = await eventResponse.json();
        
        let sideEffects = [];
        if (eventData.results) {
          sideEffects = eventData.results.map(item => item.term);
        }

        setInfo({ purpose, sideEffects });
      } catch (err) {
        setError('Could not fetch data. Please check the name or try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, [medicineName]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full m-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-5 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800">Info for {medicineName}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl">&times;</button>
        </div>
        
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {loading && <Loader />}
          {error && <p className="text-red-500">{error}</p>}
          {info && (
            <div className="space-y-4">
              <div>
                <h4 className="text-md font-semibold text-gray-700 mb-1">Purpose & Usage:</h4>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md">{info.purpose}</p>
              </div>
              <div>
                <h4 className="text-md font-semibold text-gray-700 mb-1">Commonly Reported Side Effects:</h4>
                {info.sideEffects.length > 0 ? (
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {info.sideEffects.map((effect, index) => (
                      <li key={index}>{effect}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500">No side effect data found.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoModal;