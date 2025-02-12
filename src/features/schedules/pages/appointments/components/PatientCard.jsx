import { Avatar, Box, Chip, MenuItem, Typography, Tooltip, Button } from '@mui/material';
import React, { useState } from 'react';
import { PatientWrapper } from '../../../styles';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import DropDown from '../../../../../components/ui/DropDown';
import { greenMale, insuranceIcon, volitWomen } from '../../../../../constants/images';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useDispatch, useSelector } from 'react-redux';
import {
  handleAppointmentData,
  handleApptBulkServices,
  handleAptData,
  handleAptList,
  handleAptTimeList,
  handleBillPackageService,
  openCreateAppointment,
} from '../config/AppointmentSlice';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import {
  AppointmentStatus,
  GetBillingAppt,
  GetCodeAndComplaints,
  ViewSingleAppointment,
} from '../config/AppointmentApi';
import { Link } from 'react-router-dom';
import { currencyFormate } from '../../../../../constants/helper';
import { checkAptColor } from './AppointmentPatientCard';
import { statusArr } from 'src/features/clinical/ClinicalMain';

// const checkAptColor = (status) => {
//   switch (status) {
//     case 'Scheduled':
//       return '#17a2b8';
//     case 'Confirmed':
//       return '#32CD32';
//     case 'No Show':
//       return '#483D8B';
//     case 'Arrived':
//       return '#008080';
//     case 'In Progress':
//       return '#008080';
//     case 'Completed':
//       return '#32CD32';
//     case 'Visited':
//       return '#BC8F8F';
//     case 'Cancelled':
//       return '#CD0202';
//     // "Walk In"
//     default:
//       return '#FFC0CB';
//   }
// };

const TableApptStatus = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const [show1, setShow1] = useState(null);

  const handleStatus = (type) => {
    setShow1(null);
    const body = {
      id: selectedItem?.id,
      appointment_status: type,
    };
    dispatch(AppointmentStatus(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleAptList({
              type: 'addUpdate',
              newAptObj: data?.data,
              prevStartTime: selectedItem?.start_time,
            })
          );
          dispatch(
            handleAptData({
              check: '1',
            })
          );
        }
      });
  };

  return (
    <>
      <Button
        variant="outlined"
        disabled={selectedItem?.appointment_status === 'Cancelled' || selectedItem?.appointment_status === 'Completed'}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '27px',
          fontSize: '11px',
          textTransform: 'capitalize',
          color: checkAptColor(selectedItem?.appointment_status),
          border: `1px solid ${checkAptColor(selectedItem?.appointment_status)}`,
          '&:hover': {
            border: `1px solid ${checkAptColor(selectedItem?.appointment_status)} !important`,
          },

          '& .MuiButton-endIcon>*:nth-of-type(1)': {
            fontSize: '11px',
          },
        }}
        onClick={(event) => {
          setShow1(event.currentTarget);
        }}
        endIcon={<KeyboardArrowDownIcon />}
      >
        {selectedItem?.appointment_status}
      </Button>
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

