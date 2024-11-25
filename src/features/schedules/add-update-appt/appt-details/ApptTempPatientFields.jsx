import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
// import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import { MuiPhoneNumberField } from 'src/components/form/MuiPhoneNumberField';
import ReactCountryFlag from 'react-country-flag';
import MuiTextField from 'src/components/form/MuiTextField';
import { country_list } from 'src/services/shared/SharedObjects';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

const ApptTempPatientFields = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { id } = useParams();
  const navigate = useNavigate();
  // const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
  //   defaultValues: {
  //     patient_mrn: '',
  //     full_name: '',
  //     phone: '',
  //     iqama_id_no: '',
  //   },
  // });
  return (
    <>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="name"
          label={t('Name')}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="iqama_id_no"
          label={t('Iqama / ID')}
          isRequired={false}
          inputValue={watch('iqama_id_no')}
          // changehandler={(newValue) => {
          //   handleIqamaId(newValue);
          // }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="country_id"
          label={t('country')}
          isRequired={false}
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
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiPhoneNumberField
          name="phone"
          defaultValue={watch('phone')}
          label="Phone Number"
          required={false}
          onChangeCallback={(phone, data) => {
            setValue('phone', data?.inputValue);
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </>
  );
};

export default ApptTempPatientFields;
