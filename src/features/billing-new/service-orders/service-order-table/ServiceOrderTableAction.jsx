import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import ServiceOrderCancelModal from './ServiceOrderCancelModal';
import { handleCIAdvance, handleCashInvoiceStatus } from '../../invoices/cash-invoice/config/CashInvoiceSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ServiceOrderDraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/ServiceOrderDraftPrint';
import ServiceOrderApprovedPrint from 'src/features/billing/blocks/invoicesPrintFormates/ServiceOrderApprovedPrint';
import ServiceOrderStatus from '../add-update-service-orders/service-order-details/ServiceOrderStatus';
import { handleSOAmendObj, handleServiceOrderStatus } from '../config/ServiceOrderSlice';

const ServiceOrderTableAction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleServiceOrderObj, footerTotalObj, selectedItemsList, printObjectServiceOrderView } = useSelector(
    (state) => state.ServiceOrderSlice
  );
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const {
    billing_service_order,
    service_order_invoice,
    draft_service_order_print,
    approve_service_order_print,
    service_order_payment,
  } = roleHasPermissionList;
  const amendTo = singleServiceOrderObj?.ahmed_to_information;
  // const amendFrom = singleServiceOrderObj?.ahmed_from_information;

  const isStatus = singleServiceOrderObj?.status;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printableObj, setPrintableObj] = React.useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSOPayment = () => {
    navigate(`/receipts/service-order-payment`, {
      state: {
        id: singleServiceOrderObj?.id,
      },
    });
  };

  const handleSOAmend = () => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOAmendObj({
        check: 'amendObj',
      })
    );
    navigate(`/add-service-order`);
    setAnchorEl(null);
  };

  const createInvLink = () => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    navigate(`/invoice/${singleServiceOrderObj?.bill_type?.toLowerCase()}-invoice`, {
      state: {
        soId: singleServiceOrderObj?.id,
        appointment_id: singleServiceOrderObj?.appointment_information?.id,
        business_unit_id: userData?.default_login_business_unit_id,
        bill_type: singleServiceOrderObj?.bill_type,
        practitioner_id: singleServiceOrderObj?.staff_id,
        patient_id: singleServiceOrderObj?.patient_id,
        gender: singleServiceOrderObj?.patient_information?.gender,
        aptType: singleServiceOrderObj?.type,
      },
    });
  };

  const goToDeliveryNote = () => {
    navigate(`/add-delivery-note`, {
      state: {
        soID: singleServiceOrderObj?.id,
      },
    });
  };

  const handleDraftPreview = () => {
    if (isStatus === 'Draft') {
      const obj = {
        ...singleServiceOrderObj,
        bill_services: selectedItemsList,
      };
      setPrintableObj(obj);
    } else {
      // dispatch(GetApprovedServiceOrderView(selectedId))
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data?.success) {
      //       setPrintableObj(data?.data);
      //     }
      //   });
    }
  };

  //  state?.status ||
  const isPaymentCreate =
    service_order_payment?.add &&
    isStatus !== 'Draft' &&
    isStatus !== 'Closed' &&
    singleServiceOrderObj?.paid_status !== 'To Deliver' &&
    singleServiceOrderObj?.paid_status !== 'Paid' &&
    isStatus !== 'Cancelled' &&
    isStatus !== 'Amend';

  const isInvCreate =
    (isStatus === 'To Deliver and Bill' || isStatus === 'To Bill') &&
    isStatus !== 'Draft' &&
    isStatus !== 'On Hold' &&
    isStatus !== 'Closed' &&
    isStatus !== 'Amend' &&
    service_order_invoice?.add;

  const isDraftPrint = isStatus === 'Draft' && draft_service_order_print?.view;
  const isApprovePrint = printObjectServiceOrderView && isStatus !== 'Amend' && approve_service_order_print?.view;
  const isHoldClose = isStatus !== 'Completed' && isStatus !== 'Draft' && isStatus !== 'Amend';

  const isCancelSO =
    (isStatus === 'To Bill' ||
      isStatus === 'To Deliver' ||
      isStatus === 'To Deliver and Bill' ||
      isStatus === 'Complated') &&
    billing_service_order?.delete;
  const isAmendSO = isStatus === 'Cancelled' && !amendTo?.id;

  return (
    <Box display="flex">
      {isDraftPrint && (
        <InvoiceToolbar handleOpen={() => handleDraftPreview()}>
          <ServiceOrderDraftPrint printObj={printableObj} footerTotalObj={footerTotalObj} />
        </InvoiceToolbar>
      )}
      {isApprovePrint && (
        <InvoiceToolbar handleOpen={() => handleDraftPreview()}>
          <ServiceOrderApprovedPrint printObj={printObjectServiceOrderView} footerTotalObj={footerTotalObj} />
        </InvoiceToolbar>
      )}

      {isHoldClose && <ServiceOrderStatus />}

      {(isPaymentCreate || isInvCreate || isCancelSO || isAmendSO) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && isStatus !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>Create Payment</MenuItem>}
          {isInvCreate && <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem>}
          {/* <MenuItem onClick={() => goToDeliveryNote()}>Create Delivery Note</MenuItem> */}
          {/* <MenuItem onClick={() => handleConsents()}>Attached Consents</MenuItem> */}
          {isCancelSO && (
            <ServiceOrderCancelModal
              selectedId={singleServiceOrderObj?.id}
              billType={singleServiceOrderObj?.bill_type}
            />
          )}
          {isAmendSO && <MenuItem onClick={() => handleSOAmend()}>Amend</MenuItem>}
        </DropDown>
      )}
    </Box>
  );
};
export default ServiceOrderTableAction;
// const handleConsents = () => {
// dispatch(SingleAptConsentForms(singleServiceOrderObj?.appointment_id))
//   .unwrap()
//   .then(({ data }) => {
//     if (data?.success) {
//       navigate('/appointment', {
//         state: {
//           isApptFromPatientEdit: true,
//           apptId: singleServiceOrderObj?.appointment_id,
//         },
//       });
//     }
//   });
// };
