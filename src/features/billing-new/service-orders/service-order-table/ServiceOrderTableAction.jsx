import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import ServiceOrderCancelModal from './ServiceOrderCancelModal';
import { handleCIAdvance, handleCashInvoiceStatus } from '../../invoices/cash-invoice/config/CashInvoiceSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ServiceOrderDraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/ServiceOrderDraftPrint';
import { GetApprovedServiceOrderView, SOApprovedPrint } from '../config/ServiceOrderApi';
import ServiceOrderApprovedPrint from 'src/features/billing/blocks/invoicesPrintFormates/ServiceOrderApprovedPrint';

const ServiceOrderTableAction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { singleServiceOrderObj, footerTotalObj, servicePkgList } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order, draft_invoice } = roleHasPermissionList;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printableObj, setPrintableObj] = React.useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleConsents = () => {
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
  };
  const handleSOPayment = () => {
    navigate(`/receipts/service-order-payment`, {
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
        business_unit_id: userData?.default_login_business_unit_id,
        bill_type: singleServiceOrderObj?.bill_type,
        practitioner_id: singleServiceOrderObj?.staff_id,
        patient_id: singleServiceOrderObj?.patient_id,
        gender: singleServiceOrderObj?.patient_information?.gender,
        aptType: singleServiceOrderObj?.type,
      },
    });
  };

  // console.log(singleServiceOrderObj);

  const handleDraftPreview = React.useCallback(
    (selectedId) => {
      if (state?.status === 'Draft') {
        setPrintableObj(singleServiceOrderObj);
        // dispatch(GetApprovedServiceOrderView(selectedId))
        //   .unwrap()
        //   .then(({ data }) => {
        //     if (data?.success) {
        //       setPrintableObj(data?.data);
        //     }
        //   });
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

  const isStatus = state?.status || singleServiceOrderObj?.status;
  const isPaymentCreate =
    isStatus !== 'Draft' &&
    singleServiceOrderObj?.paid_status !== 'To Deliver' &&
    singleServiceOrderObj?.paid_status !== 'Paid';

  const isInvCreate =
    (isStatus === 'To Deliver and Bill' || isStatus === 'To Bill') && isStatus !== 'Draft' && draft_invoice?.add;

  const isDelete = isStatus === 'Draft' && billing_service_order?.delete;

  return (
    <Box display="flex">
      <InvoiceToolbar handleOpen={() => handleDraftPreview(singleServiceOrderObj?.id)}>
        {state?.status === 'Draft' ? (
          <ServiceOrderDraftPrint
            printObj={printableObj}
            footerTotalObj={footerTotalObj}
            servicePkgList={servicePkgList}
          />
        ) : (
          <ServiceOrderApprovedPrint printObj={printableObj} />
        )}
      </InvoiceToolbar>
      {(isPaymentCreate || isInvCreate) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}
      {anchorEl && isStatus !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {/* previous {(isStatus !== 'To Deliver' || singleServiceOrderObj?.paid_status !== 'Paid') && ( */}
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>Create Payment</MenuItem>}
          {isInvCreate && <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem>}
          {/* <MenuItem onClick={() => handleConsents()}>Attached Consents</MenuItem> */}
          {isDelete && (
            <ServiceOrderDeleteReasonModal
              selectedId={singleServiceOrderObj?.id}
              aptid={singleServiceOrderObj?.appointment_id}
            />
          )}
          {/* {(isStatus === 'To Deliver and Bill' || isStatus === 'To Bill' || !singleServiceOrderObj?.payment_status) &&
            billing_service_order?.delete && (
              <ServiceOrderCancelModal
                selectedId={singleServiceOrderObj?.id}
                billType={singleServiceOrderObj?.bill_type}
              />
            )} */}
        </DropDown>
      )}
    </Box>
  );
};
export default ServiceOrderTableAction;
