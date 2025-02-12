import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import React from 'react';
import { PatientCardWrapper, PatientCardLeftSide } from '../../../styles';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import {
  handleAppointmentData,
  handleApptBulkServices,
  handleAptTimeList,
  handleAptUniqueId,
  handleBillPackageService,
  openCreateAppointment,
} from '../config/AppointmentSlice';
import { useDispatch, useSelector } from 'react-redux';
import { cancelStamp, greenMale, insuranceIcon, volitWomen } from '../../../../../constants/images';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { GetBillingAppt, GetCodeAndComplaints, ViewSingleAppointment } from '../config/AppointmentApi';
import { CircularProgressbar } from 'react-circular-progressbar';
import { toast } from 'react-toastify';
import { generateUniqueId } from 'src/utils/uniqueIds';
import Person2Icon from '@mui/icons-material/Person2';
import PersonIcon from '@mui/icons-material/Person';

export const checkAptColor = (status) => {
  switch (status) {
    case 'Scheduled':
      return '#17a2b8c2';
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
      return '#FFC0CB';
  }
};

const AppointmentPatientCard = ({ patientAppointment, top, left, width }) => {
  const dispatch = useDispatch();
  const {
    bill_type,
    duration,
    appointment_status,
    patient_information,
    payment_status_display,
    payment_staus,
    bulk_count,
  } = patientAppointment;
  const { createAptStaffList, aptFilters } = useSelector((state) => state.AppointmentSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment } = roleHasPermissionList;
  const { patient_id, first_name, middle_name, gender, family_name } = patient_information;
  const patientName = `${first_name || ''} ${middle_name || ''}  ${family_name || ''}`;
  // console.log(patient_information);
  // ${patient_information?.patient_mrn || ''}

  const handlePatientCard = () => {
    if (appointment_status === 'Cancelled') toast.warn('Cancelled Appointment not Editable');
    else {
      dispatch(openCreateAppointment(true));
      dispatch(ViewSingleAppointment(patientAppointment?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          dispatch(GetCodeAndComplaints(data?.id));
          const index = createAptStaffList.findIndex((i) => i.id === data?.staff_id?.id);
          const docObj = createAptStaffList[index];
          const isAptUniqueId = data?.appointment_information?.unique_id
            ? data?.appointment_information?.unique_id
            : generateUniqueId();
          // console.log(data);
          dispatch(handleAptUniqueId(isAptUniqueId));
          dispatch(
            handleAppointmentData({
              check: 'serviceType',
              value: data?.service_type,
            })
          );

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
                start_time: data?.start_time?.start_time?.slice(0, 5),
                status: data?.start_time?.status || false,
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
    }
  };
  return (
    <PatientCardWrapper
      onClick={() => {
        if (appointment?.edit) {
          handlePatientCard();
        } else {
          toast.warn("You don't have Edit access.");
        }
      }}
      key={patient_id}
      id={patient_id}
      status={checkAptColor(appointment_status)}
      duration={(parseFloat(duration) + 1) * 2}
      top={top}
      left={left}
      width={width}
    >
      {appointment_status === 'Cancelled' && (
        <img
          src={cancelStamp}
          alt="cancelStamp"
          style={{
            width: '4rem',
            height: '4rem',
            position: 'absolute',
            top: '0',
            left: '45%',
          }}
        />
      )}
      <span> {patientName}</span>
      <Typography className="cardTitle">
        <span
          style={{
            fontSize: '12px',
          }}
        >
          {` ${bulk_count}`}
        </span>
      </Typography>

      <PatientCardLeftSide>
        {/* <Tooltip title="invoice paid">
          <IconButton
            disableRipple
            sx={{
              padding: "0",
            }}
          >
            <MuiIcon statusImage={<CheckCircleIcon className="greenIcons" />} />
          </IconButton>
        </Tooltip> */}
        <Tooltip title={gender}>
          {gender === 'Male' && (
            <PersonIcon
              sx={{
                margin: '0 .5rem',
                fontSize: '1.3rem',
                color: '#49d364 !important',
              }}
            />
          )}
          {gender === 'Female' && (
            <Person2Icon
              sx={{
                margin: '0 .5rem',
                fontSize: '1.3rem',
                color: '#f33cc7 !important',
              }}
            />
          )}
        </Tooltip>
        {payment_status_display !== 'No' && (
          <Tooltip title={payment_staus < 100 ? 'partialy paid' : 'complete paid'}>
            <Box
              sx={{
                display: 'flex',
                width: '16px',
                height: '18px',
              }}
            >
              <CircularProgressbar value={payment_staus} />
            </Box>
          </Tooltip>
        )}
        <Tooltip title={bill_type}>
          {bill_type === 'Cash' && <MonetizationOnIcon className="greenIcons" />}
          {bill_type === 'Credit' && <CreditCardIcon className="greenIcons" />}
          {bill_type === 'Insurance' && <img src={insuranceIcon} className="greenIcons" alt="greenmale" />}
        </Tooltip>
      </PatientCardLeftSide>
    </PatientCardWrapper>
  );
};

export default AppointmentPatientCard;

// var arr = [];
// subspecialitiesWithIdList?.map((item) => {
//   arr.push({
//     id: item?.id,
//     name: item?.name,
//   });
// });

{
  /* {Number(appointment_slot_height) === 15 ||
      Number(appointment_slot_height) === 30 ? (
        <>
        
        </>
      ) : (
        <>
          <PatientCardLeftSide>
            <Box>
              <Typography className="cardTitle">{patient_name}</Typography>
              <Typography className="cardSubTitle">Physician</Typography>
            </Box>
            <Typography className="companyName">Bupa</Typography>
          </PatientCardLeftSide>
          <Box
            sx={{
              position: "relative",
            }}
          >
            <Box
              sx={{
                marginTop: "2.5rem !important",
                marginRight: ".7rem !important",
              }}
            >
              <img
                src={gender === "Male" ? greenMale : volitWomen}
                className="greenIcons"
                alt="greenmale"
              />
              <MuiIcon
                statusImage={
                  appointment_status === "Scheduled" ? (
                    <img
                      src={insuranceIcon}
                      className="greenIcons"
                      alt="greenmale"
                    />
                  ) : (
                    <CreditCardIcon className="greenIcons" />
                  )
                }
              />
            </Box>
          </Box>
        </>
      )} */
}
