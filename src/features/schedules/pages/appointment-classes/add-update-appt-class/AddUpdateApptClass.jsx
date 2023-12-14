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
import { AddApptClass, GetClassDocs, GetClassSpeciality, UpdateApptClass } from '../config/ApptClassApi';
import { handleSubSpList } from '../config/ApptClassSlice';
import { getDateFormate, getToday } from 'src/constants/helper';
import AssignedPatients from './assigned-patients/AssignedPatients';
import AssignedGlobalServices from './assigned-global-services/AssignedGlobalServices';

const AddUpdateApptClass = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { apptClassSpList, apptClassSubSpList, apptClassDoctorList } = useSelector((state) => state.ApptClassSlice);
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      start_date: getToday(),
      end_date: '',
      start_time: '',
      end_time: '',
      patient_count: '',
      session_count: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
    },
  });
  // console.log(apptClassSubSpList);

  const [selectedStaff, setSelectedStaff] = useState([]);

  const handleAddAppClass = (data) => {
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
              // handleChange={(newValue) => handleEndDate(newValue)}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="start_time"
              label={t('Time')}
              type="time"
              // changehandler={() => handleChangeToDraftStatus()}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="end_time"
              label={t('Time')}
              type="time"
              // changehandler={() => handleChangeToDraftStatus()}
              isRequired={true}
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
              disableClearable={true}
              list={apptClassSpList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              changehandler={(newValue) => {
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
              disableClearable={true}
              list={apptClassSubSpList || []}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => {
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
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={apptClassDoctorList || []}
              disableCloseOnSelect={true}
              getOptionLabel={(option) => option?.name || ''}
              value={selectedStaff}
              onChange={(_, newValue) => {
                // dispatch(
                //   handleSpSubSpStaff({
                //     check: 'doc',
                //     newData: newValue,
                //   })
                // );
              }}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => <TextField focused {...params} label="Practitioner" placeholder="Choose" />}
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
