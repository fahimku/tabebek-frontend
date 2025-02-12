import { Box, Grid, IconButton, MenuItem, Skeleton, TableCell, TableRow } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTable from 'src/components/ui/MuiTable';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import { getDateFormate, getToday } from 'src/constants/helper';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import { t } from 'i18next';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import DeleteTempAptModal from './DeleteTempAptModal';
import RejectTempAptModal from './RejectTempAptModal';
import { useEffect } from 'react';
import { fabClasses } from '@material-ui/core';
import { TempRandomMrn, WebAptRequests } from '../config/TemporaryAptApi';
import {
  GetCreateAptStaff,
  GetCodeAndComplaints,
  SearchPatient,
  ViewSingleAppointment,
  GetBillingAppt,
} from '../../appointments/config/AppointmentApi';
import {
  handleAppointmentData,
  handleApptBulkServices,
  handleAptTimeList,
  handleBillPackageService,
  handleSubSpecList,
  openCreateAppointment,
} from '../../appointments/config/AppointmentSlice';

const OnlineAptRequest = ({ setIsTempPatient, setTempAptData }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      status: '',
    },
  });
  const { aptSpecialitiesList, createAptStaffList } = useSelector((state) => state.AppointmentSlice);
  const { webAptRequestsList } = useSelector((state) => state.TemporaryAptSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const [show, setShow] = useState(null);
  const [show4, setShow4] = useState(false);
  const [selectedValue, setSelectedValue] = useState(null);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [loading, setLoading] = useState(fabClasses);

  const body = {
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    status: '',
    start_point: 0,
    limit: 10,
    type: 'Active',
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(WebAptRequests(body)).then(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    show4 && fetchList();
  }, [page1, rowsPerPage1]);

  const handleFilter = (data) => {
    setLoading(true);
    setPage1(0);
    setRowsPerPage1(10);
    body.start_point = 0;
    body.limit = 10;
    body.start_date = getDateFormate(data.start_date);
    body.end_date = getDateFormate(data.end_date);
    body.status = data?.status === 'Select' ? '' : data?.status;
    dispatch(WebAptRequests(body)).then(() => {
      setLoading(false);
    });
  };

  const handleOnlineApt = () => {
    setShow(null);
    dispatch(RandomGeneratedCode('appointment'));
    dispatch(openCreateAppointment(true));

    if (selectedValue?.patient_information?.patient_mrn) {
      setIsTempPatient(false);

      dispatch(
        SearchPatient({
          search: selectedValue?.patient_information?.iqama_id_no,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAppointmentData({
                check: 'patient',
                value: data?.data[0],
              })
            );
            dispatch(
              handleAppointmentData({
                check: 'patientBillType',
                value: data?.data[0]?.bill_type,
              })
            );
            dispatch(
              handleAppointmentData({
                check: 'patientBillType',
                value: data?.data[0]?.bill_type,
              })
            );
          }
        });
    } else {
      dispatch(
        handleAppointmentData({
          check: 'patient',
          value: selectedValue,
        })
      );
      dispatch(TempRandomMrn('tem_patient_mrn'));
      setIsTempPatient(true);
    }

    setTempAptData(selectedValue);
    const index = aptSpecialitiesList?.findIndex((i) => i?.id === selectedValue?.speciality_id);
    var subId = aptSpecialitiesList[index]?.sub_specialities[0]?.id;
    dispatch(handleSubSpecList(aptSpecialitiesList[index]?.sub_specialities));
    dispatch(
      handleAppointmentData({
        check: 'spec',
        value: selectedValue?.speciality_id,
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'subspec',
        value: subId,
      })
    );

    dispatch(
      GetCreateAptStaff({
        sub_speciality_id: aptSpecialitiesList[index]?.sub_specialities[0]?.id || '',
        appointment_date: getDateFormate(new Date(selectedValue?.appointment_date)),
      })
    )
      .unwrap()
      .then(({ data }) => {
        dispatch(
          handleAppointmentData({
            check: 'doctor',
            value: selectedValue?.staff_information,
          })
        );

        dispatch(
          handleAptTimeList({
            doctor: data?.data[0],
          })
        );

        dispatch(
          handleAppointmentData({
            check: 'date',
            value: selectedValue?.appointment_date,
          })
        );
      });
  };

  const handleViewAppointment = () => {
    setShow(null);
    dispatch(ViewSingleAppointment(selectedValue?.appointment_id))
      .unwrap()
      .then(({ data: { data } }) => {
        // cheif complaint and icd code list
        dispatch(GetCodeAndComplaints(selectedValue?.appointment_id));
        const index = createAptStaffList.findIndex((i) => i.id === data?.staff_id?.id);
        const docObj = createAptStaffList[index];

        dispatch(
          handleAppointmentData({
            check: 'spec',
            value: data?.speciality_information?.id,
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'subspec',
            value: data?.sub_specialty_id?.id,
          })
        );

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
            value: {
              status: false,
              start_time: data?.start_time?.start_time?.slice(0, 5),
            },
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
          business_unit_id: logedinBusinessunitList[0]?.id,
          bill_type: selectedValue?.patient_type,
          practitioner_id: selectedValue?.staff_id?.id,
          patient_id: selectedValue?.patient_id?.id,
          gender: selectedValue?.patient_id?.gender,
        };
        dispatch(GetBillingAppt(billBody))
          .unwrap()
          .then(({ data }) => {
            dispatch(
              handleApptBulkServices({
                check: 'list',
                newList: data?.data?.bulk_service,
              })
            );
            dispatch(
              handleBillPackageService({
                check: 'list',
                newList: data?.data?.draft_services?.map(({ service_order_id, ...keepAttrs }) => keepAttrs),
              })
            );
          });

        dispatch(openCreateAppointment(true));
      });
  };

  const handleAptModal = () => {
    const body = {
      start_date: getDateFormate(getToday()),
      end_date: getDateFormate(getToday()),
      status: '',
      start_point: 0,
      limit: 10,
      type: 'Active',
    };
    dispatch(WebAptRequests(body)).then(() => {
      setLoading(false);
      setShow4(true);
      setShow(null);
    });
  };

  return (
    <>
      <MenuItem onClick={() => handleAptModal()}>Online Appointment Requests</MenuItem>
      <MuiSideModal open={show4} close={() => setShow4(false)} title="Online Appointment Requests">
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
            <MuiSelect
              name="status"
              label={t('Status')}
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
          ) : webAptRequestsList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={onlineAptTitles}>
                {webAptRequestsList?.data?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item?.name || '-'}</TableCell>
                    <TableCell>{item?.phone || '-'}</TableCell>
                    <TableCell>{item?.national_id || '-'}</TableCell>
                    <TableCell>{item?.status || '-'}</TableCell>
                    <TableCell>{item?.patient_information?.patient_mrn || '-'}</TableCell>
                    <TableCell>{item?.staff_information?.name || '-'}</TableCell>
                    <TableCell>{item?.speciality_information?.name || '-'}</TableCell>
                    <TableCell>{item?.appointment_date || '-'}</TableCell>
                    <TableCell>{item?.appointment_time || '-'}</TableCell>
                    <TableCell align="center">
                      {/* {item?.status === 'Approved' ? (
                        'Appointment Created'
                      ) : (
                      )} */}
                      <IconButton
                        onClick={(event) => {
                          setShow(event.currentTarget);
                          setSelectedValue(item);
                        }}
                      >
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
                count={webAptRequestsList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('Appointments')} />
          )}
        </Box>
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          {selectedValue?.status === 'Approved' && (
            <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
          )}
          {selectedValue?.status !== 'Approved' && selectedValue?.status !== 'Rejected' && (
            <MenuItem onClick={() => handleOnlineApt()}>Make Appointment</MenuItem>
          )}
          {selectedValue?.status !== 'Approved' && selectedValue?.status !== 'Rejected' && (
            <RejectTempAptModal close={() => setShow(null)} id={selectedValue?.id} />
          )}
          {selectedValue?.status !== 'Approved' && (
            <DeleteTempAptModal close={() => setShow(null)} id={selectedValue?.id} />
          )}
        </DropDown>
      </MuiSideModal>
    </>
  );
};

export default OnlineAptRequest;

const list = ['Pending', 'Approved', 'Reject'];

const onlineAptTitles = [
  'Sr.',
  'Name.',
  'Phone',
  'National Id',
  'Status',
  'MRN',
  'Practitioner',
  'Speciality',
  'date',
  'time',
  'Action',
];
