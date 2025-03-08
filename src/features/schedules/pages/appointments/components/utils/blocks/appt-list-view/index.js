import React, { useEffect, useRef } from 'react';
import {
  Chip,
  Autocomplete,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  TextField,
} from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { debounceFunc } from 'src/constants/helper';
import { AptPatients, SearchAppointment, loadingAppts } from '../../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SearchApptTable from '../search-appt-table/SearchApptTable';
import { handleSearchApptFilters } from '../../../../config/AppointmentSlice';
import { LoadingButton } from '@mui/lab';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import { CalendarSpStaff, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { handleApptFilterIcons } from 'src/features/schedules/appt-calendar/config/ApptCalendarSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { handleNotify } from 'src/services/shared/SharedSlice';
import TotalAppointment from './TotalAppointment';
import MuiTextField from 'src/components/form/MuiTextField';

const ApptListView = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const apptListRef = useRef(null);
  const { aptPatientsList, searchAppointmentList, searchApptFilterObj, calendarSpList } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { isNotify } = useSelector((state) => state.SharedSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { calendarStaffList, isShowApptFilter, apptListReset } = useSelector((state) => state.ApptCalendarSlice);
  const { control, watch, reset } = useForm({
    defaultValues: {
      start_date: searchApptFilterObj?.start_date,
      end_date: searchApptFilterObj?.end_date || '',
      appointment_status: searchApptFilterObj?.appt_status?.id || '',
      patient_id: searchApptFilterObj?.patient_id,
      staff_id: searchApptFilterObj?.staff_id,
      appointment_id: searchApptFilterObj?.appointment_id || '',
      speciality_id: searchApptFilterObj?.sp_id,
    },
  });

  console.log({ apptStatusList });

  const [isPatient, setIsPatient] = useState(false);
  const [loading, setLoading] = useState(false);
  const [startPoint, setStartPoint] = useState(0);
  const [totalRows, setTotalRows] = useState(0);
  const [specilaity, setSpeciality] = useState([]);
  // const [apptStatusList, setApptStatusList] = useState([]);

  const listApptRef = useRef(null);

  var body = {
    start_date: moment(searchApptFilterObj?.start_date || '2020-01-01').format('DD-MM-YYYY'),
    end_date: searchApptFilterObj?.end_date ? moment(searchApptFilterObj?.end_date).format('DD-MM-YYYY') : '',
    appointment_status: searchApptFilterObj?.appt_status?.id || '',
    patient_id: searchApptFilterObj?.patient_id?.id || '',
    staff_id: searchApptFilterObj?.staff_id?.map((item) => item?.id) || [],
    specialty_id: searchApptFilterObj?.sp_id?.id || '',
    sub_speciality_id: searchApptFilterObj?.sub_specialty_id || '',
    appointment_number: watch('appointment_id') || '',
    start_point: 0,
    limit: 20,
  };

  const fetchList = () => {
    setLoading(true);

    var docValue = '';
    if (searchApptFilterObj?.staff_id?.length === 0) {
      docValue = [];
    } else docValue = searchApptFilterObj?.staff_id?.map((item) => item?.id) || [];
    body.staff_id = docValue;

    dispatch(SearchAppointment(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isNotify) {
      fetchList();
      if (isNotify) dispatch(handleNotify(false));
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
    dispatch(GetApptStatus('Appointment Listing'));
  }, [isNotify]);

  // const handleApptStatusOpen = () => {
  //   dispatch(GetApptStatus())
  //     ?.unwrap()
  //     .then(({ data }) => {
  //       setApptStatusList([{ id: 0, name: 'All' }, ...data?.data]);
  //     });
  // };

  const clearFilters = () => {
    reset();
    dispatch(
      handleSearchApptFilters({
        check: 'reset',
      })
    );
    setStartPoint(0);
    setLoading(true);
    var body = {
      start_date: moment(new Date()).format('DD-MM-YYYY'),
      end_date: moment(new Date()).format('DD-MM-YYYY'),
      appointment_status: '',
      patient_id: '',
      appointment_number: '',
      staff_id: [],
      specialty_id: '',
      sub_speciality_id: '',
      start_point: 0,
      limit: 20,
    };
    dispatch(SearchAppointment(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
    dispatch(
      handleApptFilterIcons({
        check: 'apptListRefresh',
        value: false,
      })
    );
    if (apptListRef?.current) {
      apptListRef?.current?.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    if (apptListReset) {
      clearFilters();
    }
  }, [apptListReset]);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc((value) => {
      if (value !== '') {
        setIsPatient(true);
        return dispatch(
          AptPatients({
            search: value,
          })
        )
          .unwrap()
          .then(({ data }) => {
            setIsPatient(false);
          });
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'patient_id',
        newValue,
      })
    );
  };

  const handleApptStatus = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'appt_status',
        newValue,
      })
    );
  };

  const handleDocApi = (newValue) => {
    var lastItem = newValue[newValue?.length - 1];
    if (!lastItem?.id) return;
    dispatch(
      CalendarSpStaff({
        date: searchApptFilterObj?.appt_date ? moment(searchApptFilterObj?.appt_date).format('DD-MM-YYYY') : '',
        practitioner_id: lastItem?.id,
        allow_multiple_appointments: lastItem?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpeciality(data?.data);
        }
      });
  };

  const handleStartDate = (newValue) => {
    // console.log('newValue', newValue);
    dispatch(
      handleSearchApptFilters({
        check: 'start_date',
        newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'end_date',
        newValue,
      })
    );
  };

  const handleFilter = () => {
    setStartPoint(0);
    body.start_point = 0;
    fetchList();
    if (apptListRef?.current) {
      apptListRef?.current?.scrollTo(0, 0);
    }
  };

  const handleScroll = (event) => {
    const target = event.target;
    if (
      Math.round(target.scrollHeight - target.scrollTop) === target.clientHeight ||
      Math.round(target.scrollHeight - target.scrollTop) - 1 === target.clientHeight ||
      Math.round(target.scrollHeight - target.scrollTop) + 1 === target.clientHeight
    ) {
      setStartPoint(startPoint + 20);
      setLoading(true);

      body.start_point = startPoint + 20;
      var docValue = '';
      if (!watch('staff_id')) {
        docValue = calendarStaffList?.map((i) => i?.id);
      } else docValue = watch('staff_id')?.id ? [watch('staff_id')?.id] : [];
      body.staff_id = docValue;

      if (searchAppointmentList?.length < totalRows) {
        dispatch(loadingAppts(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setTotalRows(data?.total_rows);
            }
            setLoading(false);
          });
      } else {
        setLoading(false);
      }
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
      handleSearchApptFilters({
        check: 'sp',
        newValue,
        subSpValue,
      })
    );
  };
  const handleDoctorChange = (newValue) => {
    dispatch(
      handleSearchApptFilters({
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
        <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
      </li>
    );
  };
  const InputField = (params) => <TextField focused {...params} label="Practitioners" placeholder="Choose" />;
  // const handleSp = (newValue) => {
  //   var subSpValue = null;
  //   if (newValue?.id !== -1) {
  //     const findObj = calendarSpList?.find((i) => i?.id === newValue?.id);
  //     // subSpValue = findObj?.sub_specialities?.length > 0 ? findObj?.sub_specialities[0]?.id : '';
  //   } else {
  //     subSpValue = '';
  //   }
  //   dispatch(
  //     handleSearchApptFilters({
  //       check: 'sp',
  //       newValue,
  //       // subSpValue,
  //     })
  //   );

  const handleAppointmentId = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'appointment_id',
        newValue,
      })
    );
  };

  // console.log(searchApptFilterObj?.appt_status);\\

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      setStartPoint(0);
      body.start_point = 0;
      fetchList();
      if (apptListRef?.current) {
        apptListRef?.current?.scrollTo(0, 0);
      }
    }
  };

  useEffect(() => {
    if (!listApptRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = listApptRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      ref={listApptRef}
      // noValidate
      // onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={calendatDocStyle}
          limitTags={1}
          size="small"
          options={calendarStaffList || []}
          disableCloseOnSelect
          value={searchApptFilterObj?.staff_id}
          onChange={(_, data) => handleDoctorChange(data)}
          renderTags={Tags}
          getOptionLabel={(option) => option?.name}
          renderOption={CustomOptions}
          renderInput={InputField}
          handleKeyDown={handleKeyDown}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          id="sp_id"
          size="small"
          disableClearable
          disablePortal
          disabled={searchApptFilterObj?.staff_id?.length === 0}
          options={calendarSpList}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={searchApptFilterObj?.sp_id}
          handleKeyDown={handleKeyDown}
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
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_id"
          control={control}
          isRequired={false}
          label="Appointment ID"
          inputValue={searchApptFilterObj?.appointment_id}
          handleKeyDown={handleKeyDown}
          placeholder="123456"
          changehandler={(newValue) => handleAppointmentId(newValue)}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="patient_id"
          label={t('patient_name')}
          placeholder={t('search_patient_by_placeholder')}
          list={aptPatientsList}
          inputValue={searchApptFilterObj?.patient_id}
          getOptionLabel={(option) => option?.name || ''}
          onInputChange={(newValue) => handlePatientSearch(newValue)}
          handleKeyDown={handleKeyDown}
          changehandler={(newValue) => handlePatient(newValue)}
          //   handleKeyDown={(e) => handleSearchKeyDown(e)}
          endIcon={isPatient && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          id="appointment_status"
          size="small"
          disableClearable
          disablePortal
          options={[{ id: 999, name: 'All' }, ...apptStatusList]}
          handleKeyDown={handleKeyDown}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={searchApptFilterObj?.appt_status || { id: 999, name: 'All' }}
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
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={searchApptFilterObj?.start_date}
          handleKeyDown={handleKeyDown}
          // maxDate={searchApptFilterObj?.end_date}
          onChange={(date) => {
            handleStartDate(date);
          }}
        />
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={searchApptFilterObj?.end_date}
          handleKeyDown={handleKeyDown}
          // minDate={searchApptFilterObj?.start_date}
          onChange={(date) => {
            handleEndDate(date);
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn
          type="button"
          marginLeft="0px"
          // width="5rem"
          // height="2rem"
          text={t('filter')}
          onClick={() => handleFilter()}
        />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Grid container>
        <Grid item xs={12}>
          {isShowApptFilter ? filters : ''}
        </Grid>
        <Grid item xs={12} textAlign={'right'} mr={1}>
          <TotalAppointment totalAppointments={totalRows} />
        </Grid>
        <Grid
          item
          xs={12}
          ref={apptListRef}
          marginTop
          sx={{ maxHeight: '70vh', overflowY: 'auto' }}
          onScroll={handleScroll}
        >
          <SearchApptTable tableData={searchAppointmentList} watch={watch} fetchList={fetchList} />
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            '.MuiLoadingButton-root.Mui-disabled': {
              border: 'none',
            },
          }}
        >
          {loading && <LoadingButton loading variant="outlined" />}
        </Grid>
      </Grid>
    </>
  );
};

export default ApptListView;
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
