import React, { useEffect, useRef } from 'react';
import { CircularProgress, Grid, IconButton, MenuItem } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { debounceFunc } from 'src/constants/helper';
import { AptPatients, SearchAppointment, loadingAppts } from '../../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SearchApptTable from '../search-appt-table/SearchApptTable';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handleSearchApptFilters } from '../../../../config/AppointmentSlice';
import { LoadingButton } from '@mui/lab';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'src/assets/ReactDatePicker.css';
import { CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { handleApptFilterIcons } from 'src/features/schedules/appt-calendar/config/ApptCalendarSlice';

const ApptListView = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const apptListRef = useRef(null);
  const { aptPatientsList, searchAppointmentList, searchApptFilterObj, isApptListReset } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { calendarStaffList, isShowApptFilter, apptListReset } = useSelector((state) => state.ApptCalendarSlice);
  const { control, watch, reset } = useForm({
    defaultValues: {
      start_date: searchApptFilterObj?.start_date,
      end_date: searchApptFilterObj?.end_date || '',
      appointment_status: searchApptFilterObj?.appointment_status,
      patient_id: searchApptFilterObj?.patient_id,
      staff_id: searchApptFilterObj?.staff_id,
    },
  });
  // console.log(searchAppointmentList);

  const [isPatient, setIsPatient] = useState(false);
  const [loading, setLoading] = useState(false);
  const [startPoint, setStartPoint] = useState(0);
  const [totalRows, setTotalRows] = useState(0);

  var body = {
    start_date: moment(searchApptFilterObj?.start_date || '2020-01-01').format('DD-MM-YYYY'),
    end_date: searchApptFilterObj?.end_date ? moment(searchApptFilterObj?.end_date).format('DD-MM-YYYY') : '',
    appointment_status: searchApptFilterObj?.appointment_status || '',
    patient_id: searchApptFilterObj?.patient_id?.id || '',
    staff_id: searchApptFilterObj?.staff_id?.id || '',
    specialty_id: searchApptFilterObj?.specialty_id || '',
    sub_specialty_id: searchApptFilterObj?.sub_specialty_id || '',
    start_point: 0,
    limit: 20,
  };

  const fetchList = () => {
    setLoading(true);

    var docValue = '';
    if (!watch('staff_id')) {
      docValue = calendarStaffList?.map((i) => i?.id);
    } else docValue = [watch('staff_id')?.id];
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
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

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
      staff_id: '',
      specialty_id: '',
      sub_specialty_id: '',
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

  const handleDocList = () => {
    if (calendarStaffList?.length === 0) {
      dispatch(CalendarStaff());
    }
  };

  const handleDoctor = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'staff_id',
        value: newValue,
      })
    );
  };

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
        value: newValue,
      })
    );
  };

  const handleApptStatus = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'appt_status',
        value: newValue,
      })
    );
  };

  const handleStartDate = (newValue) => {
    // console.log('newValue', newValue);
    dispatch(
      handleSearchApptFilters({
        check: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'end_date',
        value: newValue,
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
      } else docValue = [watch('staff_id')?.id];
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

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      // noValidate
      // onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="staff_id"
          label="Practitioner"
          list={calendarStaffList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleDoctor(newValue)}
          onOpen={() => handleDocList()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="patient_id"
          label={t('patient_name')}
          placeholder="Search patient by name/ MRN/ Phone/ ID"
          list={aptPatientsList}
          getOptionLabel={(option) => option?.name || ''}
          onInputChange={(newValue) => handlePatientSearch(newValue)}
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
        <MuiSelect
          name="appointment_status"
          label={t('Appointment Status')}
          changeHandler={(newValue) => handleApptStatus(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {list.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <div className="custom-date-picker-container">
          <label className="custom-date-picker-label focused">Start Date</label>
          <DatePicker
            selected={searchApptFilterObj?.start_date}
            // maxDate={searchApptFilterObj?.end_date}
            onChange={(date) => {
              handleStartDate(date);
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            // className="my-datepicker"
          />
        </div>
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <div className="custom-date-picker-container">
          <label className="custom-date-picker-label focused">End Date</label>
          <DatePicker
            selected={searchApptFilterObj?.end_date}
            // minDate={searchApptFilterObj?.start_date}
            onChange={(date) => {
              handleEndDate(date);
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
          />
        </div>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn
          type="button"
          marginLeft="0px"
          // width="5rem"
          // height="2rem"
          text="Filter"
          onClick={() => handleFilter()}
        />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Grid container>
        {/* <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>Appointments</HeadTitle>
            <Wrapper>
              <IconButton
                sx={{
                  backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
                  color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
                }}
                onClick={() => setIsShowFilter((o) => !o)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton onClick={() => clearFilters()}>
                <FilterAltOffIcon />
              </IconButton>
            </Wrapper>
          </TitleWrapper>
        </Grid> */}
        <Grid item xs={12}>
          {isShowApptFilter ? filters : ''}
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

const list = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show'];
