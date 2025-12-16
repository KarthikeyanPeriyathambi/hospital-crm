import React from 'react';
import { useParams } from 'react-router-dom';
import { DoctorForm } from '../../components/doctors/DoctorForm';
import { mockDoctors } from '../../data/mockDoctors';

export const EditDoctor = () => {
  const { id } = useParams();
  const doctor = mockDoctors.find(d => d.id === id);

  if (!doctor) {
    return <div>Doctor not found</div>;
  }

  return (
    <div className="container mx-auto">
      <DoctorForm initialData={doctor} isEditMode={true} />
    </div>
  );
};
