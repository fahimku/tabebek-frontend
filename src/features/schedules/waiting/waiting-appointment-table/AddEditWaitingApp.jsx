import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { Autocomplete, Box, CircularProgress, Grid, InputAdornment, MenuItem, TextField, Typography } from '@mui/material';

import MuiDialog from 'src/components/form/MuiDialog';
import DatePicker from 'react-datepicker';

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSelect from 'src/components/form/MuiSelect';
import {
  CalendarPatient,
  CalendarSpStaff,
  CalendarStaff,
} from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import MuiTextField from 'src/components/form/MuiTextField';
import { addApptWaiting, filterClassRecurringAppt, updateApptWaiting } from '../configs/WaitingAppointmentApi';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import { toast } from 'react-toastify';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const AddEditWaitingApp = ({
  setShow,
  show,
  mode,
  fetchList,
  setMode,
  handleSubmit,
  control,
  setValue,
  watch,
  viewMode,
  reset,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [classList, setClassList] = useState([]);
  const [classLoading, setClassLoading] = useState(false);
  const { calendarStaffList, calendarSpList, calendarSubSpList, calendarPatientList } = useSelector(
    (state) => state.ApptCalendarSlice
  );

  useEffect(() => {
    dispatch(CalendarStaff());
  }, []);

  const [patientName, setPatientName] = useState('');
  const [loading, setLoading] = useState(false);
  const patientRef = useRef('');

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(
          CalendarPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setLoading(false);
        });
      }
    }, 1000),
    []
  );

  useEffect(() => {
    if (watch('type') !== 'Class') {
      return;
    }

    let supSp;
    if (watch('speciality_id').id === -1) {
      supSp = [];
      calendarSpList.map((v) => {
        if (v.id !== -1) {
          supSp.push(v.sub_specialities[0].id);
        }
      });
      supSp = supSp.toString();
    } else {
      supSp =
        (watch('speciality_id') &&
          watch('speciality_id')?.sub_specialities &&
          watch('speciality_id')?.sub_specialities.length > 0 &&
          watch('speciality_id')?.sub_specialities[0]?.id) ||
        '';
    }

    setClassLoading(true);

    dispatch(
      filterClassRecurringAppt({
        appointment_date: moment(watch('appointment_date')).format('DD-MM-YYYY'),
        staff_id: watch('staff_id').id,
        sub_speciality_id: supSp,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setClassList(data?.data);
        }
        setClassLoading(false);
      });
  }, [watch('type'), watch('appointment_date'), watch('speciality_id')]);

  // const pName = (option) =>
  //   option?.patient_mrn
  //     ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
  //         option?.family_name || ''
  //       } - ${option?.phone || ''} `
  //     : '';
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${option?.family_name || ''
      } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  const handlePatientChange = (newValue) => {
    setValue('patient_id', newValue);
  };

  const handleSubmitDataApi = (data) => {
    if (!data?.patient_id) {
      return toast.warning('please select patient');
    }
    if (!data?.sequence || Number(data?.sequence) < 1) {
      return toast.warning('please add proper sequence');
    }

    // let sp = [];
    // let subSp = [];
    // if (data?.speciality_id?.id === -1) {
    // calendarSpList.map((v) => {
    //   if (v.id !== -1) {
    //     sp.push(v.id);
    //     subSp.push(v.sub_specialities[0].id);
    //   }
    // });
    // } else {
    // sp = data?.speciality_id?.id;
    // subSp =
    //   data?.speciality_id?.sub_specialities &&
    //   data?.speciality_id?.sub_specialities.length > 0 &&
    //   data?.speciality_id?.sub_specialities[0]?.id;
    // }

    const body = {
      // speciality_id: sp.toString(),
      // sub_speciality_id: subSp.toString(),
      appointment_date: moment(data.appointment_date).format('DD-MM-YYYY'),
      patient_id: data?.patient_id?.country_information ? data?.patient_id?.id : data?.patient_id?.patient_id,
      speciality_id: data?.speciality_id?.id,
      sub_speciality_id:
        data?.speciality_id?.sub_specialities &&
        data?.speciality_id?.sub_specialities.length > 0 &&
        data?.speciality_id?.sub_specialities[0]?.id,

      staff_id: data?.staff_id?.id,
      priority: data?.priority,
      sequence: data?.sequence,
      note: data?.note,
      type: data?.type, //Class/Appointment
      class_id: data?.class_recurring_id?.class_id || '', // getting class_id
      class_recurring_id: data?.class_recurring_id?.id || '', // normal id
    };

    dispatch(mode === 'add' ? addApptWaiting(body) : updateApptWaiting({ id: data.id, ...body }))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          reset();
          setShow(false);
          setMode('');
          fetchList();
        }
      });
  };

  useEffect(() => {
    if (mode !== 'add') {
      dispatch(
        CalendarSpStaff({
          date: moment().format('DD-MM-YYYY'),
          practitioner_id: watch('staff_id')?.id,
          allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
        })
      );
    }
  }, [mode]);

  return (
    <MuiDialog
      close={() => {
        setShow(!show);
        setMode('');
        reset();
      }}
      open={show}
      title={mode === 'add' ? t('Add Appointment Waiting') : viewMode ? t('View Appointment Waiting') : t('Edit Appointment Waiting')}
      size="md"
      height="30rem"
    >
      <Grid
        container
        spacing={2}
        component="form"
        marginTop
        noValidate
        onSubmit={handleSubmit((data) => handleSubmitDataApi(data))}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            getOptionLabel={(option) => option.name || ''}
            disabled={viewMode}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}
            changehandler={(newValue) => {
              dispatch(
                CalendarSpStaff({
                  date: moment().format('DD-MM-YYYY'),
                  practitioner_id: newValue?.id,
                  allow_multiple_appointments: newValue?.allow_multiple_appointments,
                })
              )
                .unwrap()
                .then(({ data, success }) => {
                  if (success) setValue('speciality_id', data.data[1] || '');
                });
            }}
            list={calendarStaffList}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            disabled={!watch('staff_id') || viewMode}
            disableClearable={true}
            list={calendarSpList.filter((v, i) => {
              return i !== 0;
            })}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            changehandler={(newValue) => { }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <Autocomplete
            size="small"
            id="patient_id"
            name="patient_id"
            ref={patientRef}
            disabled={viewMode}
            options={calendarPatientList}
            getOptionLabel={(option) => pName(option) || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            value={watch('patient_id') || ''}
            onChange={(_, data) => handlePatientChange(data)}
            inputValue={patientName}
            onInputChange={(_, value) => {
              patientRef.current = value;
              setPatientName(value);
            }}
            renderInput={(params) => {
              params.inputProps.onKeyDown = (e) => handlePatientSearch(e);
              params.InputProps.endAdornment = (
                <>
                  <InputAdornment position="end">
                    {loading && <CircularProgress color="inherit" size={20} />}
                  </InputAdornment>
                  {params.InputProps.endAdornment}
                </>
              );
              return (
                <TextField
                  {...params}
                  variant="outlined"
                  size="small"
                  focused
                  label="Patient"
                  placeholder="Search patient by name/ MRN/ Phone/ ID"
                />
              );
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiTextField
            name="patient_mrn"
            inputValue={watch('patient_id')?.patient_mrn || ''}
            disabled={true}
            label={t('Patient MRN No')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiTextField
            name="Phone"
            label={t('Phone')}
            disabled={true}
            inputValue={watch('patient_id')?.phone || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="priority"
            label={t('Priority')}
            disableClearable={true}
            disabled={viewMode}
            list={['VIP', 'High', 'Medium', 'Low']}
            inputValue={watch()}
            getOptionLabel={(option) => option || ''}
            changehandler={(newValue) => { }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiTextField
            name="sequence"
            type="number"
            label={t('Sequence')}
            disabled={viewMode}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiSelect
            name="type"
            label={t('Type')}
            disabled={viewMode || !watch('staff_id') || !watch('speciality_id') ? true : false}
            control={control}
            rules={{
              required: true,
            }}
          >
            {['Appointment', 'Class']?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>

        <Grid item xs={12} md={4}>
          <CustomDatePicker
            label={t('Appointment Date')}
            selected={watch('appointment_date')}
            disabled={viewMode}
            onChange={(date) => {
              setValue('appointment_date', date);
              setValue('class_recurring_id', '');
            }}
          />
        </Grid>

        {watch('type') === 'Class' && (
          <Grid item xs={12}>
            <MuiAutoComplete
              name="class_recurring_id"
              label={t('Class Recurring')}
              loading={classLoading}
              disabled={classLoading || viewMode}
              getOptionLabel={(option) => (option.code && option.name ? option.code + '-' + option.name : '')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disableClearable={true}
              // changehandler={(newValue) => {
              //   // setValue('class_id', newValue.class_id);
              // }}
              list={classList || []}
              control={control}
              rules={{
                required: watch('type') === 'Class',
              }}
            />
          </Grid>
        )}
        <Grid item xs={12}>
          <MuiTextField
            name="note"
            label={t('Note')}
            disabled={viewMode}
            rows={3}
            multiline={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={12} display={'flex'} justifyContent={'flex-end'}>
          <MuiSubmitBtn width="6rem" height="2.2rem" text={t('Save')} disabled={viewMode} />
        </Grid>
      </Grid>
      <Box mb={2} sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <Box sx={prvNxtApptStyle}>
          <Typography className="txt1Style">{t('Upcomoing Appointment')}:</Typography>
          <Typography
            className="txt2Style"
          //  onClick={() => handleViewNxtAppt()}
          >
            {/* {`Appt - ${nxtApptObj?.appointment_id || ''} with ${nxtApptObj?.staff_information?.name || ''} at ${nxtApptObj?.appointment_date ? moment(nxtApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(nxtApptObj?.start_time)}, `}
            <span style={{ color: nxtApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
              {nxtApptObj?.appt_status_information?.name || ''}
            </span> */}
            Appt - 192665
            {`.`}
          </Typography>
        </Box>


      </Box>
    </MuiDialog>
  );
};

export default AddEditWaitingApp;
export const prvNxtApptStyle = {
  width: 'fit-content',
  '.txt1Style': {
    fontSize: '13px',
    fontWeight: '500',
  },
  '.txt2Style': {
    fontSize: '12px',
    color: '#000',
    textDecoration: 'none',
    cursor: 'pointer',
    '&:hover': {
      color: ' #fe506a !important',
      // fontWeight: '500',
      cursor: 'pointer',
    },
  },
};
