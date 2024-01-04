import { Avatar, Box, Button, Grid, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiDatePicker from '../../components/form/MuiDatePicker';
import MuiTextField from '../../components/form/MuiTextField';
import MuiTable from '../../components/ui/MuiTable';
import NoData from '../../components/ui/NoData';
import { ageCalculator, debounceFunc, getToday } from '../../constants/helper';
import { dPatient, dNurse, dDoctor, dCompleteinvoice } from '../../constants/images';
import {
  GetAptClinic,
  // , GetBUStaff
} from './config/ClinicalApi';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { DoctorPatientCard } from './styles';
import { getDateFormate } from '../../constants/helper';
import { useRef } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { AppointmentStatus } from '../schedules/pages/appointments/config/AppointmentApi';
import { isInvoiceType } from '../billing/utils/UpdateCashInvoice';
import MuiPagination from 'src/components/form/MuiPagination';

const checkAptColor = (status) => {
  switch (status) {
    case 'Scheduled':
      return '#17a2b8';
    case 'Visited':
      return '#BC8F8F';
    case 'Cancelled':
      return '#CD0202';
    case 'Completed':
      return '#12ac3e';
    case 'No Show':
      return '#483D8B';
    default:
      return '#FFC0CB';
  }
};

export const statusArr = [
  {
    title: 'Scheduled',
    bgColor: '#17a2b8',
  },
  {
    title: 'Visited',
    bgColor: '#BC8F8F',
  },
  {
    title: 'Cancelled',
    bgColor: '#CD0202',
  },
  {
    title: 'Completed',
    bgColor: '#12ac3e',
  },
  {
    title: 'No Show',
    bgColor: '#483D8B',
  },
];

const ClinicalMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dataFetchedRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    // BUStaffList,
    aptClinicList,
  } = useSelector((state) => state.ClinicalSlice);
  const { control, watch } = useForm({
    defaultValues: {
      staff_id: userData?.id,
      start_date: getToday(),
      end_date: getToday(),
      search: '',
      start_point: 0,
      limit: 10,
    },
  });
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { clinical_section_module } = roleHasPermissionList;
  // console.log(aptClinicList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const body = {
    staff_id: userData?.id,
    // userData?.id,
    //  watch('staff_id')?.id || BUStaffList[2]?.id,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    search: watch('search'),
    start_point: 0,
    limit: rowsPerPage1,
  };

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(GetAptClinic(body));
    // dispatch(GetBUStaff())
    //   .unwrap()
    //   .then(({ data: { data } }) => {
    //     body.staff_id = data[0]?.id;
    //     dispatch(GetAptClinic(body));
    //   });
  }, []);

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    body.end_date = getDateFormate(watch('end_date'));
    dispatch(GetAptClinic(body));
  };

  const handleEndDate = (newValue) => {
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(newValue);
    dispatch(GetAptClinic(body));
  };

  const handleSearch = React.useCallback(
    debounceFunc((value) => {
      body.search = value;
      body.start_date = getDateFormate(watch('start_date'));
      body.end_date = getDateFormate(watch('end_date'));
      return dispatch(GetAptClinic(body));
    }, 1000),
    []
  );

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.start_point = newValue;
    dispatch(GetAptClinic(body));
  };

  const handlerowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.start_point = 0;
    body.limit = newValue;
    dispatch(GetAptClinic(body));
  };

  // const handleDoctor = (newValue) => {
  //   body.staff_id = newValue?.id;
  //   dispatch(GetAptClinic(body));
  // };

  const dashboardList = [
    {
      name: 'new Patient',
      number: aptClinicList?.new_patient || 0,
      bgcolor: '#FFF1F1',
      image: dPatient,
    },
    {
      name: 'nurse seen',
      number: aptClinicList?.nurse_seen || 0,
      bgcolor: '#EBFFEB',
      image: dNurse,
    },
    {
      name: 'doctor seen',
      number: aptClinicList?.doctor_seen || 0,
      bgcolor: '#F5F5F4',
      image: dDoctor,
    },
    {
      name: 'visit complete',
      number: aptClinicList?.visit_complete || 0,
      bgcolor: '#F9FFDF',
      image: dCompleteinvoice,
    },
  ];

  const handleStatus = (type) => {
    setShow1(null);
    const body1 = {
      id: selectedItem?.id,
      appointment_status: type,
    };
    dispatch(AppointmentStatus(body1))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(GetAptClinic(body));
        }
      });
  };

  return (
    <>
      <Grid container spacing={2} marginTop>
        {dashboardList?.map((item) => (
          <Grid item xs={12} md={3}>
            <DoctorPatientCard bgcolor={item?.bgcolor}>
              <Box>
                <Typography className="title">{item?.name}</Typography>
                <Typography className="number">{item?.number}</Typography>
              </Box>
              <Avatar src={item?.image} />
            </DoctorPatientCard>
          </Grid>
        ))}
        <Grid item xs={12} sx={6} md={4} lg={3} xl={2}>
          <MuiDatePicker
            name="start_date"
            label={t('From')}
            inputFormat="dd-MM-yyyy"
            maxDate={watch('end_date')}
            handleChange={(newValue) => handleStartDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4} lg={3} xl={2}>
          <MuiDatePicker
            name="end_date"
            label={t('To')}
            inputFormat="dd-MM-yyyy"
            minDate={watch('start_date')}
            handleChange={(newValue) => handleEndDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4} lg={3} xl={2}>
          <MuiTextField
            name="search"
            label={t('Search by name/MRN')}
            required={false}
            changehandler={(newValue) => handleSearch(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={12}>
          {aptClinicList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={tableHead}>
                {aptClinicList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.appointment_date}</TableCell>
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
                        if (clinical_section_module?.view)
                          navigate(`patient-view/${item?.id}/${item?.patient_id}#vital-signs`);
                      }}
                    >
                      {`${item?.patient_information?.patient_mrn} - ${item?.patient_information?.first_name || ''} ${
                        item?.patient_information?.family_name || ''
                      } ` || '-'}
                    </TableCell>
                    <TableCell>{item?.patient_information?.gender}</TableCell>
                    <TableCell>{ageCalculator(item?.patient_information?.date_of_birth)?.age?.years}</TableCell>
                    <TableCell>{isInvoiceType(item?.patient_type)}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        disabled={item?.appointment_status === 'Cancelled'}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: '6rem',
                          height: '27px',
                          fontSize: '11px',
                          textTransform: 'capitalize',
                          color: checkAptColor(item?.appointment_status),
                          border: `1px solid ${checkAptColor(item?.appointment_status)}`,
                          '&:hover': {
                            border: `1px solid ${checkAptColor(item?.appointment_status)} !important`,
                          },

                          '& .MuiButton-endIcon>*:nth-of-type(1)': {
                            fontSize: '11px',
                          },
                        }}
                        onClick={(event) => {
                          setSelectedItem(item);
                          setShow1(event.currentTarget);
                        }}
                        endIcon={<KeyboardArrowDownIcon />}
                      >
                        {item?.appointment_status}
                      </Button>
                    </TableCell>
                    <TableCell>{item?.appointment_time}</TableCell>
                    <TableCell>{item?.duration}</TableCell>
                    <TableCell>{item?.visit_type}</TableCell>
                  </TableRow>
                ))}
              </MuiTable>

              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={(newValue) => handlePage1(newValue)}
                setRowsPerPage={(newValue) => handlerowsPerPage1(newValue)}
                count={aptClinicList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('Appointments')} />
          )}
        </Grid>
      </Grid>
      {/* {statusDropDown} */}

      <DropDown control={show1} setcontrol={setShow1} mtop="1.7rem">
        {statusArr?.map((item) => (
          <MenuItem
            sx={{
              fontSize: '14px !important',
              width: '6rem',
              color: selectedItem?.appointment_status === item?.title ? '#fff' : '#000',
              backgroundColor: selectedItem?.appointment_status === item?.title ? item?.bgColor : '',
              '&:hover': {
                backgroundColor: selectedItem?.appointment_status === item?.title ? item?.bgColor : '',
                color: selectedItem?.appointment_status === item?.title ? '#fff' : '#000',
              },
            }}
            onClick={() => handleStatus(item?.title)}
          >
            {item?.title}
          </MenuItem>
        ))}
      </DropDown>
    </>
  );
};

