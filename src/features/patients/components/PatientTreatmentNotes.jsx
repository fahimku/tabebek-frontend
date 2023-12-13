import React from 'react';
import PatientTreatmentNoteList from './patient-treatment-notes/PatientTreatmentNoteList';
import PatientTreatmentForm from '../utils/patient-treatmentnotes/add-update-patient-treatment-note/PatientTreatmentForm';
import { useState } from 'react';

export default function PatientTreatmentNotes() {
  const [isCreate, setIsCreate] = useState(false);

  return (
    <>
      {isCreate ? (
        <PatientTreatmentForm setIsCreate={setIsCreate} />
      ) : (
        <PatientTreatmentNoteList setIsCreate={setIsCreate} />
      )}
    </>
  );
}
