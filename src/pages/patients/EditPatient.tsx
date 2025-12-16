import React from 'react';
import { useParams } from 'react-router-dom';
import { PatientForm } from '../../components/patients/PatientForm';
import { mockPatients } from '../../data/mockPatients';

export const EditPatient = () => {
  const { id } = useParams();
  const patient = mockPatients.find(p => p.id === id);

  if (!patient) {
    return <div>Patient not found</div>;
  }

  return (
    <div className="container mx-auto">
      <PatientForm initialData={patient} isEditMode={true} />
    </div>
  );
};
