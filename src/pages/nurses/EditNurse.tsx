import React from 'react';
import { useParams } from 'react-router-dom';
import { NurseForm } from '../../components/nurses/NurseForm';
import { mockNurses } from '../../data/mockNurses';

export const EditNurse = () => {
  const { id } = useParams();
  const nurse = mockNurses.find(n => n.id === id);

  if (!nurse) {
    return <div>Nurse not found</div>;
  }

  return (
    <div className="container mx-auto">
      <NurseForm initialData={nurse} isEditMode={true} />
    </div>
  );
};
