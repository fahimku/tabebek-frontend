import React, { useEffect } from 'react';
import { Box, CircularProgress, Grid, IconButton, MenuItem, Skeleton, TableCell, TableRow } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTable from 'src/components/ui/MuiTable';
import DropDown from 'src/components/ui/DropDown';
import {
  AptDoctors,
  AptPatients,
  GetCodeAndComplaints,
  SearchAppointment,
  ViewSingleAppointment,
} from '../../../config/AppointmentApi';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetSingleBillingAppointment } from 'src/features/billing/config/BillingApi';
import {
  handleAppointmentData,
  handleAptBillingList,
  handleAptTimeList,
  openCreateAppointment,
} from '../../../config/AppointmentSlice';
import { useCallback } from 'react';

const SearchAppointmentModal = ({ close }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, reset } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      appointment_status: '',
      patient_id: '',
      staff_id: '',
    },
  });
  const { aptDoctorsList, aptPatientsList, searchAppointmentList, createAptStaffList } = useSelector(
    (state) => state.AppointmentSlice
  );

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(null);
  const [selectedValue, setSelectedValue] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [loading, setLoading] = useState(false);
  const [isPatient, setIsPatient] = useState(false);

  const handledropdown = (e, selectedItem) => {
    setSelectedValue(selectedItem);
    setShow1(e.currentTarget);
  };

  const body = {
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    appointment_status: watch('appointment_status'),
    patient_id: watch('patient_id'),
    staff_id: watch('staff_id'),
    start_point: page1,
    limit: rowsPerPage1,
  };

  const fetchList = useCallback(() => {
    setLoading(true);
    dispatch(SearchAppointment(body)).then(() => {
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    show && fetchList();
  }, [page1, rowsPerPage1]);

  const handleDocList = () => {
    if (aptDoctorsList?.length === 0) {
      dispatch(AptDoctors());
    }
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc((value) => {
      setIsPatient(true);
      return dispatch(
        AptPatients({
          search: value,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsPatient(false);
          }
        });
    }, 1000),
    []
  );

  const handleFilter = (data) => {
    console.log(data);
    setLoading(true);
    setPage1(0);
    setRowsPerPage1(10);
    data.start_point = 0;
    data.limit = 10;
    data.start_date = getDateFormate(data.start_date);
    data.end_date = getDateFormate(data.end_date);
    dispatch(SearchAppointment(data)).then(() => {
      setLoading(false);
    });
  };

  const handleSearchApt = () => {
    fetchList();
    setShow(true);
    close();
  };

  const handleViewAppointment = () => {
    setShow1(null);
    dispatch(ViewSingleAppointment(selectedValue?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        // cheif complaint and icd code list
        dispatch(GetCodeAndComplaints(selectedValue?.id));
        const index = createAptStaffList.findIndex((i) => i.id === data?.staff_id?.id);
        const docObj = createAptStaffList[index];

        dispatch(
          handleAppointmentData({
            check: 'doctor',
            value: docObj,
          })
        );
        dispatch(
          handleAptTimeList({
            doctor: docObj,
          })
        );

        dispatch(
          handleAppointmentData({
            check: 'startTime',
            value: data?.start_time?.start_time?.slice(0, 5),
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'duration',
            value: data?.start_time?.duration,
          })
        );
        const billBody = {
          appointment_id: selectedValue?.id,
          start_point: 0,
          limit: 10,
        };
        dispatch(GetSingleBillingAppointment(billBody))
          .unwrap()
          .then(({ data }) => {
            dispatch(handleAptBillingList(data?.data));
          });

        dispatch(openCreateAppointment(true));
      });
  };

  return (
    <>
      <MenuItem onClick={() => handleSearchApt()}>Search Appointment List</MenuItem>
      <MuiSideModal
        open={show}
        close={() => {
          reset();
          setShow(false);
        }}
        title="Appointments List View"
      >
        <Grid
          container
          spacing={2}
          marginTop
          marginBottom
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleFilter(data))}
        >
          <Grid item xs={12} md={6} lg={3}>
            <MuiAutoComplete
              name="staff_id"
              label="Doctors"
              list={aptDoctorsList}
              onOpen={() => handleDocList()}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MuiAutoComplete
              name="patient_id"
              label={t('patient_name')}
              placeholder="search patient by name/ MRN/ Phone/ ID"
              list={aptPatientsList}
              getOptionLabel={(option) => option?.name || ''}
              onInputChange={(newValue) => handlePatientSearch(newValue)}
              //   changehandler={(newValue) => handlePatient(newValue)}
              //   handleKeyDown={(e) => handleSearchKeyDown(e)}
              endIcon={isPatient && <CircularProgress color="inherit" size={20} />}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MuiSelect
              name="appointment_status"
              label={t('Appointment Status')}
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">All</MenuItem>
              {list.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MuiDatePicker
              name="start_date"
              label={t('start_date')}
              inputFormat="dd-MM-yyyy"
              maxDate={watch('end_date')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              inputFormat="dd-MM-yyyy"
              minDate={watch('start_date')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiSubmitBtn text="Filter" marginLeft="0px" />
          </Grid>
        </Grid>
        <Box marginTop={5}>
          {loading ? (
            [1, 2, 3, 4, 5]?.map((item) => <Skeleton key={item} variant="text" sx={{ fontSize: '2rem' }} />)
          ) : searchAppointmentList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={onlineAptTitles}>
                {searchAppointmentList?.data?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.appointment_date}</TableCell>
                    <TableCell>{item?.appointment_id}</TableCell>
                    <TableCell>{item?.staff_information?.name}</TableCell>
                    <TableCell>{item?.appointment_status}</TableCell>
                    <TableCell>{`${item?.patient_information?.patient_mrn} - ${item?.patient_information?.first_name} ${item?.patient_information?.family_name}`}</TableCell>
                    <TableCell>{item?.speciality_information?.speciality}</TableCell>
                    <TableCell>{`${item?.start_time} - ${item?.end_time}`}</TableCell>
                    <TableCell align="center">
                      <IconButton onClick={(e) => handledropdown(e, item)}>
                        <MoreIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t('Appointments per page')}
                count={searchAppointmentList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('Appointments')} />
          )}
        </Box>
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show1} setcontrol={setShow1}>
          <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
        </DropDown>
      </MuiSideModal>
    </>
  );
};

