import { Box, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiSwitch from 'src/components/form/MuiSwitch';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import {
  GetPatientSettings,
  UpdatePatientSettings,
} from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi.js';
import BadgeCom from 'src/components/shared/BadgeCom';

const PatientGeneralSettings = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      allow_sms: false,
      allow_email: false,
      allow_whatsapp: false,
    },
  });
  const booleanFields = [
    {
      key: 1,
      title: 'Allow SMS',
      value: 'allow_sms',
    },
    {
      key: 2,
      title: 'Allow Email',
      value: 'allow_email',
    },
    {
      key: 3,
      title: 'Allow Whatsapp',
      value: 'allow_whatsapp',
    },
  ];

  const fetchData = () => {
    dispatch(
      GetPatientSettings({
        keyword: 'general_setting',
      })
    )
      .unwrap()
      .then(({ data }) => {
        const newObj = data?.data?.value;
        setValue('allow_sms', newObj?.allow_sms);
        setValue('allow_email', newObj?.allow_email);
        setValue('allow_whatsapp', newObj?.allow_whatsapp);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);

  const handlePGenSettings = (data) => {
    dispatch(
      UpdatePatientSettings({
        keyword: 'general_setting',
        value: {
          allow_sms: data?.allow_sms || false,
          allow_email: data?.allow_email || false,
          allow_whatsapp: data?.allow_whatsapp || false,
        },
      })
    );
  };

  const handleCheckAll = (e) => {
    const isChecked = e.target.checked;
    booleanFields.forEach((field) => {
      setValue(field?.value, isChecked);
    });
  };

  return (
    <Grid container component="form" noValidate marginTop onSubmit={handleSubmit((data) => handlePGenSettings(data))}>
      <Grid item xs={12} textAlign={'right'}>
        <Typography variant="body" sx={{ mr: 2 }}>
          {t('Check All')}
        </Typography>

        <MuiSwitch
          name="check_all"
          control={control}
          changehandler={handleCheckAll}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {booleanFields?.map((item) => {
        return (
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}>
              <BadgeCom>{item?.key}</BadgeCom>
              <Typography variant="body">{t(item?.title)}</Typography>
            </Box>
            <MuiSwitch
              name={item?.value}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        );
      })}
      <Grid item xs={12} textAlign="right">
        <MuiSubmitBtn variant="contained" text={t('update')} />
      </Grid>
    </Grid>
  );
};

export default PatientGeneralSettings;

const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const pStyle = { display: 'flex', alignItems: 'center' };
const childStyle = { display: 'flex', alignItems: 'center', gap: 1 };
