import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton, MenuItem } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { MoreIcon, TitleWrapper } from '../../../../services/shared/sharedStyle';
import PatientsDrawer from './components/PatientsDrawer';
import AppointmentCalendar from './components/AppointmentCalendar';
import AppointmentFilters from './components/AppointmentFilters';
import { Main } from '../../styles';
import DropDown from '../../../../components/ui/DropDown';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { ExportFile, RandomGeneratedCode } from '../../../../services/shared/SharedApi';
import ImportModal from '../../../../components/ui/ImportModal';
import {
  handleAppointmentData,
  handleAptBillingList,
  handleAptData,
  handleAptFilters,
  handleAptTimeList,
  openCreateAppointment,
} from './config/AppointmentSlice';
import { useDispatch, useSelector } from 'react-redux';
import {
  AptInfo,
  AptSpecialities,
  GetAptPractitioners,
  GetCodeAndComplaints,
  GetCreateAptStaff,
  GetStaffTimeSlot,
  ViewSingleAppointment,
} from './config/AppointmentApi';
import { getDateFormate, getToday } from '../../../../constants/helper';
import AddUpdateAppointment from './components/AddUpdateAppointment';
import { useLocation, useNavigate } from 'react-router-dom';
import OnlineAptRequest from '../temporary-appointments/components/OnlineAptRequest';
import SearchAppointmentModal from './components/utils/blocks/SearchAppointmentModal';
import { GetSingleBillingAppointment } from 'src/features/billing/config/BillingApi';

const AppointmentsMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const dataFetchedRef = useRef(false);
  const { aptFilters, isCreateAppointment, staffdurationList, staffTimeSlotList } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment, patient, appointment_import, appointment_export } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [show1, setShow1] = useState(false);
  const [show3, setShow3] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isTempPatient, setIsTempPatient] = useState(false);
  const [tempAptData, setTempAptData] = useState(null);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    setLoading(true);
    dispatch(AptSpecialities(getDateFormate(getToday())))
      .unwrap()
      .then(({ data }) => {
        const spList = data?.data;
        dispatch(
          GetAptPractitioners({
            sub_speciality_id: spList[0]?.sub_specialities[0]?.id || '',
            appointment_date: getDateFormate(getToday()),
          })
        )
          .unwrap()
          .then(({ data }) => {
            const doctList = data?.data;
            dispatch(
              AptInfo({
                date: getDateFormate(getToday()),
                day_count: aptFilters?.day_count,
                speciality_id: spList[0]?.id || '',
                sub_speciality_id: spList[0]?.sub_specialities[0]?.id || '',
                staff_id: [],
              })
            );
            dispatch(
              handleAptData({
                check: '1',
              })
            );
            dispatch(
              handleAptFilters({
                check: 'calDate',
                newValue: getToday(),
              })
            );
            if (state?.isApptFromPatient) {
              handleCreateAppointment();
            }
            if (state?.isApptFromPatientEdit) {
              handleEditAppointment(doctList);
            }
            setLoading(false);
          });
      });
  }, []);

  const handleCreateAppointment = () => {
    setShow3(null);

    dispatch(
      handleAppointmentData({
        check: 'spec',
        value: aptFilters?.speciality_id,
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'subspec',
        value: aptFilters?.sub_speciality_id,
      })
    );
    dispatch(
      GetCreateAptStaff({
        sub_speciality_id: aptFilters?.sub_speciality_id || '',
        appointment_date: getDateFormate(new Date(aptFilters?.date)),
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
            value: aptFilters?.speciality_id,
          })
        );
        dispatch(
          handleAppointmentData({
            check: 'subspec',
            value: aptFilters?.sub_speciality_id,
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
          start_point: 0,
          limit: 10,
        };

        dispatch(GetSingleBillingAppointment(billBody))
          .unwrap()
          .then(({ data }) => {
            dispatch(handleAptBillingList(data?.data));
          });
      });
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <PatientsDrawer open={open} setOpen={setOpen} />
        <Main open={open}>
          <TitleWrapper>
            <IconButton onClick={() => setOpen(!open)}>
              <MenuIcon color="primary" className="menuIconStyle" />
            </IconButton>
            {/* apt filters */}
            <AppointmentFilters getLoading={setLoading} />
            {/* dropdown */}
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={(e) => setShow3(e.currentTarget)}
            />
            <IconButton onClick={(e) => setShow(e.currentTarget)}>
              <MoreIcon />
            </IconButton>
          </TitleWrapper>
          {/* appointment calandar */}
          {isCreateAppointment && (
            <AddUpdateAppointment
              isTempPatient={isTempPatient}
              setIsTempPatient={setIsTempPatient}
              tempAptData={tempAptData}
              setTempAptData={setTempAptData}
            />
          )}
          <AppointmentCalendar loading={loading} setIsTempPatient={setIsTempPatient} />
        </Main>
      </Box>

      {show1 && <ImportModal open={show1} close={() => setShow1(false)} name="appointments" type="appointment" />}

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        {appointment_import?.add && <MenuItem onClick={() => setShow1(true)}>Import</MenuItem>}
        {appointment_import?.view && <MenuItem onClick={() => dispatch(ExportFile('appointment'))}>Export</MenuItem>}
        <MenuItem onClick={() => navigate('/bulk-appointment')}>Bulk Appointments</MenuItem>
        {/* online appointment request */}
        <OnlineAptRequest setIsTempPatient={setIsTempPatient} setTempAptData={setTempAptData} />
        <SearchAppointmentModal close={() => setShow(false)} />
      </DropDown>

      {/* create new dropdown */}
      <DropDown ddlist={[]} ddWidth="8rem" control={show3} setcontrol={setShow3}>
        {appointment?.add && <MenuItem onClick={() => handleCreateAppointment()}>Appointment</MenuItem>}
        {patient?.add && <MenuItem onClick={() => navigate('/patient/create')}>patient</MenuItem>}
        {/* {patient?.add && <MenuItem onClick={() => navigate('/patient/create')}>Invoice</MenuItem>} */}
      </DropDown>
    </>
  );
};
export default AppointmentsMain;
