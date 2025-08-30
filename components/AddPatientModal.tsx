import React, { useState } from 'react';
import { Patient } from '../types';

type PatientCreationData = Omit<Patient, 'id' | 'caseNumber' | 'visits'>;

interface AddPatientModalProps {
  onClose: () => void;
  onSave: (patientData: PatientCreationData) => void;
}

const AddPatientModal: React.FC<AddPatientModalProps> = ({ onClose, onSave }) => {
  const [patientData, setPatientData] = useState<PatientCreationData>({
    name: '',
    dob: '',
    gender: 'Prefer not to say',
    height: '',
    weight: '',
    bloodType: '',
    mobile: '',
    email: '',
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPatientData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!patientData.name || !patientData.mobile || !patientData.email) {
      setError('Full Name, Mobile, and Email are required.');
      return;
    }
    setError(null);
    onSave(patientData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-slate-900">Add New Patient</h2>
          <p className="text-sm text-slate-500">Enter the patient's details below.</p>
        </div>
        <div className="p-6 overflow-y-auto flex-grow">
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
              <input type="text" name="name" id="name" value={patientData.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="dob" className="block text-sm font-medium text-slate-700">Date of Birth</label>
              <input type="date" name="dob" id="dob" value={patientData.dob} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
             <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-slate-700">Mobile Number</label>
              <input type="tel" name="mobile" id="mobile" value={patientData.mobile} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
              <input type="email" name="email" id="email" value={patientData.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-slate-700">Gender</label>
              <select name="gender" id="gender" value={patientData.gender} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
                <option>Prefer not to say</option>
              </select>
            </div>
            <div>
              <label htmlFor="bloodType" className="block text-sm font-medium text-slate-700">Blood Type</label>
              <input type="text" name="bloodType" id="bloodType" value={patientData.bloodType} onChange={handleChange} placeholder="e.g., A+" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-slate-700">Height</label>
              <input type="text" name="height" id="height" value={patientData.height} onChange={handleChange} placeholder="e.g., 178 cm or 5'10&quot;" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-slate-700">Weight</label>
              <input type="text" name="weight" id="weight" value={patientData.weight} onChange={handleChange} placeholder="e.g., 72 kg or 160 lbs" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
          </div>
        </div>
        <div className="flex justify-end items-center gap-4 p-6 border-t bg-slate-50 rounded-b-lg">
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background border border-input bg-background hover:bg-slate-100 hover:text-accent-foreground h-9 px-3"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-4"
          >
            Save Patient
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPatientModal;
