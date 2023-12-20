import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, boxWrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { AddApptClass, GetBUTiming, GetClassDocs, GetClassSpeciality, UpdateApptClass } from '../config/ApptClassApi';
import { handleClassApptFormData, handleClassApptTime, handleSubSpList } from '../config/ApptClassSlice';
import { getDateFormate, getToday, toSeconds } from 'src/constants/helper';
import AssignedPatients from './assigned-patients/AssignedPatients';
import AssignedGlobalServices from './assigned-global-services/AssignedGlobalServices';

const AddUpdateApptClass = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    BUTimingList,
    apptClassSpList,
    apptClassSubSpList,
    apptClassDoctorList,
    assignPatientJson,
    globalServiceList,
  } = useSelector((state) => state.ApptClassSlice);
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      start_date: getToday(),
      end_date: getToday(),
      start_time: '',
      end_time: '',
      patient_count: '',
      session_count: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
    },
  });

  const handleStartTimeOpen = () => {
    if (!watch('end_date')) setError('end_date', true);
    else if (watch('staff_id')) {
      console.log(watch('staff_id'));
      dispatch(
        handleClassApptTime({
          check: 'docTime',
          doctor: watch('staff_id'),
        })
      );
    } else {
      const body = {
        business_unit_id: userData?.default_login_business_unit_id,
        start_date: getDateFormate(watch('start_date')),
        end_date: getDateFormate(watch('end_date')),
      };
      dispatch(GetBUTiming(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleClassApptTime({
                check: 'buTime',
                start_time: data?.data?.start_time,
                end_time: data?.data?.end_time,
              })
            );
          }
        });
    }
  };

  const handleAddAppClass = (data) => {
    var patientArr = [];
    var serviceArr = [];
    assignPatientJson?.forEach((item) => {
      patientArr.push(item?.patientData?.id);
    });

    // globalServiceList?.forEach((item) => {
    //   serviceArr.push({
    //     id: 115,
    //     patient_id: assignPatientJson?.map((i) => i?.serviceDate?.id === item?.id).toString(),
    //     type: 'global',
    //   });
    // });
    const body = {
      id,
      obj: {
        name: data?.name,
        other_name: data?.other_name,
        patient_count: data?.patient_count,
        session_count: data?.session_count,
        start_date: data?.start_date,
        end_date: data?.end_date,
        start_time: data?.start_time,
        end_time: data?.end_time,
        staff_id: data?.staff_id || '',
        speciality_id: data?.speciality_id?.id || '',
        sub_speciality_id: data?.sub_speciality_id?.id || '',
        patients: [21227, 20182, 19907, 19794, 22165],
        services: [
          {
            id: 115,
            patient_id: '21227,20182, 19907,19794, 22165',
            type: 'global',
          },
          {
            id: 120,
            patient_id: '21227,20182',
            type: 'individual',
          },
        ],
      },
    };

    if (id) {
      dispatch(UpdateApptClass(body))
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
          }
        });
    } else {
      dispatch(AddApptClass(body?.obj))
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
          }
        });
    }
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddAppClass(data))}
        >
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/appointment-classes" />
                {id ? t('Update Class') : t('Add Class')}
              </HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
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
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="other_name"
              label={t('other_name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="patient_count"
              label={t('Patient Count')}
              type="number"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="session_count"
              label={t('Session Count')}
              type="number"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiDatePicker
              name="start_date"
              label={t('Start Date')}
              maxDate={watch('end_date')}
              // handleChange={(newValue) => handleStartDate(newValue)}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              minDate={watch('start_date')}
              handleChange={(newValue) => {
                clearErrors('end_date');
              }}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="start_time"
              label={t('Start Time')}
              disableClearable={true}
              isRequired={true}
              getOptionDisabled={(value) => {
                if (watch('end_time')) {
                  return value?.status || toSeconds(`${value?.time}`) >= toSeconds(`${watch('end_time')?.time}`);
                } else {
                  return false;
                }
              }}
              list={BUTimingList}
              isOptionEqualToValue={(option, value) => option?.time === value?.time}
              getOptionLabel={(option) => option?.time || ''}
              // changehandler={(newValue) => {
              //   dispatch(handleSubSpList(newValue?.sub_specialities));
              // }}
              onOpen={() => handleStartTimeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="end_time"
              label={t('End Time')}
              isRequired={true}
              disableClearable={true}
              getOptionDisabled={(value) => {
                if (watch('start_time')) {
                  return value?.status || toSeconds(`${value?.time}`) <= toSeconds(`${watch('start_time')?.time}`);
                } else {
                  return false;
                }
              }}
              list={BUTimingList}
              isOptionEqualToValue={(option, value) => option?.time === value?.time}
              getOptionLabel={(option) => option?.time || ''}
              // changehandler={(newValue) => {
              //   if(newValue === "" ){

              //   }
              // }}
              onOpen={() => handleStartTimeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              list={apptClassSpList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              changehandler={(newValue) => {
                dispatch(
                  handleClassApptFormData({
                    docId: watch('staff_id')?.id,
                    classificationId: newValue?.classification?.id,
                  })
                );
                setValue('sub_speciality_id', null);
                dispatch(handleSubSpList(newValue?.sub_specialities));
              }}
              onOpen={() => {
                const body = {
                  user_id: userData?.id,
                  business_unit_id: userData?.default_login_business_unit_id,
                };
                dispatch(GetClassSpeciality(body));
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sub_speciality_id"
              label={t('Sub Speciality')}
              list={apptClassSubSpList || []}
              disabled={!watch('speciality_id')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => {
                setValue('staff_id', null);
                const body = {
                  sub_speciality_id: newValue?.id,
                  appointment_date: watch('start_date') ? getDateFormate(watch('start_date')) : '',
                  // practitioner_id: newValue?.id,
                };
                dispatch(GetClassDocs(body));
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="staff_id"
              label={t('Practitioner')}
              list={apptClassDoctorList || []}
              disabled={!watch('sub_speciality_id')}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => {
                dispatch(
                  handleClassApptFormData({
                    docId: newValue?.id,
                    classificationId: watch('speciality_id')?.classification?.id,
                  })
                );
                setValue('start_time', null);
                setValue('end_time', null);
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>Assigned Patients:</HeadTitle>
            </TitleWrapper>
          </Grid>
          <AssignedPatients addPatientCount={watch('patient_count')} />
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>Assigned Global Services:</HeadTitle>
            </TitleWrapper>
          </Grid>
          <AssignedGlobalServices />
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="outlined" type="button" text="Cancel" />
            <MuiSubmitBtn variant="contained" text="Save" />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateApptClass;
