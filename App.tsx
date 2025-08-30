import React, { useState, useCallback, useMemo } from 'react';
import { Patient } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import PatientList from './components/PatientList';
import PatientDetail from './components/PatientDetail';
import AddPatientModal from './components/AddPatientModal';

const App: React.FC = () => {
  const [patients, setPatients] = useLocalStorage<Patient[]>('patients', []);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const addPatient = useCallback((patientData: Omit<Patient, 'id' | 'caseNumber' | 'visits'>) => {
    const caseNumber = `CASE-${Date.now()}`;
    const newPatient: Patient = {
      id: caseNumber,
      caseNumber,
      ...patientData,
      visits: [],
    };
    setPatients(prev => [...prev, newPatient]);
    setSelectedPatientId(caseNumber);
    setIsAddPatientModalOpen(false);
  }, [setPatients]);
  
  const updatePatient = useCallback((updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  }, [setPatients]);

  const filteredPatients = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
        return patients;
    }
    return patients.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.caseNumber.toLowerCase().includes(query) ||
        p.mobile.toLowerCase().includes(query) ||
        p.email.toLowerCase().includes(query)
    );
  }, [patients, searchQuery]);

  const selectedPatient = patients.find(p => p.id === selectedPatientId) ?? null;

  return (
    <>
      <div className="bg-slate-100 min-h-screen text-slate-800">
        <header className="bg-white shadow-md sticky top-0 z-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                   <h1 className="text-2xl font-bold text-slate-900">
                      Medi<span className="text-indigo-600">Scribe</span> AI
                  </h1>
              </div>
          </div>
        </header>
        <main className="container mx-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className={`lg:col-span-1 ${selectedPatient ? 'hidden lg:block' : 'block'}`}>
                   <PatientList 
                      patients={filteredPatients} 
                      onSelectPatient={setSelectedPatientId}
                      onAddPatient={() => setIsAddPatientModalOpen(true)}
                      selectedPatientId={selectedPatientId}
                      searchQuery={searchQuery}
                      setSearchQuery={setSearchQuery}
                  />
              </div>
            <div className={`lg:col-span-2 ${selectedPatient ? 'block' : 'hidden lg:block'}`}>
              {selectedPatient ? (
                  <PatientDetail 
                      patient={selectedPatient} 
                      onUpdatePatient={updatePatient}
                      onBack={() => setSelectedPatientId(null)}
                  />
              ) : (
                  <div className="flex items-center justify-center h-full bg-white rounded-lg shadow p-8 text-center">
                      <div>
                          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <h3 className="mt-2 text-sm font-medium text-slate-900">No patient selected</h3>
                          <p className="mt-1 text-sm text-slate-500">Select a patient to view their details or add a new one.</p>
                      </div>
                  </div>
              )}
              </div>
          </div>
        </main>
      </div>
      {isAddPatientModalOpen && (
        <AddPatientModal
          onClose={() => setIsAddPatientModalOpen(false)}
          onSave={addPatient}
        />
      )}
    </>
  );
};

export default App;