const PatientCard = ({ patientData }) => {
  const dispatch = useDispatch();
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { createAptStaffList, aptFilters } = useSelector((state) => state.AppointmentSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { patient_id, first_name, gender, family_name } = patientData?.patient_information;
  const patientName = `${first_name === null ? '' : first_name} ${family_name === null ? '' : family_name}`;
  const aptDateTime = `Apt No.${patientData?.appointment_id}, ${patientData?.appointment_date}, ${patientData?.start_time}`;

  const [show, setShow] = useState();

  const handleViewAppointment = () => {
    setShow(null);
    dispatch(ViewSingleAppointment(patientData?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        // cheif complaint and icd code list
        dispatch(GetCodeAndComplaints(patientData?.id));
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
              start_time: data?.start_time?.start_time?.slice(0, 5),
              status: false,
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
          appointment_id: patientData?.id,
          business_unit_id: logedinBusinessunitList[0]?.id,
          bill_type: patientData?.bill_type,
          practitioner_id: patientData?.staff_id,
          patient_id: patientData?.patient_id,
          gender: patientData?.patient_information?.gender,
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

  return (
    <>
      <PatientWrapper>
        <Box className="upperSide">
          <Box>
            <Avatar src={gender === 'Male' ? greenMale : volitWomen} className="cardImg" />
            <Tooltip title="File number">
              <Typography className="number">{`MRN(${patientData?.patient_mrn})`}</Typography>
            </Tooltip>

            <Tooltip title="Due Balance">
              <Typography className="dueBalance">{currencyFormate(patientData?.due_balance)?.split('.')[0]}</Typography>
            </Tooltip>
          </Box>
          <Box className="detail">
            <Tooltip title={patientData?.patient_name}>
              <Typography className="title">
                {`${patientName?.slice(0, 20)} ${patientData?.patient_name?.length > 20 ? '...' : ' '}`}
              </Typography>
            </Tooltip>
            <Typography className="subTitle">{aptDateTime}</Typography>
            <Box className="secureDiv">
              <MuiIcon
                statusImage={
                  patientData?.bill_type === 'Cash' ? (
                    <Tooltip title="Cash">
                      <MonetizationOnIcon className="greenIcons" />
                    </Tooltip>
                  ) : patientData?.bill_type === 'Credit' ? (
                    <Tooltip title="credit">
                      <CreditCardIcon className="greenIcons" />
                    </Tooltip>
                  ) : (
                    <Tooltip title="insurance">
                      <img src={insuranceIcon} className="greenIcons" alt="insuranceIcon" />
                    </Tooltip>
                  )
                }
              />
              {/* <img src={insuranceIcon} className="greenIcons" alt="greenmale" /> */}
              {patientData?.service_type && <Chip label={patientData?.service_type} className="cardChip" />}
            </Box>
          </Box>
          <MoreVertRoundedIcon className="moreIcon" onClick={(event) => setShow(event.currentTarget)} />
        </Box>
        <Box className="lowerSide">
          <Tooltip title="Doctor">
            <Typography className="docName">
              {`${patientData?.staff_information?.name?.slice(0, 35)} ${
                patientData?.staff_information?.name?.length > 35 ? '...' : ''
              }`}
            </Typography>
          </Tooltip>
          <TableApptStatus selectedItem={patientData} />
        </Box>
      </PatientWrapper>
      {/* popup */}
      {show && (
        <DropDown ddlist={patientCardList} control={show} setcontrol={setShow} mtop="1.5rem">
          {patientData?.appointment_status !== 'Cancelled' && (
            <MenuItem onClick={() => handleViewAppointment(patient_id)}>View Appointment</MenuItem>
          )}
          {roleHasPermissionList?.patient?.view && (
            <MenuItem
              LinkComponent={Link}
              onClick={() => {
                setShow(null);
                window.open(`/patient/update/${patient_id}`);
                // navigate();
              }}
            >
              patient file
            </MenuItem>
          )}
        </DropDown>
      )}
    </>
  );
};

export default PatientCard;

{
  /* <Button
  variant="outlined"
  disabled={patientData?.appointment_status === 'Cancelled' && !patientData?.transaction_status}
  sx={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '6rem',
    height: '27px',
    fontSize: '11px',
    textTransform: 'capitalize',
    color: checkAptColor(patientData?.appointment_status),
    border: `1px solid ${checkAptColor(patientData?.appointment_status)}`,
    '&:hover': {
      border: `1px solid ${checkAptColor(patientData?.appointment_status)} !important`,
    },

    '& .MuiButton-endIcon>*:nth-of-type(1)': {
      fontSize: '11px',
    },
  }}
  onClick={(event) => setShow1(event.currentTarget)}
  endIcon={<KeyboardArrowDownIcon />}
>
  {patientData?.appointment_status}
</Button>;
{
  show1 && (
    <DropDown control={show1} setcontrol={setShow1} mtop="1.7rem">
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Scheduled' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('Scheduled')}
      >
        Scheduled
      </MenuItem>
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Confirmed' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('Confirmed')}
      >
        Confirmed
      </MenuItem>
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Arrived' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('Arrived')}
      >
        Arrived
      </MenuItem>
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Visited' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('Visited')}
      >
        Visited
      </MenuItem>
      <MenuItem
        disabled={patientData?.appointment_status === 'Cancelled'}
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Cancelled' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('Cancelled')}
      >
        Cancelled
      </MenuItem>
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'No Show' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('No Show')}
      >
        No Show
      </MenuItem>
      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Walk In' ? '#bbd4ec' : '',
        }}
        onClick={() => handleStatus('Walk In')}
      >
        Walk in
      </MenuItem>

      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'Completed' ? '#32CD32' : '',
        }}
        onClick={() => handleStatus('Walk In')}
      >
        Completed
      </MenuItem>

      <MenuItem
        sx={{
          fontSize: '14px !important',
          width: '6rem',
          backgroundColor: patientData?.appointment_status === 'In Progress' ? '#32CD32' : '',
        }}
        onClick={() => handleStatus('In Progress')}
      >
        In Progress
      </MenuItem>
    </DropDown>
  );
} */
}

const patientCardList = [
  // {
  //   id: 2,
  //   title: "patient appointments",
  //   to: "/bulk-appointment",
  // },
  // {
  //   id: 3,
  //   title: "patient statement",
  //   to: "/bulk-appointment",
  // },
  // {
  //   id: 4,
  //   title: "view lab orders",
  //   to: "/bulk-appointment",
  // },
  // {
  //   id: 5,
  //   title: "invoice",
  //   to: "/billings",
  // },
  // {
  //   id: 6,
  //   title: "appointment user log",
  //   to: "/bulk-appointment",
  // },
  // {
  //   id: 7,
  //   title: "communication log",
  //   to: "/bulk-appointment",
  // },
];

{
  /* <MenuItem
          sx={{
            backgroundColor: status === "Late" ? "#bbd4ec" : "",
          }}
          onClick={() => setStatus("Late")}
        >
          Late
        </MenuItem> 
        <MenuItem
          sx={{
            backgroundColor: status === "Late Arri.." ? "#bbd4ec" : "",
          }}
          onClick={() => setStatus("Late Arri..")}
        >
          Late Arrived
        </MenuItem> 
       <MenuItem
          sx={{
            backgroundColor: status === "Waiting" ? "#bbd4ec" : "",
          }}
          onClick={() => setStatus("Waiting")}
        >
          Waiting
        </MenuItem>
       <MenuItem
          sx={{
            backgroundColor: status === "Engaged" ? "#bbd4ec" : "",
          }}
          onClick={() => setStatus("Engaged")}
        >
          Engaged
        </MenuItem>
      <MenuItem
          sx={{
            backgroundColor: status === "ReScheduled" ? "#bbd4ec" : "",
          }}
          onClick={() => setStatus("ReScheduled")}
        >
          ReScheduled
        </MenuItem>
        <MenuItem
          sx={{
            backgroundColor: status === "Checkout" ? "#bbd4ec" : "",
          }}
          onClick={() => setStatus("Checkout")}
        >
          Checkout
        </MenuItem> */
}
