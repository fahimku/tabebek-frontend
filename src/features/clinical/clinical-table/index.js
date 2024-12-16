import { Autocomplete, Avatar, Box, Grid, TextField, Typography } from '@mui/material';

import { t } from 'i18next';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { getToday } from '../../constants/helper';
import { dPatient, dNurse, dDoctor, dCompleteinvoice } from '../../constants/images';
import { GetAptClinic } from './config/ClinicalApi';
import { DoctorPatientCard } from './styles';
import { getDateFormate } from '../../constants/helper';
import { useRef } from 'react';
import { AppointmentStatus } from '../schedules/pages/appointments/config/AppointmentApi';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import BodyChart from '../body-chart';
import { handleFilterObj } from './config/ClinicalSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import ClinicalPatientSearch from './utils/ClinicalPatientSearch';
import { GetApptStatus } from '../schedules/add-update-appt/config/AddUpdateApptApi';
import { ViewApptInReSchdle } from '../schedules/re-schedule-appt/config/RescheduleApptApi';
import { handleIsReschModal } from '../schedules/re-schedule-appt/config/RescheduleApptSlice';
import { handleNotify } from 'src/services/shared/SharedSlice';
import { CalendarStaff } from '../schedules/appt-calendar/config/ApptCalendarApi';
import MainClinicalTable from './clinical-table/MainClinicalTable';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import ClinicalDropDown from './clinical-table/ClinicalDropDown';

export const checkAptColor = (status) => {
  switch (status) {
    case 'Scheduled':
      return '#17a2b8';
    case 'Visited':
      return '#BC8F8F';
    case 'Cancelled':
      return '#CD0202';
    case 'Completed':
      return '#12ac3ecc';
    case 'In Progress':
      return '#008080c2';
    case 'No Show':
      return '#b592ff';
    case 'Confirmed':
      return '#b592ff';
    default:
      return '#17a2b8';
  }
};

export const statusArr = [
  {
    title: 'Scheduled',
    bgColor: '#17a2b8c2',
  },
  {
    title: 'Confirmed',
    bgColor: '#b592ff',
  },
  {
    title: 'No Show',
    bgColor: '##ff706fcf#ff706fcfff',
  },
  {
    title: 'Arrived',
    bgColor: '#008080',
  },
  {
    title: 'In Progress',
    bgColor: '#008080c2',
  },
  {
    title: 'Completed',
    bgColor: '#12ac3e',
  },
];

