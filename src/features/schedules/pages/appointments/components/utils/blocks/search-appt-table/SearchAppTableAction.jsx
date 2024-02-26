import React, { useEffect, useState } from 'react';
import { Box, IconButton, MenuItem, Tooltip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import {
  AppointmentServiceOrder,
  GetCodeAndComplaints,
  ViewSingleAppointment,
  ViewSingleAppointmentPrint,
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
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import PrintApt from '../print-appt';
// import PaymentsIcon from '@mui/icons-material/Payments';
import LowPriorityIcon from '@mui/icons-material/LowPriority';

const SearchAppTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { createAptStaffList } = useSelector((state) => state.AppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [menu, setMenu] = useState(null);
  const [invoiceData, setInvoiceData] = useState(null);

  const [openClassAppt, setOpenClassAppt] = useState(false);
  // console.log(selectedItem);

  // useEffect(() => {
  //   selectedItem?.services?.forEach((item) => {
  //     if (
  //       parseInt(item?.delivery_note_quantity?.total_note) === parseInt(item?.delivery_note_quantity?.completed_note)
  //     ) {
  //       setIsInvView(false);
  //     }
  //   });
  // }, [selectedItem]);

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

  const handleClassCard = () => {
    dispatch(handleCleanData());
    dispatch(handleClsObj());
    setOpenClassAppt(true);
  };

  const createInvLink = () => {
    // dispatch(handleCIAdvance());
    // dispatch(handleCashInvoiceStatus(false));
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

  const paidStatusColor =
    selectedItem?.paid_status === 'Paid'
      ? 'success'
      : selectedItem?.paid_status === 'Unpaid'
      ? 'error'
      : selectedItem?.paid_status === 'Partially Paid'
      ? 'warn'
      : '';

  const isShowDNote = selectedItem?.services?.find((i) => i?.delivery_note_quantity?.pending_note > 0);
  // const isShowDNote = selectedItem?.services?.find((i) => i?.delivery_note_quantity?.completed_note === 0);
  const isShowCreateInv =
    Number(selectedItem?.services[0]?.invoice_qty) <
    Number(selectedItem?.services[0]?.delivery_note_quantity?.completed_note);

  return (
    <>
      <Box display="flex" justifyContent="center" alignItems="center">
        {/* <InvoiceToolbar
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
        </InvoiceToolbar> */}
        <Box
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
          {isShowCreateInv && (
            <Tooltip title={selectedItem?.paid_status || ''}>
              <AttachMoneyIcon color={paidStatusColor} onClick={() => createInvLink()} />
            </Tooltip>
          )}
        </Box>
        <Box
          sx={{
            width: '1.5rem',
          }}
        >
          {selectedItem?.delivery_icon_status ? (
            <Tooltip title={selectedItem?.delivery_icon_status ? 'Delivery Note Issued' : ''}>
              <IconButton>
                <AllInboxIcon />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title="Issue Delivery Note">
              <IconButton onClick={() => handleDeliveryNote()}>
                <LowPriorityIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box>
        {/* <Box
          sx={{
            width: '1.5rem',
          }}
        >
          {isShowDNote?.id ? (
            <Tooltip title="Issue Delivery Note">
              <IconButton onClick={() => handleDeliveryNote()}>
                <LowPriorityIcon />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title="Delivery Note Issued">
              <IconButton>
                <AllInboxIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box> */}
        {/* <Box
          sx={{
            width: '1.5rem',
          }}
        >
          {selectedItem?.credit_note_qty > 0 && (
            <Tooltip placement="left" title="Credit note issued">
              <IconButton>
                <PaymentsIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box> */}
        <Box
          sx={{
            width: '1.5rem',
          }}
        >
          {(selectedItem?.appointment_status !== 'Cancelled' || selectedItem?.invoice_create_status) && (
            <IconButton onClick={(event) => handleMenu(event)}>
              <MoreVertIcon />
            </IconButton>
          )}
        </Box>
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
          {selectedItem?.class_relation_id ? (
            <MenuItem onClick={() => handleClassCard()}>View Appointment</MenuItem>
          ) : (
            selectedItem?.appointment_status !== 'Cancelled' && (
              <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
            )
          )}
          {/* {isShowDNote?.id && <MenuItem onClick={() => handleDeliveryNote()}>Create Delivery Note</MenuItem>} */}
          {/* {isInvView && */}
          {/* {selectedItem?.invoice_create_status && <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem>} */}
        </DropDown>
      </Box>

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

// {!selectedItem?.class_relation_id && selectedItem?.appointment_status !== 'Cancelled' && (
//   <MenuItem onClick={() => handleViewAppointment()}>View Appointment</MenuItem>
// )}
// onClick={() =>createInvLink()
//   {
//  navigate(`/invoice/cash-invoice/${selectedItem?.id}`, {
//    state: {
//      invBody: {
//        appointment_id: selectedItem?.appointment_id,
//        business_unit_id: userData?.default_login_business_unit_id,
//        bill_type: 'Cash',
//        practitioner_id: selectedItem?.staff_id,
//        patient_id: selectedItem?.patient_id,
//        gender: 'Both',
//        type: 'Appointment',
//      },
//    },
//  }
//  );

//  // window.open(`/invoice/create-${row?.patient_type?.toLowerCase()}-invoice#${row?.id}`, '_blank');
// }}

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