export default ClinicalMain;

const tableHead = [
  'Date',
  'Name',
  'Gender',
  'Age',
  'Patient Type',
  'Status',
  // 'visit Id',
  // 'Visit Time',
  'Appointment Time',
  'Duration',
  'Visit Type',
  // 'Action',
];

// const statusList = ['Scheduled', 'Visited'];

{
  /* <Grid item xs={12} md={2}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Doctor')}
            disableClearable={true}
            list={BUStaffList}
            getOptionLabel={(option) => option?.name || BUStaffList[0]?.name}
            changehandler={(newValue) => handleDoctor(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */
}
{
  /* <Grid item xs={12} md={2}>
          <MuiAutoComplete
            name="status"
            label={t("status")}
            list={statusList}
            getOptionLabel={(option) => option || ""}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid> */
}

{
  /* <Grid item xs={2}>
          <PatientHistoryBox>
            <Box className="head">{t("Alerts")}</Box>
            <Box className="body">
              <Box className="ListWrapper">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                  <Box className="addNew">
                    <Typography>rizwan</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </PatientHistoryBox>
          <PatientHistoryBox>
            <Box className="head">{t("Menu")}</Box>
            <Box className="body">
              <Box className="ListWrapper">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                  <Box className="addNew">
                    <Typography>rizwan</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </PatientHistoryBox>
        </Grid> */
}
{
  /* <Tooltip
                      placement="left"
                      title={clinical_section_module?.view ? 'move to patient file' : "You don't have file permission"}
                    >
                      <span>
                        {`${item?.patient_information?.patient_mrn} - ${item?.patient_information?.first_name || ''} ${
                          item?.patient_information?.family_name || ''
                        } ` || '-'}
                      </span>
                    </Tooltip> */
}
{
  /* <TableCell>{item?.visit_id}</TableCell> */
}
{
  /* <TableCell>{item?.visit_time?.slice(10, 20)}</TableCell> */
}
{
  /* <TableCell align="center">
                      {clinical_section_module?.view && (
                        <Link to={`patient-view/${item?.id}/${item?.patient_id}#vital-signs`}>view</Link>
                      )}
                    </TableCell> */
}

