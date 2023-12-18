import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import { getToday } from 'src/constants/helper';

const ClassApptDetails = () => {
  const dispatch = useDispatch();
  const { control, setValue, watch, reset } = useForm({
    defaultValues: {
      speciality_id: null,
      sub_specialty_id: null,
      staff_id: null,
      date: getToday(),
      session_per_day: 1,
      session_interval: 'Day',
      duration: '',
      start_time: '',
      expiry_date: null,
    },
  });
  const { classApptSpecialityList, classApptSubSpecialityList, classApptDocList } = useSelector(
    (state) => state.ApptClassSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);
  console.log(userData);

  return (
    <>
      <Grid container spacing={2} marginTop={0} component="form" noValidate>
        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            disableClearable={true}
            list={classApptSpecialityList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            // changehandler={(newValue) => handleBulkSp(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="sub_specialty_id"
            label={t('Sub Speciality')}
            disableClearable={true}
            list={classApptSubSpecialityList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            // changehandler={(newValue) => handleBulkSubSp(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            disableClearable={true}
            list={classApptDocList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            // changehandler={(newValue) => handleBulkDoc(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="appointment_status"
            label={t('Appointment Status')}
            disabled={true}
            inputValue="Scheduled"
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiDatePicker
            name="date"
            label={t('Date')}
            // ispast={true}
            // handleChange={(newValue) => handleBulkDate(newValue)}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="start_time"
            label={t('Start Time')}
            disableClearable={true}
            list={[]}
            isOptionEqualToValue={(option, value) => option?.start_time === value?.start_time}
            getOptionDisabled={(option) => option?.status}
            getOptionLabel={(option) => option?.start_time || ''}
            // changehandler={(newValue) => handleStartTime(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiSelect
            name="duration"
            label={t('Duration')}
            // changeHandler={(newValue) => handleDuration(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          >
            {[1, 2, 3, 4].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="end_time"
            label={t('End Time')}
            disabled={true}
            inputValue={watch('end_time')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiSelect
            name="session_per_day"
            label={t('# Sessions Per Day')}
            // changeHandler={(newValue) => {
            //   dispatch(
            //     handleBulkTimeList({
            //       doctor: watch('staff_id'),
            //       duration: Number(watch('duration')) * Number(newValue),
            //     })
            //   );
            // }}
            control={control}
            rules={{
              required: true,
            }}
          >
            <MenuItem value="">Choose</MenuItem>
            {[1, 2, 3].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiSelect
            name="session_interval"
            label={t('Interval')}
            // changeHandler={(newValue) => handleSessionInterval(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          >
            {intervalList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {weekDaysList?.map((item, index) => (
            <MuiCheckBox
              key={index}
              // name="create_advance_receipt"
              label={item}
              // value={item?.status}
              // changehandler={(newValue) =>
              //   dispatch(
              //     handleWeekDays({
              //       selected: item?.day,
              //       newValue,
              //     })
              //   )
              // }
            />
          ))}
        </Grid>
      </Grid>
    </>
  );
};

export default ClassApptDetails;

const intervalList = ['Day', 'Week'];
const weekDaysList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
