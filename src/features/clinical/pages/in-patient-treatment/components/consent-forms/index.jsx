import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ApptFormsModal from 'src/features/schedules/add-update-appt/appt-forms/appt-forms-modal';
import ApptConsentForms from 'src/features/schedules/add-update-appt/appt-forms/appt-consent-forms';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

const TreatmentConsentForms = ({ disabledStatus }) => {
  const [show, setShow] = useState(false);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  console.log('SingleAptClinicObj:::', SingleAptClinicObj);
  // const saveObj = {
  //   patient_id: singleApptData?.patient_id || '',
  //   appointment_id: singleApptData?.id || '',
  //   staff_id: singleApptData?.staff_id?.id || '',

  //   specialty_id: singleApptData?.speciality_information?.id || '',
  //   template_id: tempIds || [],
  //   business_unit_id: singleApptData?.business_unit_id || '',
  // };
  // const body = {
  //   business_unit_id: buID,
  //   speciality_id: '',
  //   staff_id: singleApptData?.staff_id?.id || '',
  //   search: '',
  //   appointment_id: singleApptData?.id || '',
  //   patient_id: singleApptData?.patient_id || '',
  //   status: '',
  //   start_date: '',
  //   end_date: '',
  //   start_point: 0,
  //   limit: 100000,
  // };
  console.log('Helo-->', SingleAptClinicObj?.speciality_information);
  return (
    <Box>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} display="flex" justifyContent="flex-end" alignItems="end">
          <MuiSubmitBtn
            text={t('add_item')}
            variant="contained"
            type="button"
            height="2.3rem"
            marginTop={0}
            startIcon={<AddIcon />}
            onClick={() => setShow(true)}
          />
        </Grid>

        <Grid item xs={12}>
          <ApptConsentForms
            aptData={{
              patient_id: patientId,
              appointment_id: aptId,
              staff_id: SingleAptClinicObj?.staff_information,
              business_unit_id: SingleAptClinicObj?.business_unit_id,
              speciality_information: { id: SingleAptClinicObj?.speciality_information?.speciality_id } || '',
            }}
          />
        </Grid>
      </Grid>

      {show && <ApptFormsModal open={show} close={() => setShow(false)} tempType={'For Consent'} />}
    </Box>
  );
};

export default TreatmentConsentForms;