const ClinicalMainAhmedCode = () => {
  const dispatch = useDispatch();
  const { isNotify } = useSelector((state) => state.SharedSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { aptClinicList, filterObj } = useSelector((state) => state.ClinicalSlice);
  const { calendarStaffList } = useSelector((state) => state.ApptCalendarSlice);

  const dataFetchedRef = useRef(false);
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      staff_id: filterObj.staff_id?.id || '',
      start_date: filterObj.start_date || '',
      end_date: filterObj.end_date || '',
      patient_id: filterObj.search || '',
      start_point: 0,
      limit: 20,
    },
  });

  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(false);
  const [show1, setShow1] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [staff, setStaff] = useState('');

  const body = {
    staff_id: filterObj.staff_id?.id || '',
    start_date: getDateFormate(filterObj.start_date) || '',
    end_date: getDateFormate(filterObj.end_date) || '',
    patient_id: filterObj.search?.id || '',
    appointment_status: filterObj?.appointment_status === 'Total Patients' ? '' : filterObj?.appointment_status || '',
    start_point: 0,
    limit: rowsPerPage1,
  };

  useEffect(() => {
    if (isNotify) {
      dispatch(GetApptStatus('Clinical'));
      dispatch(GetAptClinic(body));
      if (isNotify) dispatch(handleNotify(false));
    }
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(GetApptStatus('Clinical'));
    if (!filterObj.staff_id?.id) {
      dispatch(CalendarStaff())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            body.staff_id = data?.data[0]?.id || null;
            handleFilter({
              value: data?.data[0],
              check: 'staff_id',
            });
            dispatch(GetAptClinic(body));
          }
        });
    } else {
      dispatch(GetAptClinic(body));
    }
  }, [isNotify]);

  const handleFilter = (args) => {
    dispatch(handleFilterObj(args));
  };

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue) || '';
    handleFilter({
      value: newValue,
      check: 'start_date',
    });
    dispatch(GetAptClinic(body)).then(({ data }) => {
      if (data) {
        setTotalRows(data?.total_rows);
      }
    });
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue) || '';
    handleFilter({
      value: newValue,
      check: 'end_date',
    });
    dispatch(GetAptClinic(body)).then(({ data }) => {
      if (data) {
        setTotalRows(data?.total_rows);
      }
    });
  };

  const dashboardList = [
    {
      name: 'Total Patients',
      number: aptClinicList?.new_patient || 0,
      bgcolor: filterObj?.appointment_status === 'Total Patients' ? '#6cdbff' : '#c6f1ff',
      color: filterObj?.appointment_status === 'Total Patients' ? '#fff' : '#000',
      image: dPatient,
    },
    {
      name: 'Arrived',
      number: aptClinicList?.nurse_seen || 0,
      bgcolor: filterObj?.appointment_status === 'Arrived' ? '#60db60' : '#EBFFEB',
      color: filterObj?.appointment_status === 'Arrived' ? '#fff' : '#000',
      image: dNurse,
    },
    {
      name: 'In Progress',
      number: aptClinicList?.doctor_seen || 0,
      bgcolor: filterObj?.appointment_status === 'In Progress' ? '#b9b9b9' : '#F5F5F4',
      color: filterObj?.appointment_status === 'In Progress' ? '#fff' : '#000',
      image: dDoctor,
    },
    {
      name: 'Completed',
      number: aptClinicList?.visit_complete || 0,
      bgcolor: filterObj?.appointment_status === 'Completed' ? '#ebff93' : '#F9FFDF',
      color: filterObj?.appointment_status === 'Completed' ? '#fff' : '#000',
      image: dCompleteinvoice,
    },
    {
      name: 'Cancelled',
      number: aptClinicList?.cancel_appt || 0,
      bgcolor: filterObj?.appointment_status === 'Cancelled' ? '#ff7676' : '#ffd9d9',
      color: filterObj?.appointment_status === 'Cancelled' ? '#fff' : '#000',
      image: dCompleteinvoice,
    },
  ];

  const handleStatus = (item) => {
    setShow1(null);
    if (item?.is_reschedule) {
      if (selectedItem?.id) dispatch(ViewApptInReSchdle(selectedItem?.id));
      dispatch(handleIsReschModal(true));
    } else {
      const body1 = {
        id: selectedItem?.id,
        appointment_status: item?.id,
      };
      dispatch(AppointmentStatus(body1))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAptClinic(body));
          }
        });
    }
  };

  const handleReferesh = () => {
    handleFilter({
      check: 'start_date',
      value: getToday(),
    });
    handleFilter({
      check: 'end_date',
      value: getToday(),
    });
    handleFilter({
      check: 'search',
      value: '',
    });
    handleFilter({
      value: 'Total Patients',
      check: 'appointment_status',
    });
    handleFilter({
      value: calendarStaffList?.length > 0 ? calendarStaffList[0]?.id : '',
      check: 'staff_id',
    });
    reset();
    setRowsPerPage1(20);
    const body1 = {
      staff_id: calendarStaffList?.length > 0 ? calendarStaffList[0]?.id : '',
      start_date: getDateFormate(getToday()) || '',
      end_date: getDateFormate(getToday()) || '',
      patient_id: '',
      appointment_status: '',
      start_point: 0,
      limit: 10,
    };
    dispatch(GetAptClinic(body1));
  };

  const handleDoctorChange = (newValue) => {
    body.staff_id = newValue?.id || null;
    handleFilter({
      value: newValue,
      check: 'staff_id',
    });
    dispatch(GetAptClinic(body)).then(({ data }) => {
      if (data) {
        setTotalRows(data?.total_rows);
      }
    });
  };

  const handleCardFilter = (item) => {
    handleFilter({
      value: item?.name,
      check: 'appointment_status',
    });
    body.appointment_status = item?.name === 'Total Patients' ? '' : item?.name;
    dispatch(GetAptClinic(body));
  };

  const handlePage1 = (newValue) => {
    body.start_point = newValue - 1;

    dispatch(GetAptClinic(body));
  };

  const handlerowsPerPage1 = (newPerPage, page) => {
    (body.start_point = 0), (body.limit = newPerPage), (page = 0);
    setRowsPerPage1(newPerPage);
    dispatch(GetAptClinic(body));
  };

  const filters = (
    <Grid container spacing={2}>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="staff_id"
          disableClearable
          options={calendarStaffList}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={filterObj?.staff_id || ''}
          onChange={(_, data) => handleDoctorChange(data)}
          inputValue={staff}
          onInputChange={(_, value) => setStaff(value)}
          renderInput={(params) => (
            <TextField
              {...params}
              id="staff_id"
              label={t('practitioner')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <ClinicalPatientSearch control={control} setValue={setValue} watch={watch} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('Start Date')}
          selected={filterObj?.start_date}
          onChange={(date) => {
            handleStartDate(date);
          }}
        />
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('End Date')}
          selected={filterObj?.end_date}
          onChange={(date) => {
            handleEndDate(date);
          }}
        />
      </Grid>
    </Grid>
  );

  const handleShowFilter = () => {
    setIsShowFilter(!isShowFilter);
  };

  return (
    <>
      <Grid container spacing={2}>
        {dashboardList?.map((item) => (
          <Grid item xs={12} md={2.4}>
            <DoctorPatientCard
              bgcolor={item?.bgcolor}
              color={item?.color}
              isShadow={item?.name === filterObj?.appointment_status}
              onClick={() => handleCardFilter(item)}
            >
              <Box>
                <Typography className="title">{item?.name}</Typography>
                <Typography className="number">{item?.number}</Typography>
              </Box>
              <Avatar src={item?.image} />
            </DoctorPatientCard>
          </Grid>
        ))}
      </Grid>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={12}>
            <TitleWrapper>
              <HeadTitle>{t('Clinical')}</HeadTitle>
              <Wrapper>
                <FilterGroupIcons
                  isShow={isShowFilter}
                  handleFilter={handleShowFilter}
                  handleRefresh={handleReferesh}
                />
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={12}>
            {isShowFilter ? filters : <></>}
          </Grid>
          <Grid item xs={12} md={12}>
            <MainClinicalTable
              tableData={aptClinicList?.data}
              totalRows={aptClinicList?.total_rows}
              setShow1={setShow1}
              handlePerRowsChange={handlerowsPerPage1}
              handlePageChange={handlePage1}
              rowPerPage={rowsPerPage1}
            />
          </Grid>
        </Grid>
      </Box>
      <ClinicalDropDown
        show1={show1}
        setShow1={setShow1}
        apptStatusList={apptStatusList}
        handleStatus={handleStatus}
        selectedItem={selectedItem}
      />
      <BodyChart {...{ open, setOpen }} />
    </>
  );
};

export default ClinicalMainAhmedCode;
