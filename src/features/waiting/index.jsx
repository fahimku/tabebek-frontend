import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Autocomplete,
  Box,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
} from '@mui/material';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddIcon from '@mui/icons-material/Add';
import DatePicker from 'react-datepicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate, debounceFunc } from 'src/constants/helper';
import MuiSelect from 'src/components/form/MuiSelect';
import { reportTableWrapper } from '../reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';
import moment from 'moment';
import AddEditWaitingApp from './waiting-appointment-table/AddEditWaitingApp';
import {
  handleResetWaitingAppointmentsFilters,
  handleWaitingAppointmentsFilters,
} from './configs/WaitingAppointmentSlice';
import { apptWaitingList, filterClassRecurringAppt } from './configs/WaitingAppointmentApi';
import { CalendarPatient, CalendarSpStaff, CalendarStaff } from '../schedules/appt-calendar/config/ApptCalendarApi';
import WaitingAppointmentTable from './waiting-appointment-table';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const WaitingAppointmentMain = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      appointment_date: new Date(),
      patient_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
      priority: '',
      sequence: '',
      note: '',
      id: '',
      type: 'Appointment', //Class/Appointment
      // class_id: '', // getting class_id
      class_recurring_id: '', // normal id
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, reportSpecialityList, reportSubSpecialityList, reportDoctorList, WaitingAppointmentFilters } =
    useSelector((state) => state.WaitingAppointmentSlice);
  const { calendarStaffList, calendarSpList, calendarSubSpList, calendarPatientList } = useSelector(
    (state) => state.ApptCalendarSlice
  );

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedStaff, setSelectedStaff] = useState([]);
  const [speciality, setSpeciality] = useState([]);
  const [classList, setClassList] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [isClear, setIsClear] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [addEditShow, setAddEditShow] = useState(false);
  const [PLoading, setPLoading] = useState(false);
  const [mode, setMode] = useState('');
  const [row, setRow] = useState(null);

  const body = {
    speciality_id: WaitingAppointmentFilters.speciality_id,
    sub_speciality_id: WaitingAppointmentFilters.sub_speciality_id,
    staff_id: WaitingAppointmentFilters.staff_id || '',
    patient_id: WaitingAppointmentFilters.patient_id || '',
    type: WaitingAppointmentFilters.type || '',
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(WaitingAppointmentFilters.start_date) || getDateFormate(getToday()),
    end_date: getDateFormate(WaitingAppointmentFilters.end_date) || getDateFormate(getToday()),
    class_recurring_id: '',
  };

  const fetchList = () => {
    setLoading(true);

    if (WaitingAppointmentFilters.speciality_id.id === -1) {
      body.speciality_id = '';
      body.sub_speciality_id = '';
    } else {
      body.speciality_id = WaitingAppointmentFilters.speciality_id.id || '';
      body.sub_speciality_id =
        (WaitingAppointmentFilters?.speciality_id?.sub_specialities &&
          WaitingAppointmentFilters?.speciality_id?.sub_specialities.length > 0 &&
          WaitingAppointmentFilters?.speciality_id?.sub_specialities[0].id) ||
        '';
    }
    body.priority = WaitingAppointmentFilters.priority || '';

    body.staff_id =
      WaitingAppointmentFilters.staff_id.id ||
      (calendarStaffList && calendarStaffList.length > 0 && calendarStaffList[0].id) ||
      '';
    body.patient_id = WaitingAppointmentFilters.patient_id ? WaitingAppointmentFilters.patient_id?.id : '';
    body.type = WaitingAppointmentFilters.type;
    body.start_date = getDateFormate(WaitingAppointmentFilters.start_date) || '';
    body.end_date = getDateFormate(WaitingAppointmentFilters.end_date) || '';

    dispatch(apptWaitingList(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(CalendarStaff())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          // handleFilter({ check: 'staff_id', value: data?.data[0] });
          fetchList();
          // dispatch(
          //   CalendarSpStaff({
          //     date: moment().format('DD-MM-YYYY'),
          //     practitioner_id: data?.data[0]?.id,
          //     allow_multiple_appointments: data?.data[0]?.allow_multiple_appointments,
          //   })
          // )
          //   .unwrap()
          //   .then(({ data }) => {
          //     if (data.success) {
          //       fetchList();
          //     }
          //   });
        }
      });
  }, []);

  const [patientName, setPatientName] = useState('');
  const patientRef = useRef('');

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setPLoading(true);
        return dispatch(
          CalendarPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setPLoading(false);
        });
      }
    }, 1000),
    []
  );

  const handleFilters = () => {
    setRowsPerPage(10);
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const handleFilter = (args) => {
    dispatch(handleWaitingAppointmentsFilters(args));
  };
  useEffect(() => {
    if (WaitingAppointmentFilters.type !== 'Class') {
      return;
    }
    dispatch(
      filterClassRecurringAppt({
        appointment_date: getDateFormate(WaitingAppointmentFilters.appointment_date),
        staff_id: WaitingAppointmentFilters?.staff_id?.id,
        sub_speciality_id:
          (WaitingAppointmentFilters?.speciality_id &&
            WaitingAppointmentFilters?.speciality_id?.sub_specialities.length > 0 &&
            WaitingAppointmentFilters?.speciality_id?.sub_specialities[0]?.id) ||
          '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) setClassList(data?.data);
      });
  }, [WaitingAppointmentFilters.type, WaitingAppointmentFilters.appointment_date]);

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={6} md={3}>
        <Autocomplete
          label={t('Practitioner')}
          value={WaitingAppointmentFilters.staff_id || ''}
          getOptionLabel={(option) => option.name || ''}
          isOptionEqualToValue={(option, value) => option?.name === value?.name}
          disableClearable={false}
          size="small"
          onChange={(_, newValue) => {
            handleFilter({ check: 'staff_id', value: newValue });
            handleFilter({ check: 'speciality_id', value: { id: -1, speciality_name: 'All' } });
            dispatch(
              CalendarSpStaff({
                date: moment().format('DD-MM-YYYY'),
                practitioner_id: newValue?.id,
                allow_multiple_appointments: newValue?.allow_multiple_appointments,
              })
            );
          }}
          options={calendarStaffList || []}
          renderInput={(params) => (
            <TextField focused {...params} size="small" label="Practitioner" placeholder="Select Practitioner ..." />
          )}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          label={t('Speciality')}
          disabled={!WaitingAppointmentFilters.staff_id}
          value={WaitingAppointmentFilters.speciality_id || ''}
          getOptionLabel={(option) => option.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.speciality_name === value?.speciality_name}
          disableClearable={true}
          size="small"
          onChange={(_, newValue) => {
            handleFilter({ check: 'speciality_id', value: newValue });
          }}
          options={calendarSpList || []}
          renderInput={(params) => (
            <TextField focused {...params} size="small" label="Speciality" placeholder="Select Speciality ..." />
          )}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          size="small"
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={WaitingAppointmentFilters.patient_id || ''}
          onChange={(_, data) => {
            handleFilter({ check: 'patient_id', value: data });
          }}
          // inputValue={WaitingAppointmentFilters.staff_id}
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
                  {PLoading && <CircularProgress color="inherit" size={20} />}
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

      <Grid item xs={6} md={3}>
        <Autocomplete
          label={t('Priority')}
          value={WaitingAppointmentFilters.priority || ''}
          disableClearable={false}
          size="small"
          options={['VIP', 'High', 'Medium', 'Low']}
          getOptionLabel={(option) => option || ''}
          onChange={(_, value) => {
            handleFilter({ check: 'priority', value: value });
          }}
          renderInput={(params) => (
            <TextField focused {...params} size="small" label="Priority" placeholder="Select Priority ..." />
          )}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <MuiSelect
          name="type"
          value={WaitingAppointmentFilters.type}
          changeHandler={(value) => {
            handleFilter({ check: 'type', value: value });
          }}
          label={t('Type')}
          // disabled={!WaitingAppointmentFilters.staff_id ? true : false}
        >
          {['Choose', 'Appointment', 'Class']?.map((item) => (
            <MenuItem value={item === 'Choose' ? '' : item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>

      {/* {WaitingAppointmentFilters?.type === 'Class' && (
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="class_recurring_id"
            label={t('Class Recurring')}
            inputValue={WaitingAppointmentFilters.class_recurring_id}
            getOptionLabel={(option) => option.name || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}
            changehandler={(newValue) => {
              handleFilter({ check: 'class_recurring_id', value: newValue });
            }}
            list={classList || []}
          />
        </Grid>
      )} */}

      <Grid item xs={6} md={3}>
        <CustomDatePicker label={t('Start Date')}>
          <DatePicker
            selected={WaitingAppointmentFilters.start_date}
            maxDate={WaitingAppointmentFilters?.end_date}
            onChange={(date) => {
              handleFilter({ check: 'start_date', value: date });
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            className="my-datepicker"
          />
        </CustomDatePicker>
      </Grid>

      <Grid item xs={6} md={3}>
        <CustomDatePicker label={t('End Date')}>
          <DatePicker
            selected={WaitingAppointmentFilters?.end_date}
            minDate={WaitingAppointmentFilters?.start_date}
            onChange={(date) => {
              handleFilter({ check: 'end_date', value: date });
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            className="my-datepicker"
          />
        </CustomDatePicker>
      </Grid>

      {/* <Grid item xs={6} md={3}>
        <MuiDatePicker
          label={t('start_date')}
          maxDate={WaitingAppointmentFilters.end_date}
          inputFormat="dd-MM-yyyy"
          value={WaitingAppointmentFilters.start_date}
          handleChange={(v) => {
            handleFilter({ check: 'start_date', value: v });
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          label={t('End Date')}
          minDate={WaitingAppointmentFilters.start_date}
          value={WaitingAppointmentFilters.end_date}
          inputFormat="dd-MM-yyyy"
          handleChange={(v) => {
            handleFilter({ check: 'end_date', value: v });
          }}
        />
      </Grid> */}

      <Grid item xs={6} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        } - ${option?.phone || ''} `
      : '';

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/appointment" />
            Waiting Appointments
          </HeadTitle>
          <Wrapper>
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
              <IconButton
                onClick={() => {
                  dispatch(handleResetWaitingAppointmentsFilters());
                  fetchList();
                }}
              >
                <FilterAltOffIcon />
              </IconButton>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => {
                  setAddEditShow(true);
                  setMode('add');
                }}
              />
            </Wrapper>
          </Wrapper>
        </TitleWrapper>
        <WaitingAppointmentTable
          tableData={tableData || []}
          filters={isShowFilter ? filters : <></>}
          loading={loading}
          fetchList={fetchList}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          setShow={setAddEditShow}
          show={addEditShow}
          {...{ setMode, mode, setValue }}
        />
        {addEditShow && (
          <AddEditWaitingApp
            setShow={setAddEditShow}
            show={addEditShow}
            mode={mode}
            setMode={setMode}
            fetchList={fetchList}
            {...{ handleSubmit, control, setValue, watch, reset }}
          />
        )}
      </Box>
    </>
  );
};

export default WaitingAppointmentMain;

const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