// const statusDropDown = (
//   <DropDown control={show1} setcontrol={setShow1} mtop="1.7rem">
//     {statusArr?.map((item) => (
//       <MenuItem
//         sx={{
//           fontSize: '14px !important',
//           width: '6rem',
//           color: selectedItem?.appointment_status === item?.name ? '#fff' : '#000',
//           backgroundColor: selectedItem?.appointment_status === item?.name ? item?.bgColor : '',
//           '&:hover': {
//             backgroundColor: selectedItem?.appointment_status === item?.name ? item?.bgColor : '',
//             color: selectedItem?.appointment_status === item?.name ? '#fff' : '#000',
//           },
//         }}
//         onClick={() => handleStatus(item?.name)}
//       >
//         {item?.name}
//       </MenuItem>
//     ))}
//   </DropDown>
// );

{
  /* <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: selectedItem?.appointment_status === 'Scheduled' ? '#17a2b8' : '',
          color: selectedItem?.appointment_status === 'Scheduled' ? '#fff' : '#000',
          '&:hover': {
            backgroundColor: selectedItem?.appointment_status === 'Scheduled' ? '#17a2b8' : '',
            color: selectedItem?.appointment_status === 'Scheduled' ? '#fff' : '#000',
          },
        }}
        onClick={() => handleStatus('Scheduled')}
      >
        Scheduled
      </MenuItem>
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: selectedItem?.appointment_status === 'Visited' ? '#BC8F8F' : '',
          color: selectedItem?.appointment_status === 'Visited' ? '#fff' : '#000',
          '&:hover': {
            backgroundColor: selectedItem?.appointment_status === 'Visited' ? '#BC8F8F' : '',
            color: selectedItem?.appointment_status === 'Visited' ? '#fff' : '#000',
          },
        }}
        onClick={() => handleStatus('Visited')}
      >
        Visited
      </MenuItem> */
}
