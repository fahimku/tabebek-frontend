import React from 'react';
import { Box, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import MuiSelect from 'src/components/form/MuiSelect';
import { handlePresentIllnessList } from 'src/features/clinical/config/ClinicalSlice';
import { getToday } from 'src/constants/helper';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const AddUpdateIllness = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      location: '',
      duration: '',
      duration_type: '',
      quality: '',
      date_of_onset: getToday(),
      context: '',
      sign: '',
      severity: '',
      modifying_factors: '',
      notes: '',
    },
  });

  const handlePresentIllness = (data) => {
    reset();
    setIsDraft(true);
    dispatch(
      handlePresentIllnessList({
        type: 'add',
        newObj: data,
      })
    );
  };
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <PatientHistoryBox>
      <Box className="head">{t('Present illness')}</Box>
      <Box className="body">
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handlePresentIllness)}>
          <Grid item xs={12} md={4}>
            <MuiTextField
              disabled={disabledStatus}
              name="location"
              placeholder={'Enter Value...'}
              label={t('location')}
              required={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              disabled={disabledStatus}
              name="duration"
              label={t('duration')}
              required={true}
              placeholder={'Enter Value...'}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiSelect
              name="duration_type"
              placeholder={'Choose'}
              label={t('duration type')}
              required={true}
              disabled={disabledStatus}
              control={control}
              rules={{
                required: true,
              }}
            >
              {[1, 2, 3, 4].map((item, index) => (
                <MenuItem value={item} key={index}>
                  {item}
                </MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="quality"
              placeholder={'Enter Value...'}
              label={t('quality')}
              required={true}
              control={control}
              disabled={disabledStatus}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiDatePicker
              disabled={disabledStatus}
              name="date_of_onset"
              placeholder={'Enter Value...'}
              label={t('date of onset')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="context"
              label={t('context')}
              placeholder={'Enter Value...'}
              required={true}
              disabled={disabledStatus}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="sign"
              placeholder={'Enter Value...'}
              label={t('sign / symptoms')}
              required={true}
              disabled={disabledStatus}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="severity"
              placeholder={'Enter Value...'}
              label={t('severity')}
              required={true}
              control={control}
              disabled={disabledStatus}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="modifying_factors"
              placeholder={'Enter Value...'}
              label={t('modifying factors')}
              required={true}
              disabled={disabledStatus}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="notes"
              disabled={disabledStatus}
              placeholder={'Enter Value...'}
              label={t('notes')}
              required={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={1}>
            <MuiSubmitBtn text={t('add')} width="5rem" disabled={disabledStatus} />
          </Grid>
        </Grid>
      </Box>
    </PatientHistoryBox>
  );
};

export default AddUpdateIllness;
