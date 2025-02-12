import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import PatientsDrawer from './components/PatientsDrawer';
import AppointmentCalendar from './components/AppointmentCalendar';
import AppointmentFilters from './components/AppointmentFilters';
import { Main } from '../../styles';
import { RandomGeneratedCode } from '../../../../services/shared/SharedApi';
import {
  handleAppointmentData,
  handleApptBulkServices,
  handleAptData,
  handleAptFilters,
  handleAptTimeList,
  handleBillPackageService,
  openCreateAppointment,
} from './config/AppointmentSlice';
import { useDispatch, useSelector } from 'react-redux';
import {
  AptInfo,
  AptSpecialities,
  GetAptPractitioners,
  GetBillingAppt,
  GetCodeAndComplaints,
  GetCreateAptStaff,
  ViewSingleAppointment,
} from './config/AppointmentApi';
import { getDateFormate, getToday } from '../../../../constants/helper';
import { useLocation } from 'react-router-dom';
import ApptLinksDropdown from './components/ApptLinksDropdown';
import ApptNewButton from './components/ApptNewButton';
import moment from 'moment';

const AppointmentsMain = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const dataFetchedRef = useRef(false);
  const { aptFilters, staffdurationList, staffTimeSlotList } = useSelector((state) => state.AppointmentSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_information } = roleHasPermissionList;
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isTempPatient, setIsTempPatient] = useState(false);
  const [tempAptData, setTempAptData] = useState(null);

  const handleRefresh = () => {
    if (!aptFilters?.speciality_id) {
      dispatch(
        handleAppointmentData({
          check: 'reset',
        })
      );
      dispatch(
        handleAptData({
          check: '0',
        })
      );
      setLoading(true);
      dispatch(AptSpecialities(getDateFormate(getToday())))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const spList = data?.data;
            dispatch(
              GetAptPractitioners({
                sub_speciality_id: spList[0]?.sub_specialities[0]?.id || '',
                appointment_date: getDateFormate(getToday()),
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  const doctList = data?.data;
                  const filterObj = {
                    date: getDateFormate(getToday()),
                    day_count: aptFilters?.day_count,
                    speciality_id: spList[0]?.id || '',
                    sub_speciality_id: spList[0]?.sub_specialities[0]?.id || '',
                    staff_id: [],
                  };
                  dispatch(AptInfo(filterObj))
                    .unwrap()
                    .then(({ data }) => {
                      if (data?.success) {
                        dispatch(
                          handleAptData({
                            check: '1',
                          })
                        );
                      }
                    });
                  dispatch(
                    handleAptFilters({
                      check: 'calDate',
                      newValue: getToday(),
                    })
                  );
                  if (state?.isApptFromPatient) {
                    handleCreateAppointment(filterObj);
                  }
                  if (state?.isApptFromPatientEdit) {
                    handleEditAppointment(doctList);
                  }
                  setLoading(false);
                }
              });
          }
        });
    } else {
      const filterObj = {
        date: moment(aptFilters?.date).format('DD-MM-YYYY'),
        day_count: aptFilters?.day_count,
        speciality_id: aptFilters?.speciality_id || '',
        sub_speciality_id: aptFilters?.sub_speciality_id || '',
        staff_id: [],
      };
      dispatch(AptInfo(filterObj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAptData({
                check: '1',
              })
            );
          }
        });
    }
  };

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    handleRefresh();
  }, []);

  const handleCreateAppointment = (filterObj) => {
    dispatch(
      handleAppointmentData({
        check: 'spec',
        value: filterObj?.speciality_id,
      })
    );

    dispatch(
      handleAppointmentData({
        check: 'subspec',
        value: filterObj?.sub_speciality_id,
      })
    );
    dispatch(
      GetCreateAptStaff({
        sub_speciality_id: filterObj?.sub_speciality_id || '',
        appointment_date: filterObj?.date,
      })
    )
      .unwrap()
      .then(({ data }) => {
        dispatch(RandomGeneratedCode('appointment'));
        dispatch(
          handleAppointmentData({
            check: 'doctor',
            value: data?.data[0],
          })
        );

        dispatch(
          handleAptTimeList({
            doctor: data?.data[0],
          })
        );
        // console.log(staffTimeSlotList);
        dispatch(
          handleAppointmentData({
            check: 'startTime',
            value: staffTimeSlotList[0],
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'duration',
            value: staffdurationList[0],
          })
        );

        dispatch(
          handleAppointmentData({
            check: 'date',
            value: getToday(),
          })
        );
        dispatch(openCreateAppointment(true));
      });
  };

  const handleEditAppointment = (doctList) => {
    dispatch(openCreateAppointment(true));
    dispatch(ViewSingleAppointment(state?.apptId))
      .unwrap()
      .then(({ data: { data } }) => {
        dispatch(GetCodeAndComplaints(data?.id));
        const index = doctList.findIndex((i) => i.id === data?.staff_id?.id);
        const docObj = doctList[index];

        dispatch(
          handleAppointmentData({
            check: 'spec',
            value: data?.speciality_information?.id,
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'subspec',
            value: data?.sub_speciality_id?.id,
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
            value: data?.start_time,
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'duration',
            value: data?.start_time?.duration,
          })
        );

        const billBody = {
          appointment_id: data?.id,
          business_unit_id: logedinBusinessunitList[0]?.id,
          bill_type: data?.patient_type,
          practitioner_id: data?.staff_id?.id,
          patient_id: data?.patient_id?.id,
          gender: data?.patient_id?.gender,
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
      });
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <PatientsDrawer open={open} setOpen={setOpen} />
        <Main open={open}>
          <Box className="apptHeadWrapper">
            <IconButton onClick={() => setOpen(!open)}>
              <MenuIcon color="primary" className="menuIconStyle" />
            </IconButton>
            {/* apt filters */}
            <AppointmentFilters getLoading={setLoading} />
            {/* new btn */}
            <ApptNewButton
              isTempPatient={isTempPatient}
              setIsTempPatient={setIsTempPatient}
              tempAptData={tempAptData}
              setTempAptData={setTempAptData}
              handleCreateAppointment={handleCreateAppointment}
            />
            {/* dropdown */}
            <ApptLinksDropdown setIsTempPatient={setIsTempPatient} setTempAptData={setTempAptData} />
          </Box>
          {/* appointment calandar */}
          <AppointmentCalendar setIsTempPatient={setIsTempPatient} loading={loading} />
        </Main>
      </Box>
    </>
  );
};
export default AppointmentsMain;
