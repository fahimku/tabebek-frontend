import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import GoBack from 'src/components/ui/GoBack';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, TitleWrapper, boxWrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import AssignPatientSideModal from '../components/assign-patient-side-modal';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { GetClassDocs, GetClassSpeciality } from '../config/ApptClassApi';
import { handleSubSpList } from '../config/ApptClassSlice';
import { getDateFormate, getToday } from 'src/constants/helper';
import AssignServicesSideModal from '../components/assign-services-side-modal';
import AssignedPatients from './assigned-patients';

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
  console.log(apptClassSubSpList);

  const [selectedStaff, setSelectedStaff] = useState([]);

  const handleAddAppClass = (data) => {
    console.log(data);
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
                <GoBack to="/accounts" />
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
            <AssignedPatients />
          </Grid>
          {/* <Grid item xs={12}>
            <AssignServicesSideModal />
          </Grid> */}
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn text="Save" variant="contained" />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateApptClass;
