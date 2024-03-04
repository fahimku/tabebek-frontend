import React, { useState } from 'react';
import { Box, IconButton, MenuItem, Tooltip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import {
  // AppointmentServiceOrder,
  GetCodeAndComplaints,
  ViewSingleAppointment,
  // ViewSingleAppointmentPrint,
} from '../../../../config/AppointmentApi';
import {
  handleAppointmentData,
  handleAptTimeList,
  handleBillPackageService,
  openCreateAppointment,
} from '../../../../config/AppointmentSlice';
import { GetSingleBillingAppointment } from 'src/features/billing/config/BillingApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import { handleCleanData } from 'src/features/schedules/pages/appointment-classes/config/ApptClassSlice';
import { handleClsObj } from 'src/features/schedules/class-appointments/config/ClassApptSlice';
import AddUpdateClassAppointment from 'src/features/schedules/class-appointments/add-update-class-appointment';
// import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
// import PrintApt from '../print-appt';
import PaymentsIcon from '@mui/icons-material/Payments';
import LowPriorityIcon from '@mui/icons-material/LowPriority';
import { toast } from 'react-toastify';

const SearchAppTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { createAptStaffList } = useSelector((state) => state.AppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [menu, setMenu] = useState(null);

  const [openClassAppt, setOpenClassAppt] = useState(false);

  const handleViewAppointment = () => {
    setMenu(null);
    dispatch(ViewSingleAppointment(selectedItem?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        // cheif complaint and icd code list
        dispatch(GetCodeAndComplaints(selectedItem?.id));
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
          appointment_id: selectedItem?.id,
          business_unit_id: userData?.default_login_business_unit_id,
          bill_type: data?.patient_type,
          practitioner_id: data?.staff_id?.id,
          patient_id: data?.patient_id?.id,
          gender: data?.patient_id?.gender,
        };
        dispatch(GetSingleBillingAppointment(billBody))
          .unwrap()
          .then(({ data }) => {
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

  const handleViewClassAppt = () => {
    dispatch(handleCleanData());
    dispatch(handleClsObj());
    setOpenClassAppt(true);
  };

  const handleCreateInv = () => {
    if (selectedItem?.create_invoice_status) {
      navigate(`/invoice/cash-invoice`, {
        state: {
          // appointment_id: selectedItem?.invoice_appt_id,
          appointment_id: selectedItem?.id,
          business_unit_id: userData?.default_login_business_unit_id,
          bill_type: 'Cash',
          practitioner_id: selectedItem?.staff_id,
          patient_id: selectedItem?.patient_id,
          gender: 'Male',
          aptType: selectedItem?.class_relation_id ? 'Class' : 'Appointment',
          section_type: selectedItem?.invoice_section === 'Parent' ? '' : 'Calendar',
        },
      });
    } else {
      navigate(`/invoice/view-invoice/${selectedItem?.invoice_id}`, {
        state: {
          isView: true,
        },
      });
    }
  };

  const handleInvListing = () => {
    navigate(`/billings/2`, {
      state: {
        // appointment_id: selectedItem?.invoice_appt_id,
        appointment_id: selectedItem?.id,
        invoice_number: selectedItem?.services[0]?.invoice_qty[0]?.invoice_number,
      },
    });
  };

  const handleDeliveryNote = () => {
    navigate(`/add-delivery-note`, {
      state: {
        serviceOrderId: selectedItem?.services[0]?.service_order_id,
        apptId: selectedItem?.id,
        type: 'ApptList',
      },
    });
  };

  const handleMenu = (event) => {
    setMenu(event?.currentTarget);
  };

  var invQtySum = 0;
  var deliveredQtySum = 0;
  var paidStatus = '';
  selectedItem?.services?.map((i) => {
    var cNote = Number(i?.delivery_note_quantity?.completed_note) || 0;
    deliveredQtySum += cNote;
    if (i?.invoice_qty?.length <= 0) paidStatus = '';
    else {
      i?.invoice_qty?.map((j) => {
        invQtySum += j?.quantity;
        paidStatus =
          j?.paid_status === 'Partially Paid'
            ? 'Partially Paid'
            : j?.paid_status === 'Unpaid'
            ? 'UnPaid'
            : j?.paid_status === 'Paid'
            ? 'Paid'
            : paidStatus;
      });
    }
    if (i?.invoice_qty?.length > 0) {
      invQtySum = invQtySum - Number(i?.delivery_note_quantity?.credit_note);
    }
  });

  const isShowInvList = invQtySum > 0;
  const isShowCreateInv = invQtySum < deliveredQtySum;
  const isShowThreeDot = selectedItem?.appointment_status !== 'Cancelled' || selectedItem?.class_relation_id;
  const isShowDNote = selectedItem?.services?.find((i) => i?.delivery_note_quantity?.pending_note > 0);
  const paidStatusColor =
    paidStatus === 'Paid'
      ? '#49d364'
      : paidStatus === 'Unpaid'
      ? '#FF706F'
      : paidStatus === 'Partially Paid'
      ? '#f8a103'
      : '';
  const paidStatusStyle = {
    '.MuiSvgIcon-root': {
      fill: `${paidStatusColor} !important`,
    },
    '&:hover': {
      backgroundColor: !paidStatusColor && !isShowCreateInv && 'transparent',
      '.MuiSvgIcon-root': {
        fill: `${paidStatusColor || 'currentColor'} !important`,
      },
    },
  };

  // console.log({ selectedItem, isShowInvList, isShowCreateInv, invQtySum, deliveredQtySum });
  return (
    <>
      <Box display="flex" justifyContent="center" alignItems="center">
        {/* invoice icon */}
        <Tooltip title={isShowCreateInv ? 'Create Invoice' : paidStatus}>
          <IconButton
            disabled={selectedItem?.services?.length <= 0 || (!isShowCreateInv && !isShowInvList)}
            onClick={() => {
              if (isShowCreateInv) {
                handleCreateInv();
              } else if (isShowInvList) {
                handleInvListing();
              }
            }}
            sx={paidStatusStyle}
          >
            <AttachMoneyIcon />
          </IconButton>
        </Tooltip>

        {/* delivery note icon */}
        <Tooltip title={isShowDNote?.id && deliveredQtySum < 1 ? 'Issue Delivery Note' : 'Delivery Note Issued'}>
          <IconButton
            disabled={!selectedItem?.services?.length > 0 && !isShowDNote?.id}
            onClick={() => {
              isShowDNote?.id && deliveredQtySum < 1 && handleDeliveryNote();
            }}
          >
            {(isShowDNote?.id || selectedItem?.services?.length === 0) && deliveredQtySum < 1 ? (
              <LowPriorityIcon />
            ) : (
              selectedItem?.services?.length > 0 && <AllInboxIcon />
            )}
          </IconButton>
        </Tooltip>

        {/* credit note icon */}
        <Tooltip placement="left" title="Credit note issued">
          <IconButton disabled={selectedItem?.credit_note_qty > 0}>
            {selectedItem?.credit_note_qty > 0 && <PaymentsIcon />}
          </IconButton>
        </Tooltip>

        {/* three dot icon */}
        <IconButton disabled={!isShowThreeDot} onClick={(event) => handleMenu(event)}>
          {isShowThreeDot && <MoreVertIcon />}
        </IconButton>
      </Box>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
        {selectedItem?.class_relation_id ? (
          <MenuItem onClick={() => handleViewClassAppt()}>View Appointment</MenuItem>
        ) : (
          selectedItem?.appointment_status !== 'Cancelled' && (
            <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
          )
        )}
      </DropDown>

      {openClassAppt && (
        <AddUpdateClassAppointment
          open={openClassAppt}
          close={() => setOpenClassAppt(false)}
          id={selectedItem?.class_appt_id}
        />
      )}
    </>
  );
};

export default SearchAppTableAction;

{
  /* {selectedItem?.paid_status === 'Paid' && (
                <AttachMoneyIcon color={paidStatusColor} onClick={() => createInvLink()} />
              )}
              {selectedItem?.paid_status === 'Unpaid' && (
                <AttachMoneyIcon color={paidStatusColor} onClick={() => createInvLink()} />
              )}
              {selectedItem?.paid_status === 'Partially Paid' && (
                <AttachMoneyIcon color={paidStatusColor} onClick={() => createInvLink()} />
              )} */
}

{
  /* <InvoiceToolbar
          handleOpen={() => {
            dispatch(ViewSingleAppointmentPrint(selectedItem.id))
              .unwrap()
              .then(({ data }) => {
                if (data.success) {
                  setInvoiceData(data?.data);
                  // dispatch(
                  //   AppointmentServiceOrder({
                  //     appointment_id: data?.data?.id,
                  //     business_unit_id: data?.data?.business_unit_id,
                  //     bill_type: data?.data?.patient_type,
                  //     practitioner_id: data?.data?.staff_id?.id,
                  //     patient_id: data?.data?.patient_id?.id,
                  //     gender: data?.data?.patient_id?.gender,
                  //   })
                  // )
                  //   .unwrap()
                  //   .then(({ data: servicesData }) => {
                  //     setInvoiceData({ ...data?.data, ...servicesData?.data });
                  //   });
                }
              });
          }}
        >
          <PrintApt invoice={invoiceData} />
        </InvoiceToolbar> */
}

{
  /* <Box
sx={{
  display: 'flex',
  marginTop: '7px',
  padding: '6px',
  width: '1.5rem',
  '.MuiSvgIcon-root': {
    fontSize: '1.2rem',
  },
}}
>
</Box> */
}

// <Box
// sx={{
//   width: '1.5rem',
// }}
// >
// </Box>
