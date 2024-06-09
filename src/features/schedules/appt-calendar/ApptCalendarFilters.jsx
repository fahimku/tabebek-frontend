import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Autocomplete,
  Box,
  CircularProgress,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import { t } from 'i18next';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { handleApptCalDate, handleAptFilterBody } from './config/ApptCalendarSlice';
import { useSelector } from 'react-redux';
import {
  CalendarApptsDayView,
  CalendarApptsListView,
  CalendarApptsMonthView,
  CalendarApptsWeekMonthView,
  CalendarApptsWeekView,
  CalendarPatient,
  CalendarSpStaff,
  CalendarStaff,
  GetStaffRoster,
} from './config/ApptCalendarApi';
import { doctorList, spClasStyle } from '../styles';
import moment from 'moment';
import { debounceFunc } from 'src/constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { toast } from 'react-toastify';
import DatePicker from 'react-datepicker';
import { handleSearchApptFilters } from '../pages/appointments/config/AppointmentSlice';
import MuiTextField from 'src/components/form/MuiTextField';

const ApptCalendarFilters = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const patientRef = useRef('');
  const {
    apptFilterObj,
    calendarStaffList,
    calendarSpList,
    calendarSubSpList,
    calendarPatientList,
    viewType,
    waitingApptCount,
  } = useSelector((state) => state.ApptCalendarSlice);

  const [isShow, setIsShow] = useState(true);
  const [staff, setStaff] = useState('');
  const [patientName, setPatientName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (calendarStaffList?.length === 0) {
      dispatch(CalendarStaff())
        .unwrap()
        .then(({ data }) => {
          if (data?.success && data?.data?.length === 1) {
            handleDoctorChange(data?.data[0]);
            dispatch(
              handleSearchApptFilters({
                check: 'staff_id',
                value: data?.data[0],
              })
            );
          }
        });
    }
  }, []);

  const handleCalendarApi = (dObj) => {
    // toast.warn('Please select practitioner to view appointments.');
    if (!dObj?.practitioner_id) return;
    if (viewType === 'agenda') {
      dObj.practitioner_id = dObj?.practitioner_id?.id;
      dObj.date = moment(dObj?.date).format('DD-MM-YYYY');
      dispatch(CalendarApptsListView(dObj));
    } else if (viewType === 'day') {
      dObj.practitioner_id = dObj?.practitioner_id?.id;
      dObj.date = moment(dObj?.date).format('DD-MM-YYYY');
      dispatch(CalendarApptsDayView(dObj));
    } else if (viewType === 'week') {
      const newStartDate = moment(dObj?.date).startOf(viewType).toDate();
      const newEndDate = moment(dObj?.date).endOf(viewType).toDate();
      const body = {
        start_date: moment(newStartDate).format('DD-MM-YYYY'),
        end_date: moment(newEndDate).format('DD-MM-YYYY'),
        patient_id: dObj?.patient_id,
        appointment_status: dObj?.appointment_status,
        practitioner_id: dObj?.practitioner_id?.id,
        sub_speciality_id: dObj?.sub_speciality_id,
        allow_multiple_appointments: dObj?.practitioner_id?.allow_multiple_appointments,
      };
      dispatch(CalendarApptsWeekMonthView(body));
    }
  };

  const handleDocApi = (newValue) => {
    dispatch(
      CalendarSpStaff({
        date: apptFilterObj?.appt_date ? moment(apptFilterObj?.appt_date).format('DD-MM-YYYY') : '',
        practitioner_id: newValue?.id,
        allow_multiple_appointments: newValue?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const body = {
            date: apptFilterObj?.appt_date,
            patient_id: apptFilterObj?.patient_id,
            appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
            practitioner_id: newValue,
            sub_speciality_id: '',
          };
          handleCalendarApi(body);
        }
      });
  };

  const handleDoctorChange = (newValue) => {
    dispatch(
      handleAptFilterBody({
        check: 'staff',
        newValue,
      })
    );
    if (newValue) {
      handleDocApi(newValue);
    } else {
      handleSp(null);
    }
  };

  const handleSp = (newValue) => {
    if (subSpValue) {
      var subSpValue = null;
      if (newValue !== -1) {
        const findObj = calendarSpList?.find((i) => i?.id === newValue);
        subSpValue = findObj?.sub_specialities?.length > 0 ? findObj?.sub_specialities[0]?.id : '';
      } else {
        subSpValue = '';
      }
      dispatch(
        handleAptFilterBody({
          check: 'sp',
          newValue,
          subSpValue,
        })
      );
      const body = {
        date: apptFilterObj?.appt_date,
        patient_id: apptFilterObj?.patient_id,
        appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
        practitioner_id: apptFilterObj?.staff_id || '',
        sub_speciality_id: subSpValue,
      };
      handleCalendarApi(body);
    }
  };

  //  call debounce callback for search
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

  const handlePatientChange = (newValue) => {
    dispatch(
      handleAptFilterBody({
        check: 'patient',
        newValue,
      })
    );
    const body = {
      date: apptFilterObj?.appt_date,
      patient_id: newValue?.id || '',
      appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
      practitioner_id: apptFilterObj?.staff_id || '',
      sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    };
    handleCalendarApi(body);
  };

  const handleApptStatus = (newValue) => {
    dispatch(
      handleAptFilterBody({
        check: 'apptStatus',
        newValue,
      })
    );
    const body = {
      date: apptFilterObj?.appt_date,
      patient_id: apptFilterObj?.patient_id,
      appointment_status: newValue === 'All' ? '' : newValue,
      practitioner_id: apptFilterObj?.staff_id || '',
      sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    };
    handleCalendarApi(body);
  };

  const handleDateChange = (newValue) => {
    const dateValue = newValue ? newValue : new Date();
    dispatch(
      handleAptFilterBody({
        check: 'apptDate',
        newValue: dateValue,
      })
    );
    dispatch(handleApptCalDate(dateValue));
    dispatch(
      GetStaffRoster({
        practitioner_id: apptFilterObj?.staff_id,
        date: moment(dateValue).format('DD-MM-YYYY'),
        allow_multiple_appointments: apptFilterObj?.staff_id?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const body = {
            date: dateValue,
            patient_id: apptFilterObj?.patient_id,
            appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
            practitioner_id: apptFilterObj?.staff_id || '',
            sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
          };
          handleCalendarApi(body);
        }
      });
  };

  const handleDateBlur = () => {};

  const handleReset = () => {};

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        } - ${option?.phone || ''} `
      : '';

  const filters = (
    <>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="staff_id"
          // sx={doctorList}
          options={calendarStaffList}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={apptFilterObj?.staff_id || ''}
          onChange={(_, data) => handleDoctorChange(data)}
          inputValue={staff}
          onInputChange={(_, value) => setStaff(value)}
          renderInput={(params) => (
            <TextField {...params} id="staff_id" label="Practitioner" placeholder="Choose" focused variant="outlined" />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <FormControl
          focused
          fullWidth
          //  sx={spClasStyle}
        >
          <InputLabel>Speciality</InputLabel>
          <Select
            label="speciality"
            size="small"
            disabled={!apptFilterObj?.staff_id?.id}
            value={apptFilterObj?.sp_id}
            onChange={(e) => handleSp(e.target.value)}
          >
            {calendarSpList?.map((item) => (
              <MenuItem value={item?.id}>{item?.speciality_name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker label="Date">
          <DatePicker
            selected={apptFilterObj?.appt_date}
            onChange={(date) => handleDateChange(date)}
            className="custom-date-picker"
            disabled={!apptFilterObj?.staff_id?.id}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <FormControl
          focused
          fullWidth
          // sx={spClasStyle}
        >
          <InputLabel>{t('Appointment Status')}</InputLabel>
          <Select
            label={t('Appointment Status')}
            size="small"
            disabled={!apptFilterObj?.staff_id?.id}
            value={apptFilterObj?.appt_status}
            onChange={(e) => handleApptStatus(e.target.value)}
          >
            {apptStatusList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          ref={patientRef}
          id="patient_id"
          // sx={doctorList}
          disabled={!apptFilterObj?.staff_id?.id}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={apptFilterObj?.patient_id || ''}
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
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField label="" disabled={true} inputValue={`Waiting Appointments: ${waitingApptCount || 0}`} />
      </Grid>
    </>
  );

  return (
    <>
      <Grid container marginTop={0} spacing={2}>
        {isShow ? filters : ''}
      </Grid>
    </>
  );
};

export default ApptCalendarFilters;

const apptStatusList = ['All', 'Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show'];

{
  /* <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Filters')}</HeadTitle>
            <Wrapper>
              <IconButton
                sx={{
                  backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
                  color: (t) => (isShow ? t.palette.secondary.main : ''),
                }}
                onClick={() => setIsShow(!isShow)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton onClick={() => handleReset()}>
                <FilterAltOffIcon />
              </IconButton>
            </Wrapper>
          </TitleWrapper>
        </Grid> */
}

{
  /* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
<FormControl
  focused
  fullWidth
>
  <InputLabel>{t('Sub Speciality')}</InputLabel>
  <Select
    label={t('Sub Speciality')}
    size="small"
    value={apptFilterObj?.sub_sp_id}
    onChange={(e) => handleSubSp(e.target.value)}
  >
    {calendarSubSpList?.map((item) => (
      <MenuItem value={item?.id}>{item?.name}</MenuItem>
    ))}
  </Select>
</FormControl>
</Grid> */
}

// const handleSubSp = (newValue) => {
//   dispatch(
//     handleAptFilterBody({
//       check: 'subSp',
//       newValue,
//     })
//   );

//   const body = {
//     date: apptFilterObj?.appt_date ? moment(apptFilterObj?.appt_date).format('DD-MM-YYYY') : '',
//     patient_id: apptFilterObj?.patient_id,
//     appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
//     practitioner_id: apptFilterObj?.staff_id?.id || '',
//     sub_speciality_id: newValue === -1 ? '' : newValue,
//   };
//   handleCalendarApi(body);
// };
