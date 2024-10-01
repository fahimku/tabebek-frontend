import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import {
  handleCIAdvance,
  handleCashInvoiceStatus,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ServiceOrderDraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderDraftPrint';
import ServiceOrderApprovedPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderApprovedPrint';
import { handleSOAmendObj, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import InsuranceServiceOrderStatus from './InsuranceServiceOrderStatus';

const InsuranceSOHeaderAction = () => {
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
    navigate(`/billing/receipts/service-order-payment`, {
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
        aptType: singleServiceOrderObj?.type,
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
  const isHoldClose = isStatus !== 'Draft' && isStatus !== 'Amend';
  // isStatus !== 'Completed' &&  Removed this need by bella client

  const isCancelSO =
    (isStatus === 'To Bill' ||
      isStatus === 'To Deliver' ||
      isStatus === 'To Deliver and Bill' ||
      isStatus === 'Completed') &&
    billing_service_order?.delete;
  const isAmendSO = isStatus === 'Cancelled' && !amendTo?.id;

  return (
    <Box display="flex" alignItems="center">
      {/* {isDraftPrint && (
        <InvoiceToolbar handleOpen={() => handleDraftPreview()}>
          <ServiceOrderDraftPrint printObj={printableObj} footerTotalObj={footerTotalObj} />
        </InvoiceToolbar>
      )}
      {isApprovePrint && (
        <InvoiceToolbar handleOpen={() => handleDraftPreview()}>
          <ServiceOrderApprovedPrint printObj={printObjectServiceOrderView} footerTotalObj={footerTotalObj} />
        </InvoiceToolbar>
      )} */}

      {isHoldClose && <InsuranceServiceOrderStatus />}

      {(isPaymentCreate || isInvCreate || isCancelSO || isAmendSO) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && isStatus !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>Create Payment</MenuItem>}
          {isInvCreate && <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem>}

          {isAmendSO && <MenuItem onClick={() => handleSOAmend()}>Amend</MenuItem>}
        </DropDown>
      )}
    </Box>
  );
};
export default InsuranceSOHeaderAction;
