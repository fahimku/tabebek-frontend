import { Box, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import { UlDot } from 'src/services/shared/sharedStyle';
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

const RequiredFieldsMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      language: false,
      middle_name: false,
      salutation: false,
      family_name: false,
      gender: false,
      date_of_birth: false,
      phone: false,
      email: false,
      marital_status: false,
      location: false,
      iqama_id_no: true,
      bill_type: true,
      country_id: true,
      first_name: true,
    },
  });

  const booleanFields = [
    'country_id',
    'language',
    'first_name',
    'middle_name',
    'salutation',
    'family_name',
    'gender',
    'date_of_birth',
    'phone',
    'email',
    'marital_status',
    'location',
    'iqama_id_no',
    'bill_type',
  ];

  const fetchData = () => {
    dispatch(
      GetPatientSettings({
        keyword: 'required_field',
      })
    )
      .unwrap()
      .then(({ data }) => {
        const newObj = data?.data?.value;
        setValue('language', newObj?.language);
        setValue('middle_name', newObj?.middle_name);
        setValue('family_name', newObj?.family_name);
        setValue('salutation', newObj?.salutation);
        setValue('gender', newObj?.gender);
        setValue('date_of_birth', newObj?.date_of_birth);
        setValue('phone', newObj?.phone);
        setValue('email', newObj?.email);
        setValue('marital_status', newObj?.marital_status);
        setValue('location', newObj?.location);
        setValue('iqama_id_no', true);
        setValue('bill_type', true);
        setValue('country_id', true);
        setValue('first_name', true);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);
  const watchedBooleanFields = watch(booleanFields);

  const handleRequiredFields = (data) => {
    dispatch(
      UpdatePatientSettings({
        keyword: 'required_field',
        value: {
          language: data?.language || false,
          middle_name: data?.middle_name || false,
          family_name: data?.family_name || false,
          gender: data?.gender || false,
          salutation: data?.salutation || false,
          date_of_birth: data?.date_of_birth || false,
          phone: data?.phone || false,
          email: data?.email || false,
          marital_status: data?.marital_status || false,
          location: data?.location || false,
          iqama_id_no: true,
          bill_type: true,
          country_id: true,
          first_name: true,
        },
      })
    );
  };

  useEffect(() => {
    const allChecked = watchedBooleanFields.every((value) => value === true);
    setValue('check_all', allChecked);
  }, [watchedBooleanFields, setValue]);

  const handleCheckAll = (e) => {
    const isChecked = e.target.checked;
    const defaultCheckedFields = ['country_id', 'first_name', 'iqama_id_no', 'bill_type'];
    booleanFields.forEach((field) => {
      if (defaultCheckedFields.includes(field)) {
        // Always keep these fields checked
        setValue(field, true);
      } else {
        setValue(field, isChecked);
      }
    });
  };

  return (
    <Grid container component="form" noValidate marginTop onSubmit={handleSubmit((data) => handleRequiredFields(data))}>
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
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>1</BadgeCom>
          <Typography variant="body">{t('Nationality')}</Typography>
        </Box>

        <MuiSwitch
          name="country_id"
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>7</BadgeCom>
          <Typography variant="body">{t('Language')}</Typography>
        </Box>

        <MuiSwitch
          name="language"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>2</BadgeCom>
          <Typography variant="body">{t('Title')}</Typography>
        </Box>
        <MuiSwitch
          name="salutation"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>8</BadgeCom>
          <Typography variant="body">{t('First Name')}</Typography>
        </Box>

        <MuiSwitch
          name="first_name"
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>3</BadgeCom>
          <Typography variant="body">{t('Middle Name')}</Typography>
        </Box>

        <MuiSwitch
          name="middle_name"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>9</BadgeCom>
          <Typography variant="body">{t('Family Name')}</Typography>
        </Box>

        <MuiSwitch
          name="family_name"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>4</BadgeCom>
          <Typography variant="body">{t('Gender')}</Typography>
        </Box>

        <MuiSwitch
          name="gender"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>10</BadgeCom>
          <Typography variant="body">{t('Date Of Birth')}</Typography>
        </Box>

        <MuiSwitch
          name="date_of_birth"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>5</BadgeCom>
          <Typography variant="body">{t('Phone Number')}</Typography>
        </Box>

        <MuiSwitch
          name="phone"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>11</BadgeCom>
          <Typography variant="body">{t('Email')}</Typography>
        </Box>

        <MuiSwitch
          name="email"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>6</BadgeCom>
          <Typography variant="body">{t('Marital Status')}</Typography>
        </Box>

        <MuiSwitch
          name="marital_status"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>12</BadgeCom>
          <Typography variant="body">{t('Location')}</Typography>
        </Box>

        <MuiSwitch
          name="location"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>7</BadgeCom>
          <Typography variant="body">{t('Iqama No. ID')}</Typography>
        </Box>

        <MuiSwitch
          name="iqama_id_no"
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} sx={itemStyle}>
        <Box sx={childStyle}>
          <BadgeCom>14</BadgeCom>
          <Typography variant="body">{t('Bill Type')}</Typography>
        </Box>

        <MuiSwitch
          name="bill_type"
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} textAlign="right">
        <MuiSubmitBtn variant="contained" text={t('update')} />
      </Grid>
    </Grid>
  );
};

export default RequiredFieldsMain;

const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const pStyle = { display: 'flex', alignItems: 'center' };
const childStyle = { display: 'flex', alignItems: 'center', gap: 1 };
