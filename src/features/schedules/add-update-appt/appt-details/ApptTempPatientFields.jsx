import React from 'react';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import { MuiPhoneNumberField } from 'src/components/form/MuiPhoneNumberField';
import ReactCountryFlag from 'react-country-flag';
import MuiTextField from 'src/components/form/MuiTextField';
import { country_list } from 'src/services/shared/SharedObjects';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

const ApptTempPatientFields = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);

  return (
    <>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="name"
          label={t('Name')}
          isRequired={patientRequiredFieldsSett?.first_name}
          control={control}
          rules={{
            required: patientRequiredFieldsSett?.first_name,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="iqama_id_no"
          label={t('Iqama / ID')}
          isRequired={patientRequiredFieldsSett?.iqama_id_no}
          inputValue={watch('iqama_id_no')}
          // changehandler={(newValue) => {
          //   handleIqamaId(newValue);
          // }}
          control={control}
          rules={{
            required: patientRequiredFieldsSett?.iqama_id_no,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="country_id"
          label={t('country')}
          isRequired={patientRequiredFieldsSett?.country_id}
          defaultValue={country_list[0]}
          list={country_list}
          isOptionEqualToValue={(option, value) => option?.value === value?.value}
          getOptionLabel={(option) => option?.label || ''}
          renderOption={(props, option) => {
            return (
              <li {...props}>
                <Box component="span" mr={2}>
                  <ReactCountryFlag countryCode={option?.code} svg />
                </Box>
                {option?.label}
              </li>
            );
          }}
          endIcon={watch('country_id')?.code && <ReactCountryFlag countryCode={watch('country_id')?.code || ''} svg />}
          // changehandler={(newValue) => {
          //   dispatch(
          //     handlePatientActivityLogs({
          //       check: 'addUpdate',
          //       id: `Country`,
          //       newLog: newValue?.label,
          //       updatedBy: userData?.name,
          //       prevValue: singlePatientView?.country_id?.label,
          //     })
          //   );
          // }}
          control={control}
          rules={{
            required: patientRequiredFieldsSett?.country_id,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiPhoneNumberField
          name="phone"
          defaultValue={watch('phone')}
          label="Phone Number"
          required={patientRequiredFieldsSett?.phone}
          onChangeCallback={(phone, data) => {
            setValue('phone', data?.inputValue);
          }}
          control={control}
          rules={{
            required: patientRequiredFieldsSett?.phone,
          }}
        />
      </Grid>
    </>
  );
};

export default ApptTempPatientFields;
