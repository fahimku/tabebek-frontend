import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { t } from 'i18next';
import { Box, Checkbox, FormControlLabel, Button } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useDispatch } from 'react-redux';
import { getServiceSetting, updateServiceSetting } from '../config/ServicesApi';
import { useParams } from 'react-router-dom';

const ServiceSettings = () => {
  const { control, handleSubmit, setValue } = useForm();
  const dispatch = useDispatch();
  const { id } = useParams();

  const onSubmit = (data) => {
    dispatch(updateServiceSetting({ id, ...data }));
  };

  useEffect(() => {
    if (id) {
      dispatch(getServiceSetting(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('allow_bulk', data?.allow_bulk);
        });
    }
  }, []);
  return (
    <Box sx={boxWrapper}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <MuiCheckBox
          name="allow_bulk"
          label={t('Allow Bulk Appointments')}
          control={control}
          rules={{
            required: false,
          }}
        />

        <Box textAlign="right">
          <MuiSubmitBtn variant="contained" text={t('Save')} />
        </Box>
      </form>
    </Box>
  );
};

export default ServiceSettings;
