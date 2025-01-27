import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getDateFormate } from 'src/constants/helper';

const PatientFinInfoFilters = () => {
  const handleStartDate = (newValue) => {};

  const handleEndDate = (newValue) => {};

  return (
    <>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Business Unit')}
          list={buInPatientList}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option?.name || buInPatientList[0]?.name || ''}
          changehandler={(newValue) => handleBU(newValue)}
          onOpen={() => {
            dispatch(GetBUInPatient(userData?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          name="start_date"
          label={t('start_date')}
          selected={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          onChange={(newValue) => handleStartDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          name="end_date"
          label={t('End Date')}
          selected={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          onChange={(newValue) => handleEndDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiSubmitBtn type="button" text="Filter" onClick={() => handleFilter()} />
      </Grid>
    </>
  );
};

export default PatientFinInfoFilters;
