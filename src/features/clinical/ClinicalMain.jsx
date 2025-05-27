import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Grid,
  IconButton,
  MenuItem,
  styled,
  TableCell,
  TableRow,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiTable from '../../components/ui/MuiTable';
import { ageCalculator, getToday } from '../../constants/helper';
import { GetAptClinic, handlePinAppr } from './config/ClinicalApi';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { DoctorPatientCard } from './styles';
import { getDateFormate } from '../../constants/helper';
import { useRef } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { AppointmentStatus, AptPatients } from '../schedules/pages/appointments/config/AppointmentApi';
import { isInvoiceType } from '../billing/utils/UpdateCashInvoice';
import MuiPagination from 'src/components/form/MuiPagination';
import { HtmlTooltip, boxWrapper } from 'src/services/shared/sharedStyle';
import BodyChart from '../body-chart';
import { handleClinicalPatientConfirmed, handleClinicalReset, handleFilterObj } from './config/ClinicalSlice';
import { ClassPatientConfirmed } from '../schedules/pages/appointment-classes/config/ApptClassApi';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { fTimeString } from 'src/utils/formatTime';
import Groups2Icon from '@mui/icons-material/Groups2';
import moment from 'moment';
import { GetApptStatus } from '../schedules/add-update-appt/config/AddUpdateApptApi';
import { ViewApptInReSchdle } from '../schedules/re-schedule-appt/config/RescheduleApptApi';
import { handleIsReschModal } from '../schedules/re-schedule-appt/config/RescheduleApptSlice';
import { handleNotify } from 'src/services/shared/SharedSlice';
import { CalendarStaff } from '../schedules/appt-calendar/config/ApptCalendarApi';
import BlinkingDot from 'src/components/ui/BlinkDot';
import { StarRate } from '@mui/icons-material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import Person2Icon from '@mui/icons-material/Person2';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import ClinicalHeader from './ClinicalHeader';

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
  // {
  //   title: 'Visited',
  //   bgColor: '#BC8F8F',
  // },
  {
    title: 'Completed',
    bgColor: '#12ac3e',
  },
  // {
  //   title: 'Cancelled',
  //   bgColor: '#CD0202',
  // },
];

const ClinicalMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dataFetchedRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { isNotify } = useSelector((state) => state.SharedSlice);
  const { aptClinicList, filterObj } = useSelector((state) => state.ClinicalSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const [showFilters, setShowFilters] = useState(true);

  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      staff_id: filterObj.staff_id?.id || '',
      start_date: filterObj.start_date || '',
      end_date: filterObj.end_date || '',
      patient_id: filterObj.search || '',
      start_point: filterObj?.start_point || 0,
      limit: 10,
    },
  });

  const { calendarStaffList } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { clinical_section_module } = roleHasPermissionList;
  const { aptPatientsList, searchApptFilterObj } = useSelector((state) => state.AppointmentSlice);
  const clinicalRef = useRef(null);

  const [page1, setPage1] = useState(filterObj?.start_point || 0);
  const [staff, setStaff] = useState('');
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const idsStatusArray = logedinBusinessunitList[0]?.allow_appointment_status?.split(',')?.map(Number);
  const filteredStatusArray = apptStatusList.filter((item) => idsStatusArray?.includes(item?.id));
  const [isPatient, setIsPatient] = useState(false);

  const body = {
    staff_id: filterObj.staff_id?.id || '',
    start_date: getDateFormate(filterObj.start_date) || '',
    end_date: getDateFormate(filterObj.end_date) || '',
    patient_id: filterObj.search?.id || '',
    appointment_status: filterObj?.appointment_status?.id || '',
    start_point: filterObj?.start_point || 0,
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
            const findOne = data?.data?.find((i) => i?.id === userData?.id);
            if (findOne) {
              body.staff_id = findOne?.id || null;
              handleFilter({
                value: findOne,
                check: 'staff_id',
              });
              dispatch(GetAptClinic(body));
            }
          }
        });
    } else {
      // dispatch(GetAptClinic(body));
    }
  }, [isNotify]);

  useEffect(() => {
    if (!clinicalRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        handleClinicalFilter();
      }
    };

    const inputElement = clinicalRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (filterObj?.staff_id?.id) {
      const fBody = {
        staff_id: filterObj.staff_id?.id || '',
        start_date: getDateFormate(filterObj.start_date) || '',
        end_date: getDateFormate(filterObj.end_date) || '',
        patient_id: filterObj.search?.id || '',
        appointment_status: filterObj?.appointment_status?.id || '',
        start_point: page1,
        limit: rowsPerPage1,
      };
      handleClinicalFilter(fBody);
    }
  }, []);

  useEffect(() => {
    return () => {
      // dispatch(handleClinicalReset());
      // handleReferesh();
    };
  }, []);

  const handleFilter = (args) => {
    dispatch(handleFilterObj(args));
  };

  const handleDoctorChange = (newValue) => {
    body.staff_id = newValue?.id || null;
    handleFilter({
      value: newValue,
      check: 'staff_id',
    });
    const fBody = {
      staff_id: newValue?.id || '',
      start_date: getDateFormate(filterObj.start_date) || '',
      end_date: getDateFormate(filterObj.end_date) || '',
      patient_id: filterObj.search?.id || '',
      appointment_status: filterObj?.appointment_status?.id || '',
      start_point: page1,
      limit: rowsPerPage1,
    };
    handleClinicalFilter(fBody);
  };

  const handlePatient = (newValue) => {
    handleFilter({
      check: 'search',
      value: newValue,
    });
    const fBody = {
      staff_id: filterObj.staff_id?.id || '',
      start_date: getDateFormate(filterObj.start_date) || '',
      end_date: getDateFormate(filterObj.end_date) || '',
      patient_id: newValue?.id || '',
      appointment_status: filterObj?.appointment_status?.id || '',
      start_point: page1,
      limit: rowsPerPage1,
    };
    handleClinicalFilter(fBody);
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

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue) || '';
    handleFilter({
      value: newValue,
      check: 'start_date',
    });

    const fBody = {
      staff_id: filterObj.staff_id?.id || '',
      start_date: newValue ? getDateFormate(newValue) : '',
      end_date: getDateFormate(filterObj.end_date) || '',
      patient_id: filterObj.search?.id || '',
      appointment_status: filterObj?.appointment_status?.id || '',
      start_point: page1,
      limit: rowsPerPage1,
    };
    handleClinicalFilter(fBody);
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue) || '';
    handleFilter({
      value: newValue,
      check: 'end_date',
    });
    const fBody = {
      staff_id: filterObj.staff_id?.id || '',
      start_date: getDateFormate(filterObj.start_date) || '',
      end_date: newValue ? getDateFormate(newValue) : '',
      patient_id: filterObj.search?.id || '',
      appointment_status: filterObj?.appointment_status?.id || '',
      start_point: page1,
      limit: rowsPerPage1,
    };
    handleClinicalFilter(fBody);
  };

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.start_point = newValue;
    handleFilter({
      check: 'start_point',
      value: newValue,
    });
    dispatch(GetAptClinic(body));
  };

  const handlerowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.start_point = 0;
    body.limit = newValue;
    handleFilter({
      check: 'start_point',
      value: 0,
    });
    dispatch(GetAptClinic(body));
  };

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
      check: 'start_point',
      value: 0,
    });
    handleFilter({
      value: 'Total Patients',
      check: 'appointment_status',
    });
    // handleFilter({
    //   value: calendarStaffList?.length > 0 ? calendarStaffList?.find((i) => i?.id === userData?.id) : null,
    //   check: 'staff_id',
    // });
    reset();
    setPage1(0);
    setRowsPerPage1(10);
    const body1 = {
      staff_id: filterObj.staff_id?.id,
      start_date: getDateFormate(getToday()) || '',
      end_date: getDateFormate(getToday()) || '',
      patient_id: '',
      appointment_status: '',
      start_point: 0,
      limit: 10,
    };
    // dispatch(handleClinicalReset());
    dispatch(GetAptClinic(body1));
  };

  const handlePatientConfirm = (newValue, item, index) => {
    dispatch(
      ClassPatientConfirmed({
        appointment_id: item?.appointment_information?.appointment_id,
        patient_confirmed: newValue,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleClinicalPatientConfirmed({ check: 'apptConfirm', index, newValue }));
        }
      });
  };

  const handleCardFilter = (item) => {
    handleFilter({
      value: item?.title,
      check: 'appointment_status',
    });
    body.appointment_status = item?.title === 'Total Patients' ? '' : item?.id;
    // dispatch(GetAptClinic(body));
  };

  const handleClinicalFilter = (body) => {
    // const fBody = {
    //   staff_id: filterObj.staff_id?.id || '',
    //   start_date: getDateFormate(filterObj.start_date) || '',
    //   end_date: getDateFormate(filterObj.end_date) || '',
    //   patient_id: filterObj.search?.id || '',
    //   appointment_status: filterObj?.appointment_status?.id || '',
    //   start_point: page1,
    //   limit: rowsPerPage1,
    // };
    dispatch(GetAptClinic(body));
  };

  const handlePinedRow = (item, index) => {
    dispatch(
      handlePinAppr({
        appointment_id: item?.id,
        pin_status: !item?.pin_status,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(GetAptClinic(body));
        }
      });
  };

  const handleClinicalStatus = (event, item) => {
    setSelectedItem(item);
    setShow1(event?.currentTarget);
  };

  const TableApptType = ({ row }) => {
    const dispatch = useDispatch();
    const handleViewAppt = () => {
      dispatch(setApptModal(true));
      dispatch(handleAptFrom('apptList'));
      dispatch(
        handleCalSlot({
          check: 'event',
          sObj: row,
        })
      );
    };

    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Box className="styledLink" onClick={() => handleViewAppt()}>
          {row?.appointment_id}
        </Box>
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {row?.patient_information?.gender}
            </Typography>
          }
        >
          {row?.class_relation_id ? (
            row?.patient_information?.gender === 'Male' ? (
              <GroupsIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
            ) : (
              <Groups2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
            )
          ) : row?.patient_information?.gender === 'Male' ? (
            <PersonIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
          ) : (
            <Person2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
          )}
        </HtmlTooltip>
      </Box>
    );
  };

  const handleKeyDown = (event) => {
    // if (event.key === 'Enter') {
    //   setStartPoint(0);
    //   body.start_point = 0;
    //   fetchList();
    //   if (apptListRef?.current) {
    //     apptListRef?.current?.scrollTo(0, 0);
    //   }
    // }
  };

  const handleApptStatus = (newValue) => {
    handleFilter({
      check: 'appointment_status',
      value: newValue,
    });
  };

  return (
    <>
      <ClinicalHeader handleRefresh={handleReferesh} setShowFilters={setShowFilters} showFilters={showFilters} />
      {showFilters && (
        <Grid container spacing={2}>
          {aptClinicList?.count?.map((item) => {
            return (
              <Grid
                item
                xs={12}
                md={4}
                lg={2}
                xl={1.5}
                onClick={() => {
                  body.appointment_status = item?.id;
                  dispatch(GetAptClinic(body));
                }}
              >
                <DoctorPatientCard
                  bgcolor={item?.title === filterObj?.appointment_status ? item?.bgColor : ''}
                  color={item?.color || ''}
                  isShadow={item?.title === filterObj?.appointment_status}
                  onClick={() => handleCardFilter(item)}
                >
                  <Box>
                    <Typography className="title">{item?.title}</Typography>
                    <Typography className="number">{item?.count}</Typography>
                  </Box>
                  {/* <Avatar src={item?.image} /> */}
                </DoctorPatientCard>
                {/* <MiniDashboardCard item={item} /> */}
              </Grid>
            );
          })}
        </Grid>
      )}
      <Box sx={boxWrapper}>
        {/* <Button
          onClick={() => {
            navigate('doctor-calendar');
          }}
        >
          Coming soon Doctor Calendar ...
        </Button> */}
        <Grid container spacing={2}>
          {/* {dashboardList?.map((item) => (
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
          ))} */}
        </Grid>

        <Grid container spacing={2} marginTop ref={clinicalRef}>
          {showFilters && (
            <>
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
                {/* <ClinicalPatientSearch control={control} setValue={setValue} watch={watch} /> */}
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
              {/* <Grid item xs={12} md={6} lg={3} xl={2}>
            <Autocomplete
              id="appointment_status"
              size="small"
              // disableClearable
              disablePortal
              options={[{ id: -1, name: 'All' }, ...apptStatusList]}
              handleKeyDown={handleKeyDown}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={filterObj?.appointment_status || { id: -1, name: 'All' }}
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
          </Grid> */}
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
                  // minDate={filterObj?.start_date}
                  onChange={(date) => {
                    handleEndDate(date);
                  }}
                />
              </Grid>
              {/* <Grid
                item
                xs={12}
                md={4}
                lg={3}
                xl={2}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <MuiSubmitBtn
                  disabled={filterObj.staff_id?.id ? false : true}
                  text={t('filters')}
                  onClick={() => handleClinicalFilter()}
                />
              </Grid> */}
            </>
          )}

          <Grid item xs={12} md={12}>
            {aptClinicList?.data ? (
              <>
                <MuiTable headlist={tableHead}>
                  {aptClinicList?.data?.map((item, index) => {
                    var isEdit = item?.appt_status_information?.no_edit;
                    var isCancel = item?.appt_status_information?.is_cancelled;
                    return (
                      <TableRow key={item?.id}>
                        <TableCell>
                          {
                            <IconButton
                              onClick={() => handlePinedRow(item, index)}
                              sx={{
                                '.MuiSvgIcon-root': {
                                  fontSize: '20px',
                                  rotate: '30deg',
                                  color: item?.pin_status ? '#f3b82e' : '#cfcfcf',
                                  '&:hover': {
                                    color: '#f3b82e',
                                  },
                                },
                              }}
                            >
                              <StarRate />
                            </IconButton>
                          }
                        </TableCell>
                        <TableCell>
                          {item?.appointment_date ? moment(item?.appointment_date).format('DD-MM-YYYY') : '-'}
                        </TableCell>
                        <TableCell>{<TableApptType row={item} />}</TableCell>
                        <TableCell>{item?.service_type_information?.name || ''}</TableCell>
                        <TableCell
                          sx={{
                            fontSize: '14px',
                            fontWeight: '600',
                            ':hover': {
                              color: (t) => t.palette.primary.main,
                              cursor: 'pointer',
                            },
                          }}
                          onClick={() => {
                            if (clinical_section_module?.view && (!isCancel || !isEdit)) {
                              dispatch(handleClinicalReset());
                              navigate(`patient-view/${item?.id}/${item?.patient_id}#invest-proced`);
                            }
                          }}
                        >
                          <Box sx={pStrStyle}>
                            <p>
                              {`${item?.patient_information?.patient_mrn > 0 ? item?.patient_information?.patient_mrn : item?.patient_information?.patient_temp_mrn || ''} - ${item?.patient_information?.first_name || ''} ${item?.patient_information?.middle_name || ''} ${
                                item?.patient_information?.family_name || ''
                              } ` || ''}
                              {/* {`${item?.patient_information?.patient_mrn > 0 ? item?.patient_information?.patient_mrn : item?.patient_information?.patient_temp_mrn || ''} - ${item?.patient_information?.first_name || ''} ${item?.patient_information?.middle_name || ''} ${item?.patient_information?.family_name || ''
                                } ` || ''} */}

                              <br />
                              <Typography
                                component="span"
                                sx={{
                                  color: (t) => t.palette.primary.main,
                                  fontWeight: 'bold',
                                  fontSize: '13px',
                                }}
                              >
                                {item?.patient_information?.phone || ''}
                              </Typography>
                            </p>
                            {item?.class_relation_id && <Groups2Icon sx={genderIconStyle} />}
                          </Box>
                        </TableCell>
                        <TableCell>{item?.patient_information?.gender || ''}</TableCell>
                        <TableCell>
                          {item?.patient_information?.date_of_birth
                            ? ageCalculator(item?.patient_information?.date_of_birth)?.age?.years
                            : ''}
                        </TableCell>
                        <TableCell>{item?.patient_type ? isInvoiceType(item?.patient_type) : ''}</TableCell>

                        {/* <TableCell>{item?.appointment_id || ''}</TableCell>  */}

                        <TableCell>{item?.staff_information?.name || ''}</TableCell>
                        <TableCell>{item?.appointment_time ? fTimeString(item?.appointment_time) : ''}</TableCell>
                        <TableCell>{item?.duration || ''}</TableCell>
                        <TableCell>{item?.visit_type}</TableCell>
                        <TableCell
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <Button
                            variant="outlined"
                            disabled={isEdit || !userData?.user_settings?.allow_status_change}
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              width: '8rem',
                              height: '27px',
                              fontSize: '11px',
                              textTransform: 'capitalize',
                              color: `${item?.appt_status_information?.colour} !important`,
                              border: `1px solid ${item?.appt_status_information?.colour} !important`,
                              '&:hover': {
                                border: `1px solid ${item?.appt_status_information?.colour} !important`,
                              },

                              '& .MuiButton-endIcon>*:nth-of-type(1)': {
                                fontSize: '11px',
                              },
                            }}
                            onClick={(event) => handleClinicalStatus(event, item)}
                            endIcon={<KeyboardArrowDownIcon />}
                          >
                            {item?.appt_status_information?.name}
                          </Button>
                          <HtmlTooltip
                            title={
                              <Typography variant="caption" color="inherit">
                                {item?.appointment_information?.patient_confirmed
                                  ? 'Patient confirmed'
                                  : 'Confirm patient'}
                              </Typography>
                            }
                          >
                            <Checkbox
                              size="small"
                              disabled={isEdit}
                              checked={item?.appointment_information?.patient_confirmed}
                              onChange={(e) => handlePatientConfirm(e.target.checked, item, index)}
                            />
                          </HtmlTooltip>
                          {item?.appt_status_information?.is_blink ? (
                            <BlinkingDot color={item?.appt_status_information?.colour} />
                          ) : (
                            <EmptyBox />
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
                {aptClinicList?.data && (
                  <MuiPagination
                    page={page1}
                    rowsPerPage={rowsPerPage1}
                    setPage={(newValue) => handlePage1(newValue)}
                    setRowsPerPage={(newValue) => handlerowsPerPage1(newValue)}
                    count={aptClinicList?.total_rows}
                  />
                )}
              </>
            ) : (
              // <NoData value={t('no_record_display')} />
              <Box sx={{ width: '100%', mt: 2 }}>
                <Typography align="center">{t('no_record_display')}</Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Box>

      <DropDown control={show1} setcontrol={setShow1} ddWidth="8rem" mtop="1.7rem">
        {apptStatusList?.map((item) => {
          const isEnabled = filteredStatusArray.some((status) => status?.id === item?.id); // Check if the item is in filteredStatusArray

          return (
            <MenuItem
              sx={{
                fontSize: '14px !important',
                // width: '8rem',
                maxWidth: 250,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',

                color:
                  selectedItem?.appt_status_information?.id === item?.id
                    ? selectedItem?.appt_status_information?.font_colour
                    : '#000',
                backgroundColor:
                  selectedItem?.appt_status_information?.id === item?.id
                    ? selectedItem?.appt_status_information?.colour
                    : '',
                '&:hover': {
                  backgroundColor:
                    selectedItem?.appt_status_information?.id === item?.id
                      ? selectedItem?.appt_status_information?.colour
                      : '',
                  color:
                    selectedItem?.appt_status_information?.id === item?.id
                      ? selectedItem?.appt_status_information?.font_colour
                      : '#000',
                },
              }}
              disabled={!isEnabled}
              onClick={() => handleStatus(item)}
            >
              {item?.name}
            </MenuItem>
          );
        })}
      </DropDown>
      <BodyChart {...{ open, setOpen }} />
    </>
  );
};

export default ClinicalMain;

const tableHead = [
  '',
  'Date',
  'Appt. ID',
  'Service',
  'Patient',
  'Gender',
  'Age',
  'Patient Type',
  // 'visit Id',
  // 'Visit Time',
  'Practitioner',
  'Appointment Time',
  'Duration',
  'Visit Type',
  'Status',
  // 'Action',
];

const pStrStyle = {
  display: 'flex',
  alignItems: 'center',
};

const genderIconStyle = {
  fontSize: '1rem',
  color: '#6e6e6e !important',
  marginLeft: '5px',
  marginRight: '5px',
};

const EmptyBox = styled('div')(({ theme, color }) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  margin: 5,
}));

// const dashboardList = [
//   {
//     name: 'Total Patients',
//     number: aptClinicList?.new_patient || 0,
//     bgcolor: filterObj?.appointment_status === 'Total Patients' ? '#6cdbff' : '#c6f1ff',
//     color: filterObj?.appointment_status === 'Total Patients' ? '#fff' : '#000',
//     image: dPatient,
//   },
//   {
//     name: 'Arrived',
//     number: aptClinicList?.nurse_seen || 0,
//     bgcolor: filterObj?.appointment_status === 'Arrived' ? '#60db60' : '#EBFFEB',
//     color: filterObj?.appointment_status === 'Arrived' ? '#fff' : '#000',
//     image: dNurse,
//   },
//   {
//     name: 'In Progress',
//     number: aptClinicList?.doctor_seen || 0,
//     bgcolor: filterObj?.appointment_status === 'In Progress' ? '#b9b9b9' : '#F5F5F4',
//     color: filterObj?.appointment_status === 'In Progress' ? '#fff' : '#000',
//     image: dDoctor,
//   },
//   {
//     name: 'Completed',
//     number: aptClinicList?.visit_complete || 0,
//     bgcolor: filterObj?.appointment_status === 'Completed' ? '#ebff93' : '#F9FFDF',
//     color: filterObj?.appointment_status === 'Completed' ? '#fff' : '#000',
//     image: dCompleteinvoice,
//   },
//   {
//     name: 'Cancelled',
//     number: aptClinicList?.cancel_appt || 0,
//     bgcolor: filterObj?.appointment_status === 'Cancelled' ? '#ff7676' : '#ffd9d9',
//     color: filterObj?.appointment_status === 'Cancelled' ? '#fff' : '#000',
//     image: dCompleteinvoice,
//   },
// ];
