import React from 'react';
import { useParams } from 'react-router-dom';
import { AppointmentForm } from '../../components/appointments/AppointmentForm';
import { mockAppointments } from '../../data/mockAppointments';

export const EditAppointment = () => {
  const { id } = useParams();
  const appointment = mockAppointments.find(a => a.id === id);

  if (!appointment) {
    return <div>Appointment not found</div>;
  }

  return (
    <div className="container mx-auto">
      <AppointmentForm initialData={appointment} isEditMode={true} />
    </div>
  );
};
