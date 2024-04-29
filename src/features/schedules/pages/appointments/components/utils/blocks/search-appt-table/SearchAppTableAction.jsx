import React, { useState } from 'react';
import { Box, IconButton, MenuItem, Tooltip, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import {
  GetAptPractitioners,
  GetBillingAppt,
  // AppointmentServiceOrder,
  GetCodeAndComplaints,
  ViewSingleAppointment,
  ViewSingleAppointmentPrint,
} from '../../../../config/AppointmentApi';
import {
  handleAppointmentData,
  handleApptBulkServices,
  handleAptTimeList,
  handleBillPackageService,
  handleSubSpecList,
  openCreateAppointment,
} from '../../../../config/AppointmentSlice';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import { handleCleanData } from 'src/features/schedules/pages/appointment-classes/config/ApptClassSlice';
import { handleClsObj } from 'src/features/schedules/class-appointments/config/ClassApptSlice';
import AddUpdateClassAppointment from 'src/features/schedules/class-appointments/add-update-class-appointment';
import PrintApt from '../print-appt';
import PaymentsIcon from '@mui/icons-material/Payments';
import LowPriorityIcon from '@mui/icons-material/LowPriority';
import moment from 'moment';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import CheckIcon from '@mui/icons-material/Check';
import PrintComponent from 'src/components/ui/PrintComponent';
import { handleCalSlot, setApptModal } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

const SearchAppTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userData } = useSelector((state) => state.AuthSlice);

  const [menu, setMenu] = useState(null);
  const [invoiceData, setInvoiceData] = useState(null);

  const [openClassAppt, setOpenClassAppt] = useState(false);

  const handleViewAppointment = () => {
    setMenu(null);
    dispatch(setApptModal(true));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: selectedItem,
      })
    );
    // dispatch(ViewSingleAppointment(selectedItem?.id))
    //   .unwrap()
    //   .then(({ data }) => {
    //     var newData = data?.data;
    //     // cheif complaint and icd code list
    //     dispatch(GetCodeAndComplaints(selectedItem?.id));
    //     dispatch(handleSubSpecList([newData?.sub_specialty_id]));

    //     dispatch(
    //       handleAppointmentData({
    //         check: 'spec',
    //         value: newData?.speciality_information?.id,
    //       })
    //     );
    //     dispatch(
    //       handleAppointmentData({
    //         check: 'subspec',
    //         value: newData?.sub_specialty_id?.id,
    //       })
    //     );

    //     dispatch(
    //       GetAptPractitioners({
    //         sub_speciality_id: newData?.sub_specialty_id?.id || '',
    //         appointment_date: moment(newData?.appointment_date).format('DD-MM-YYYY'),
    //       })
    //     )
    //       .unwrap()
    //       .then(({ data }) => {
    //         const index = data?.data?.findIndex((i) => i.id === newData?.staff_id?.id);
    //         const docObj = data?.data[index];
    //         // console.log(newData?.start_time);

    //         dispatch(
    //           handleAppointmentData({
    //             check: 'doctor',
    //             value: docObj,
    //           })
    //         );
    //         dispatch(
    //           handleAptTimeList({
    //             doctor: docObj,
    //           })
    //         );
    //         dispatch(
    //           handleAppointmentData({
    //             check: 'startTime',
    //             value: {
    //               start_time: newData?.start_time?.start_time?.slice(0, 5),
    //               status: newData?.start_time?.status || false,
    //             },
    //           })
    //         );
    //         dispatch(
    //           handleAppointmentData({
    //             check: 'duration',
    //             value: newData?.start_time?.duration,
    //           })
    //         );
    //       });

    //     const billBody = {
    //       appointment_id: selectedItem?.id,
    //       business_unit_id: userData?.default_login_business_unit_id,
    //       bill_type: newData?.patient_type,
    //       practitioner_id: newData?.staff_id?.id,
    //       patient_id: newData?.patient_id?.id,
    //       gender: newData?.patient_id?.gender,
    //     };
    //     dispatch(GetBillingAppt(billBody))
    //       .unwrap()
    //       .then(({ data }) => {
    //         dispatch(
    //           handleApptBulkServices({
    //             check: 'list',
    //             newList: data?.data?.bulk_service,
    //           })
    //         );
    //         dispatch(
    //           handleBillPackageService({
    //             check: 'list',
    //             newList: data?.data?.draft_services?.map(({ service_order_id, ...keepAttrs }) => keepAttrs),
    //           })
    //         );
    //       });

    //     dispatch(openCreateAppointment(true));
    //   });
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
        section: selectedItem?.services[0]?.section,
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
    if (i?.invoice_qty?.length > 0) {
      i?.invoice_qty?.map((j) => {
        invQtySum += j?.quantity;
        paidStatus =
          j?.paid_status === 'Partially Paid'
            ? 'Partially Paid'
            : j?.paid_status === 'Unpaid'
              ? 'Unpaid'
              : j?.paid_status === 'Paid'
                ? 'Paid'
                : paidStatus;
      });
      invQtySum = invQtySum - Number(i?.delivery_note_quantity?.credit_note);
    }
    if (invQtySum <= 0) paidStatus = '';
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
  const confirmIconStyle = {
    fontWeigth: 'bold',
    '.MuiSvgIcon-root': {
      fill: `#49d364 !important`,
    },
    '&:hover': {
      backgroundColor: '#49d364',
      '.MuiSvgIcon-root': {
        fill: `#fff !important`,
      },
    },
  };
  // console.log(paidStatus, paidStatusColor, 'color');

  // console.log({ selectedItem, isShowInvList, isShowCreateInv, invQtySum, deliveredQtySum });
  return (
    <>
      <Box display="flex" justifyContent="center" alignItems="center">
        {/* invoice icon */}

        {selectedItem?.appointment_information?.patient_confirmed && (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                Patient Confirmed
              </Typography>
            }
          >
            <IconButton sx={confirmIconStyle}>
              <CheckIcon />
            </IconButton>
          </HtmlTooltip>
        )}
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
        {selectedItem?.credit_note_qty > 0 && (
          <Tooltip placement="left" title="Credit note issued">
            <IconButton disabled={selectedItem?.credit_note_qty > 0}>
              <PaymentsIcon />
            </IconButton>
          </Tooltip>
        )}

        {/* three dot icon */}
        <IconButton disabled={!isShowThreeDot} onClick={(event) => handleMenu(event)}>
          {isShowThreeDot && <MoreVertIcon />}
        </IconButton>
      </Box>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
        <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
        <MenuItem
          onClick={() => {
            setMenu(null);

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
          Print Appointment
          {invoiceData && (
            <PrintComponent
              text={'Print Appointment'}
              onPrintOpen={() => setInvoiceData(null)}
              child={<PrintApt invoice={invoiceData} />}
            />
          )}
        </MenuItem>

        {/* {selectedItem?.class_relation_id ? (
          <MenuItem onClick={() => handleViewClassAppt()}>View Appointment</MenuItem>
        ) : (
          selectedItem?.appointment_status !== 'Cancelled' && (
            <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
          )
        )} */}
        {selectedItem?.services?.length > 0 && isShowDNote?.id && (
          <MenuItem onClick={() => handleDeliveryNote()}>Create Delivery Note</MenuItem>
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
