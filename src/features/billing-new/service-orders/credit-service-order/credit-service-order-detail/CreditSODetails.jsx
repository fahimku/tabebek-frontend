import { Grid } from '@mui/material';
import React from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';

const CreditSODetails = () => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
    },
  });
  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} viewOnly={viewOnly} />
        </Grid>
        {/* <Grid item xs={12} lg={6}>
          <CustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid> */}
      </Grid>
    </>
  );
};

export default CreditSODetails;
