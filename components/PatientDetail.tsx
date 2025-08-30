import React, { useState } from 'react';
import { Patient, Visit } from '../types';
import { PlusIcon } from './icons/PlusIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { PillIcon } from './icons/PillIcon';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import NewVisitModal from './NewVisitModal';

interface PatientDetailProps {
  patient: Patient;
  onUpdatePatient: (patient: Patient) => void;
  onBack: () => void;
}

const DetailItem: React.FC<{ label: string; value?: string | null }> = ({ label, value }) => (
    <div>
        <dt className="text-sm font-medium text-slate-500">{label}</dt>
        <dd className="mt-1 text-sm text-slate-900">{value || 'N/A'}</dd>
    </div>
);

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, onUpdatePatient, onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddVisit = (newVisit: Visit) => {
    const updatedPatient = {
      ...patient,
      visits: [newVisit, ...patient.visits],
    };
    onUpdatePatient(updatedPatient);
  };
  
  return (
    <>
      <div className="bg-white rounded-lg shadow divide-y divide-slate-200">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start">
            <div>
              <button onClick={onBack} className="lg:hidden flex items-center text-sm text-indigo-600 hover:underline mb-2">
                  <ChevronLeftIcon className="w-4 h-4 mr-1"/>
                  Back to List
              </button>
              <h2 className="text-2xl font-bold">{patient.name}</h2>
              <p className="text-sm text-slate-500 font-mono">{patient.caseNumber}</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-3 shrink-0"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              New Visit
            </button>
          </div>
          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-6">
              <DetailItem label="Date of Birth" value={patient.dob ? new Date(patient.dob).toLocaleDateString('en-CA') : 'N/A'} />
              <DetailItem label="Gender" value={patient.gender} />
              <DetailItem label="Mobile" value={patient.mobile} />
              <DetailItem label="Email" value={patient.email} />
              <DetailItem label="Height" value={patient.height} />
              <DetailItem label="Weight" value={patient.weight} />
              <DetailItem label="Blood Type" value={patient.bloodType} />
          </dl>
        </div>

        <div className="p-4 sm:p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          <h3 className="text-lg font-semibold text-slate-900">Case History</h3>
          {patient.visits.length > 0 ? (
            <div className="space-y-4">
              {patient.visits.map((visit, index) => (
                <div key={index} className="border border-slate-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-slate-600 mb-3">
                    {new Date(visit.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold flex items-center gap-2 mb-1"><ClipboardIcon className="w-5 h-5 text-indigo-500"/> Visit Summary</h4>
                        <p className="text-slate-700 whitespace-pre-wrap">{visit.summary}</p>
                    </div>

                    {visit.prescription.length > 0 && (
                        <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2"><PillIcon className="w-5 h-5 text-indigo-500"/> Prescription</h4>
                            <ul className="space-y-2">
                                {visit.prescription.map((item, i) => (
                                <li key={i} className="p-3 bg-slate-50 rounded-md border border-slate-200">
                                    <p className="font-bold text-slate-800">{item.medication}</p>
                                    <p className="text-sm text-slate-600">{item.dosage}</p>
                                    <p className="text-sm text-slate-600 italic">"{item.instructions}"</p>
                                </li>
                                ))}
                            </ul>
                        </div>
                    )}
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 px-4 border-2 border-dashed border-slate-200 rounded-lg">
                <ClipboardIcon className="mx-auto h-10 w-10 text-slate-400"/>
                <h3 className="mt-2 text-sm font-medium text-slate-900">No visits recorded</h3>
                <p className="mt-1 text-sm text-slate-500">Add a new visit to start the patient's case history.</p>
            </div>
          )}
        </div>
      </div>
      {isModalOpen && (
        <NewVisitModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleAddVisit}
        />
      )}
    </>
  );
};

export default PatientDetail;
