import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import { handleCIAdvance, handleCashInvoiceStatus } from '../../invoices/cash-invoice/config/CashInvoiceSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ServiceOrderDraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderDraftPrint';
import { SOApprovedPrint } from '../config/ServiceOrderApi';
import ServiceOrderApprovedPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderApprovedPrint';

const DeliveryNoteTableAction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { singleServiceOrderObj, footerTotalObj } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const {
    billing_service_order,
    service_order_invoice,
    draft_service_order_print,
    approve_service_order_print,
    service_order_payment,
  } = roleHasPermissionList;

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

  const createInvLink = () => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    navigate(`/invoice/${singleServiceOrderObj?.bill_type?.toLowerCase()}-invoice`, {
      state: {
        appointment_id: singleServiceOrderObj?.appt_class_information?.id,
        business_unit_id: logedinBusinessunitList[0]?.id,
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

  const handleDraftPreview = React.useCallback(
    (selectedId) => {
      if (isStatus === 'Draft') {
        setPrintableObj(singleServiceOrderObj);
      } else {
        dispatch(SOApprovedPrint(selectedId))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setPrintableObj(data?.data);
            }
          });
      }
    },
    [singleServiceOrderObj]
  );

  //  state?.status ||
  const isPaymentCreate =
    service_order_payment?.add &&
    isStatus !== 'Draft' &&
    isStatus !== 'Closed' &&
    singleServiceOrderObj?.paid_status !== 'To Deliver' &&
    singleServiceOrderObj?.paid_status !== 'Paid';

  const isInvCreate =
    (isStatus === 'To Deliver and Bill' || isStatus === 'To Bill') &&
    isStatus !== 'Draft' &&
    isStatus !== 'On Hold' &&
    isStatus !== 'Closed' &&
    service_order_invoice?.add;

  const isDelete = isStatus === 'Draft' && billing_service_order?.delete;
  const isDraftPrint = isStatus === 'Draft' && draft_service_order_print?.view;
  const isApprovePrint = approve_service_order_print?.view;

  return (
    <Box display="flex">
      <InvoiceToolbar handleOpen={() => handleDraftPreview(singleServiceOrderObj?.id)}>
        {isDraftPrint ? (
          <ServiceOrderDraftPrint printObj={printableObj} footerTotalObj={footerTotalObj} />
        ) : (
          isApprovePrint && <ServiceOrderApprovedPrint printObj={printableObj} />
        )}
      </InvoiceToolbar>

      {(isPaymentCreate || isInvCreate) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && isStatus !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>Create Invoice</MenuItem>}
        </DropDown>
      )}
    </Box>
  );
};
export default DeliveryNoteTableAction;
