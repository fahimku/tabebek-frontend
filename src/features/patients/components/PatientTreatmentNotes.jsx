import { Add } from '@mui/icons-material';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import { useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import PatientTreatmentFormsModal from '../utils/patient-documents/patient-treament-form/PatientTreatmentFormsModal';
import ApptPatientTreatmentForm from '../utils/patient-documents/patient-treament-form';
import PatientTreatmentForm from '../utils/patient-treatmentnotes/PatientTreatmentForm';
import PatientTreatmentNoteList from './patient-treatment-notes/PatientTreatmentNoteList';

export default function PatientTreatmentNotes() {
  const { treatmentNotesList } = useSelector((state) => state.ClinicalSlice);
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);  

  const aptId = pathname.split('/')[3];
  const patientId = pathname.split('/')[4];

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
  // return (
  //   <>
  //     <Grid container spacing={2} marginTop={0} >
  //       <Grid item xs={12} display="flex" justifyContent={"flex-end"} alignItems={"end"} >
  //         <MuiSubmitBtn
  //           text={t("add_item")}
  //           variant="contained"
  //           type="button"
  //           height="2.5rem"
  //           marginTop={0}
  //           startIcon={<Add />}
  //           onClick={() => setShow(true)}
  //         />
  //       </Grid>
  //       <Grid item xs={12}>
  //         <ApptPatientTreatmentForm aptData={{
  //           patient_id: patientId,
  //           appointment_id: aptId,
  //           staff_id: treatmentNotesList?.[0]?.staff_id,
  //           business_unit_id: treatmentNotesList?.[0]?.business_unit_id,
  //           speciality_information: { id: treatmentNotesList?.[0]?.speciality_information?.speciality_id } || ""
  //         }} />
  //       </Grid>
  //     </Grid>
  //     {show && <PatientTreatmentFormsModal open={show} close={() => setShow(false)} tempType="For Assesment Form" />}
  //   </>
  // )
}

// const [isCreate, setIsCreate] = useState(false);

// return (
//   <>
//     {isCreate ? (
//       <PatientTreatmentForm setIsCreate={setIsCreate} />
//     ) : (
//       <PatientTreatmentNoteList setIsCreate={setIsCreate} />
//     )}
//   </>
// );
