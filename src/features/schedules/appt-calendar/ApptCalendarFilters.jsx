import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Autocomplete,
  Checkbox,
  Chip,
  CircularProgress,
  FormControlLabel,
  Grid,
  InputAdornment,
  TextField,
} from '@mui/material';
import { t } from 'i18next';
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
import moment from 'moment';
import { debounceFunc } from 'src/constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleSearchApptFilters } from '../pages/appointments/config/AppointmentSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetApptStatus } from '../add-update-appt/config/AddUpdateApptApi';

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
    // waitingApptCount,
  } = useSelector((state) => state.ApptCalendarSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_information } = roleHasPermissionList;
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';

  const [isShow, setIsShow] = useState(true);
  const [staff, setStaff] = useState('');
  const [patientName, setPatientName] = useState('');
  const [loading, setLoading] = useState(false);
  // const [apptStatusList, setApptStatusList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (calendarStaffList?.length === 0) {
      dispatch(CalendarStaff())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const findOne = data?.data?.find((i) => i?.id === userData?.id);
            if (findOne?.id) {
              handleDoctorChange([findOne]);
              dispatch(
                handleSearchApptFilters({
                  check: 'staff_id',
                  value: findOne,
                })
              );
            }
          }
        });
    }
    dispatch(GetApptStatus('Appointment Calendar Filter'));
  }, []);

  const handleCalendarApi = (dObj) => {
    var docIds = dObj?.practitioner_id?.map((i) => i?.id);
    var docAMAids = dObj?.practitioner_id?.map((i) => i?.allow_multiple_appointments)?.toString();
    // toast.warn('Please select practitioner to view appointments.');
    if (!dObj?.practitioner_id) return;
    if (viewType === 'agenda') {
      dObj.practitioner_id = docIds;
      dObj.date = moment(dObj?.date).format('DD-MM-YYYY');
      dispatch(CalendarApptsListView(dObj));
    } else if (viewType === 'day') {
      dObj.practitioner_id = docIds;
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
        practitioner_id: docIds,
        sub_speciality_id: dObj?.sub_speciality_id,
        allow_multiple_appointments: docAMAids,
      };
      dispatch(CalendarApptsWeekMonthView(body));
    }
  };

  const handleDocApi = (newValue) => {
    var lastItem = newValue[newValue?.length - 1];
    if (!lastItem?.id) return;
    dispatch(
      CalendarSpStaff({
        date: apptFilterObj?.appt_date ? moment(apptFilterObj?.appt_date).format('DD-MM-YYYY') : '',
        practitioner_id: lastItem?.id,
        allow_multiple_appointments: lastItem?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const body = {
            date: apptFilterObj?.appt_date,
            patient_id: apptFilterObj?.patient_id,
            appointment_status: apptFilterObj?.appt_status?.id === 999 ? '' : apptFilterObj?.appt_status?.id,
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
    if (newValue?.length > 0) {
      handleDocApi(newValue);
    } else {
      // handleSp(null);
    }
  };

  const handleSp = (newValue) => {
    var subSpValue = null;
    if (newValue?.id !== -1) {
      const findObj = calendarSpList?.find((i) => i?.id === newValue?.id);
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
      appointment_status: apptFilterObj?.appt_status?.id === 999 ? '' : apptFilterObj?.appt_status?.id,
      practitioner_id: apptFilterObj?.staff_id || [],
      sub_speciality_id: subSpValue,
    };
    handleCalendarApi(body);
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
      appointment_status: apptFilterObj?.appt_status?.id === 999 ? '' : apptFilterObj?.appt_status?.id,
      practitioner_id: apptFilterObj?.staff_id || '',
      sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    };
    handleCalendarApi(body);
  };

  const handleApptStatus = (newValue) => {
    dispatch(
      handleAptFilterBody({
        check: 'apptStatus',
        newValue: newValue,
      })
    );
    const body = {
      date: apptFilterObj?.appt_date,
      patient_id: apptFilterObj?.patient_id,
      appointment_status: newValue?.id === 999 ? '' : newValue?.id,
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

    var dArr = apptFilterObj?.staff_id?.map((i) => {
      return {
        practitioner_id: i?.id,
        allow_multiple_appointments: i?.allow_multiple_appointments,
      };
    });

    dispatch(
      GetStaffRoster({
        date: dateValue,
        business_unit_id: buID,
        practitioner: dArr,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const body = {
            date: dateValue,
            patient_id: apptFilterObj?.patient_id,
            appointment_status: apptFilterObj?.appt_status?.id === 999 ? '' : apptFilterObj?.appt_status?.id,
            practitioner_id: apptFilterObj?.staff_id || '',
            sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
          };
          handleCalendarApi(body);
        }
      });
  };

  const handleDateBlur = () => {};

  const handleReset = () => {};

  const Tags = (tagValue, getTagProps) =>
    tagValue?.slice(0, 1)?.map((option, index) => {
      return (
        <>
          <Chip {...getTagProps({ index })} label={option?.name} />
          {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
        </>
      );
    });

  const CustomOptions = (props, option, { selected }) => {
    return (
      <li {...props}>
        <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
      </li>
    );
  };
  const InputField = (params) => <TextField focused {...params} label="Practitioners" placeholder="Choose" />;

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  const filters = (
    <>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={calendatDocStyle}
          limitTags={1}
          size="small"
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          options={calendarStaffList || []}
          disableCloseOnSelect
          value={apptFilterObj?.staff_id}
          onChange={(_, data) => handleDoctorChange(data)}
          renderTags={Tags}
          getOptionLabel={(option) => option?.name}
          renderOption={CustomOptions}
          renderInput={InputField}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          id="sp_id"
          size="small"
          disableClearable
          disablePortal
          disabled={apptFilterObj?.staff_id?.length === 0}
          options={calendarSpList}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={apptFilterObj?.sp_id}
          onChange={(_, value) => {
            handleSp(value);
          }}
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('speciality')}
              variant="outlined"
              placeholder="Choose"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('date')}
          selected={apptFilterObj?.appt_date}
          onChange={(date) => handleDateChange(date)}
          disabled={apptFilterObj?.staff_id?.length === 0}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          id="appointment_status"
          size="small"
          disableClearable
          disablePortal
          disabled={apptFilterObj?.staff_id?.length === 0}
          options={[{ id: 999, name: 'All' }, ...apptStatusList]}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={apptFilterObj?.appt_status || { id: 999, name: 'All' }}
          onChange={(_, value) => {
            handleApptStatus(value);
          }}
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('appointment_status')}
              variant="outlined"
              placeholder="Choose"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          ref={patientRef}
          id="patient_id"
          disabled={apptFilterObj?.staff_id?.length === 0}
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
                label={t('patient')}
                placeholder={t('search_patient_by_placeholder')}
              />
            );
          }}
        />
      </Grid>
      {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField label="" disabled={true} inputValue={`${t('waiting_appt')}: ${waitingApptCount || 0}`} />
      </Grid> */}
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

const calendatDocStyle = {
  '&  .MuiAutocomplete-input': {
    // height: '1rem',
  },
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '14px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
