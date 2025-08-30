import React from 'react';
import { Patient } from '../types';
import { UserIcon } from './icons/UserIcon';
import { PlusIcon } from './icons/PlusIcon';
import { SearchIcon } from './icons/SearchIcon';

interface PatientListProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
  onAddPatient: () => void;
  selectedPatientId: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const PatientList: React.FC<PatientListProps> = ({ patients, onSelectPatient, onAddPatient, selectedPatientId, searchQuery, setSearchQuery }) => {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4 border-b border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Patients</h2>
          <button
            onClick={onAddPatient}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-3"
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            New Patient
          </button>
        </div>
        <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
                type="text"
                placeholder="Search by name, case no, mobile..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
      </div>
      <div className="max-h-[60vh] overflow-y-auto">
        {patients.length > 0 ? (
          <ul>
            {patients.map((patient) => (
              <li key={patient.id}>
                <button
                  onClick={() => onSelectPatient(patient.id)}
                  className={`w-full text-left p-4 flex items-center gap-4 transition-colors ${
                    selectedPatientId === patient.id
                      ? 'bg-indigo-50 border-r-4 border-indigo-600'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                    <UserIcon className="h-6 w-6 text-slate-500" />
                  </span>
                  <div>
                    <p className="font-semibold">{patient.name}</p>
                    <p className="text-sm text-slate-500">{patient.caseNumber}</p>
                    <p className="text-xs text-slate-500">{patient.mobile}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-8 text-center text-slate-500">
            <p>No patients found. Add a new patient or refine your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientList;
