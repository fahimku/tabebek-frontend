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

{
  /* <Grid container spacing={2}>
<Grid
  item
  xs={12}
  md={7}
  xl={6}
  sx={{
    height: '78vh',
    overflow: 'scroll',
  }}
>
  <PatientTreatmentForm />
</Grid>
<Grid
  item
  xs={12}
  md={5}
  xl={3}
  sx={{
    height: '78vh',
    overflow: 'scroll',
    marginBottom: '1rem',
  }}
>
  {patientTemplateNotesList
    ?.slice(0)
    .reverse()
    ?.map((item, index) => {
      return (
        <PatientTreatmentCard
          key={`${item?.id}_${index}`}
          singleNote={item}
          watch={watch}
          control={control}
          setValue={setValue}
          reset={reset}
        />
      );
    })}
</Grid>
</Grid> */
}
