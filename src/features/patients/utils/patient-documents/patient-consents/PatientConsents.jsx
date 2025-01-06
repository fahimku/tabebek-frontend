import { useState } from 'react';
import { Box, Grid } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { Add } from '@mui/icons-material';
import ApptFormsModal from 'src/features/schedules/add-update-appt/appt-forms/appt-forms-modal';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import ApptConsentForms from 'src/features/schedules/add-update-appt/appt-forms/appt-consent-forms';

const PatientConsents = () => {
  const { id } = useParams();
  const { singlePatientView } = useSelector((state) => state.PatientSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const [show, setShow] = useState(false);

  return (
    <Box>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} display={'flex'} justifyContent={'flex-end'} alignItems={'end'}>
          <MuiSubmitBtn
            text={t('add_item')}
            variant="contained"
            type="button"
            height="2.5rem"
            marginTop={0}
            startIcon={<Add />}
            onClick={() => setShow(true)}
          />
        </Grid>
        <Grid item xs={12}>
          <ApptConsentForms
            aptData={{
              patient_id: id,
              id: '', //This is appointment id
              staff_id: '',
              business_unit_id: logedInBUObj?.id || '',
              speciality_information: null,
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
