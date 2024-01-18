import { CircularProgress, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { GetSearchPatients } from 'src/features/billing/config/BillingApi';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const PatientInfo = ({ watch, control }) => {
  const patientRef = useRef();
  const { singleSOPaymentObj, soPaymentStatus } = useSelector((state) => state?.BillsPaymentSlice);
  const searchPatientList = [];

  const [loading, setLoading] = useState(false);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(
          GetSearchPatients({
            search: patientRef.current,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    // handleCalc(newValue, watch('customer_id'));
  };

  return (
    <>
      <Grid item xs={12} md={6} lg={4}>
        <MuiAutoComplete
          ref={patientRef}
          name="patient_id"
          //   disabled={viewOnly}
          label={t('patient_name')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          placeholder="Search patient by name/ MRN/ Phone/ ID"
          list={searchPatientList || []}
          getOptionLabel={(option) => option?.name || ''}
          onInputChange={(newValue) => {
            patientRef.current = newValue;
          }}
          changehandler={(newValue) => handlePatient(newValue)}
          handleKeyDown={(e) => handlePatientSearch(e)}
          endIcon={loading && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} label={t('National ID')} inputValue={watch('patient_id')?.iqama_id_no} />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} label={t('Country')} inputValue={watch('patient_id')?.name} />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} label={t('Gender')} inputValue={watch('patient_id')?.gender} />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} inputValue={singleSOPaymentObj?.advance_balance} label={t('Advance Amount')} />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} inputValue={singleSOPaymentObj?.due_balance} label={t('Due Amount')} />
      </Grid>
    </>
  );
};

export default PatientInfo;