export default SearchAppointmentModal;

const list = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show'];

const onlineAptTitles = ['Date', 'Appt. Id', 'Practitioner', 'Appt. Status', 'Patient', 'speciality', 'Time', 'Action'];
// const handleViewAppointment = () => {
//   setShow1(false);
//   dispatch(ViewSingleAppointment(selectedValue?.id))
//     .unwrap()
//     .then(({ data: { data } }) => {
//       var viewData = data;
//       var arr = [];
//       subspecialitiesWithIdList?.map((item) => {
//         arr.push({
//           id: item?.id,
//           name: item?.name,
//         });
//       });

//       const billBody = {
//         appointment_id: selectedValue?.id,
//         start_point: 0,
//         limit: 10,
//       };

//       // cheif complaint and icd code list
//       dispatch(GetCodeAndComplaints(selectedValue?.id));

//       dispatch(GetSingleBillingAppointment(billBody))
//         .unwrap()
//         .then(({ data: data }) => {
//           // console.log(data?.data);
//           dispatch(handleAptBillingList(data?.data));
//         });

//       const docBody = {
//         date: data?.appointment_date || today,
//         sub_speciality_id: arr,
//         speciality_id: aptFilters?.speciality_id,
//         start_time: data?.start_time?.start_time,
//         appointment_id: data?.id,
//       };
//       dispatch(GetPractitioner(docBody));

//       dispatch(
//         GetStaffTimeSlot({
//           date: data?.appointment_date || today,
//           staff_id: data?.staff_id,
//           appointment_id: data?.id,
//         })
//       )
//         .unwrap()
//         .then(({ data: { data } }) => {
//           data?.map((item) => {
//             var str1 = item?.start_time;
//             var str2 = viewData?.start_time?.start_time;

//             str1 = str1.split(':');
//             str2 = str2.split(':');
//             var totalSeconds1 = parseInt(str1[0] * 3600 + str1[1] * 60 + str1[0]);
//             var totalSeconds2 = parseInt(str2[0] * 3600 + str2[1] * 60 + str2[0]);
//             if (totalSeconds1 === totalSeconds2) {
//               dispatch(handleStaffDurationList(item?.duration_endtime));
//               dispatch(
//                 handleAppointmentData({
//                   check: 'duration',
//                   value: item?.duration_endtime[0],
//                 })
//               );
//             }
//           });
//         });
//       dispatch(openCreateAppointment(true));
//     });
// };
