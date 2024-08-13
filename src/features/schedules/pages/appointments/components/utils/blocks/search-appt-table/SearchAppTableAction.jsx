import React, { useState } from 'react';
import { Box, IconButton, MenuItem, Tooltip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { ViewSingleAppointmentPrint } from '../../../../config/AppointmentApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
// import AllInboxIcon from '@mui/icons-material/AllInbox';
// import { handleCleanData } from 'src/features/schedules/pages/appointment-classes/config/ApptClassSlice';
// import { handleClsObj } from 'src/features/schedules/class-appointments/config/ClassApptSlice';
import AddUpdateClassAppointment from 'src/features/schedules/class-appointments/add-update-class-appointment';
import PrintApt from '../print-appt';
import PaymentsIcon from '@mui/icons-material/Payments';
// import LowPriorityIcon from '@mui/icons-material/LowPriority';
import PrintComponent from 'src/components/ui/PrintComponent';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import { fTimeString } from 'src/utils/formatTime';
import moment from 'moment';
import { handleInvFilters } from 'src/features/billing-new/invoices/config/InvoiceSlice';

const SearchAppTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [invoiceData, setInvoiceData] = useState(null);

  const [openClassAppt, setOpenClassAppt] = useState(false);
  var invQtySum = 0;
  selectedItem?.services?.map((i) => (invQtySum += i?.pending_inv_qty));

  const isShowCreateInv = invQtySum > 0;

  var grandAmt = selectedItem?.inv_receipt_information?.net_amount || 0;
  var sumTotal =
    selectedItem?.inv_receipt_information?.receipt_amount ||
    0 + selectedItem?.inv_receipt_information?.credit_applied ||
    0;
  var paidStatus = isShowCreateInv
    ? ''
    : sumTotal === 0
      ? 'Unpaid'
      : sumTotal < grandAmt
        ? 'Partially Paid'
        : sumTotal >= grandAmt
          ? 'Paid'
          : '';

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

  const handleViewAppointment = () => {
    setMenu(null);
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: selectedItem,
      })
    );
  };

  // const handleViewClassAppt = () => {
  //   dispatch(handleCleanData());
  //   dispatch(handleClsObj());
  //   setOpenClassAppt(true);
  // };

  const handleCreateInv = () => {
    if (isShowCreateInv) {
      navigate(`/billing/invoice/cash-invoice`, {
        state: {
          appointment_id: selectedItem?.id,
          aptType: selectedItem?.class_relation_id ? 'Class' : 'Appointment',
          section_type: selectedItem?.invoice_section === 'Parent' ? '' : 'Calendar',
        },
      });
    }
  };

  const handleInvListing = () => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'appointment_number',
        value: selectedItem?.appointment_id,
      })
    );
    navigate(`/billing/invoices`, {
      state: {
        appointment_id: selectedItem?.appointment_id,
      },
    });
  };

  // const handleDeliveryNote = () => {
  //   navigate(`/add-delivery-note`, {
  //     state: {
  //       serviceOrderId: selectedItem?.services[0]?.service_order_id,
  //       apptId: selectedItem?.id,
  //       type: 'ApptList',
  //       section: selectedItem?.services[0]?.section,
  //     },
  //   });
  // };

  const handleMenu = (event) => {
    setMenu(event?.currentTarget);
  };

  // const confirmIconStyle = {
  //   fontWeigth: 'bold',
  //   '.MuiSvgIcon-root': {
  //     fill: `#49d364 !important`,
  //   },
  //   '&:hover': {
  //     backgroundColor: '#49d364',
  //     '.MuiSvgIcon-root': {
  //       fill: `#fff !important`,
  //     },
  //   },
  // };
  // console.log(paidStatus, paidStatusColor, 'color');

  const handleWhatsappLink = () => {
    var pName = `${selectedItem?.patient_information?.first_name || ''} ${
      selectedItem?.patient_information?.middle_name || ''
    } ${selectedItem?.patient_information?.family_name || ''}`;
    var pPhone = selectedItem?.patient_information?.phone || '';
    var ApptTime = fTimeString(selectedItem?.start_time) || '';
    var apptDate = moment(selectedItem?.appointment_date).format('DD-MM-YYYY');
    var arabicPart = `عميلنا العزيز ${pName} 
مرحباً بك في مركز الأفق المشرق للخدمات الطبية.
نذكركم بوجود موعد لجلسة في ${apptDate}
جلسة    ${selectedItem?.service_type || ''} ${selectedItem?.duration}m
الساعة ${ApptTime}
مع أطيب التحيات - مركز الأفق المشرق`;

    // window.open(`https://api.whatsapp.com/send?phone=+966565625980&text=${encodeURIComponent(arabicPart)}`);
    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(arabicPart)}`);
  };

  return (
    <>
      <Box display="flex" justifyContent="center" alignItems="center">
        {/* invoice icon */}

        {selectedItem?.services?.length > 0 && (
          <Tooltip title={isShowCreateInv > 0 ? 'Create Invoice' : paidStatus}>
            <IconButton
              onClick={() => {
                // isShowCreateInv--> need to check when credit note complete [need to manage form my side]
                handleCreateInv();
                if (isShowCreateInv) {
                }
              }}
              sx={paidStatusStyle}
            >
              <AttachMoneyIcon />
            </IconButton>
          </Tooltip>
        )}

        {/* <Tooltip title={isShowCreateInv ? 'Create Invoice' : paidStatus}>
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
        </Tooltip> */}

        {/* delivery note icon */}
        {/* <Tooltip title={isShowDNote?.id && deliveredQtySum < 1 ? 'Issue Delivery Note' : 'Delivery Note Issued'}>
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
        </Tooltip> */}

        {/* credit note icon */}
        {selectedItem?.credit_note_qty > 0 && (
          <Tooltip placement="left" title="Credit note issued">
            <IconButton disabled={selectedItem?.credit_note_qty > 0}>
              <PaymentsIcon />
            </IconButton>
          </Tooltip>
        )}

        {/* three dot icon */}
        <IconButton onClick={(event) => handleMenu(event)}>
          <MoreVertIcon />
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
        <MenuItem onClick={() => handleWhatsappLink()}>Send WhatsApp</MenuItem>

        {/* {selectedItem?.class_relation_id ? (
          <MenuItem onClick={() => handleViewClassAppt()}>View Appointment</MenuItem>
        ) : (
          selectedItem?.appointment_status !== 'Cancelled' && (
            <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
          )
        )} */}
        {/* {selectedItem?.services?.length > 0 && isShowDNote?.id && (
          <MenuItem onClick={() => handleDeliveryNote()}>Create Delivery Note</MenuItem>
        )} */}
        <MenuItem onClick={() => handleInvListing()}>View Invoice</MenuItem>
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

// {selectedItem?.appointment_information?.patient_confirmed && (
//   <HtmlTooltip
//     title={
//       <Typography variant="caption" color="inherit">
//         Patient Confirmed
//       </Typography>
//     }
//   >
//     <IconButton sx={confirmIconStyle}>
//       <CheckIcon />
//     </IconButton>
//   </HtmlTooltip>
// )}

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
