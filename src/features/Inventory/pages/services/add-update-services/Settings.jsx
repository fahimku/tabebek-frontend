import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { Box } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useDispatch } from 'react-redux';
import { getServiceSetting, updateServiceSetting } from '../config/ServicesApi';
import { useParams } from 'react-router-dom';

const ServiceSettings = ({ addedRecord }) => {
  const { control, handleSubmit, setValue, watch } = useForm();
  const dispatch = useDispatch();
  const { id: ID } = useParams();

  const id = addedRecord ? addedRecord?.id : ID;

  const onSubmit = (data) => {
    const body = {
      allow_bulk: watch('allow_bulk') || false,
    };
    dispatch(updateServiceSetting({ id, ...body }));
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
          label={t('allow_bulk_appointments')}
          control={control}
          rules={{
            required: false,
          }}
        />
        <MuiCheckBox
          name="allow_duration"
          label={t('Allow Duration')}
          control={control}
          rules={{
            required: false,
          }}
        />

        <Box textAlign="right">
          <MuiSubmitBtn variant="contained" text={t('save')} />
        </Box>
      </form>
    </Box>
  );
};

export default ServiceSettings;
