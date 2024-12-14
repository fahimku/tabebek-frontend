import { useState } from 'react';
import { Box, Grid } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { Add } from '@mui/icons-material';
import ApptFormsModal from 'src/features/schedules/add-update-appt/appt-forms/appt-forms-modal';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import ApptConsentForms from 'src/features/schedules/add-update-appt/appt-forms/appt-consent-forms';

const PatientConsents = () => {
  const { SingleAptClinicObj } = useSelector(state => state.ClinicalSlice);

  const { pathname } = useLocation();
  const [show, setShow] = useState(false);

  const aptId = pathname.split("/")[3];
  const patientId = pathname.split("/")[4];
  return (
    <Box>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} display={"flex"} justifyContent={"flex-end"} alignItems={"end"}>
          <MuiSubmitBtn
            text={t("add_item")}
            variant='contained'
            type="button"
            height="2.5rem"
            marginTop={0}
            startIcon={<Add />}
            onClick={() => setShow(true)}
          />
        </Grid>
        <Grid item xs={12} >
          <ApptConsentForms
            aptData={{
              patient_id: patientId,
              appointment_id: aptId,
              staff_id: SingleAptClinicObj?.staff_information,
              business_unit_id: SingleAptClinicObj?.business_unit_id,
              speciality_information: { id: SingleAptClinicObj?.speciality_information?.speciality_id } || ''
            }}
          />
        </Grid>
      </Grid>
      {show && <ApptFormsModal open={show} close={() => setShow(false)} tempType={'For Consent'} />}
    </Box>
  );
};

export default PatientConsents;

const tableHead = [
  'sr',
  'date',
  'approval no.',
  'patient name',
  'Specialist / Doctor Name',
  'insurance company',
  'view form',
  'status',
  'action',
];
