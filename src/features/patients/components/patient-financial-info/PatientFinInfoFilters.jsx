import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getDateFormate } from 'src/constants/helper';
import { GetBUInPatient } from '../../config/PatientApi';
import { useDispatch } from 'react-redux';

const PatientFinInfoFilters = ({ body, fetchList, control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { patientFinantialInfoList, buInPatientList } = useSelector((state) => state.PatientSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const handleBU = (newValue) => {
    body.business_unit_id = [newValue?.id];
    fetchList();
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    // setWrongSelection(false);

    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
    // setWrongSelection(false);

    body.end_date = getDateFormate(newValue);
    fetchList();
  };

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
            if (buInPatientList?.length === 0) dispatch(GetBUInPatient(userData?.id));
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
      {/* <Grid item xs={6} md={2}>
        <MuiSubmitBtn type="button" text="Filter" onClick={() => handleFilter()} />
      </Grid> */}
    </>
  );
};

export default PatientFinInfoFilters;
