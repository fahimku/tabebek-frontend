import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import ServiceOrderCancelModal from './ServiceOrderCancelModal';
import { handleCIAdvance, handleCashInvoiceStatus } from '../../invoices/cash-invoice/config/CashInvoiceSlice';

const ServiceOrderTableAction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order, draft_invoice } = roleHasPermissionList;

  const [anchorEl, setAnchorEl] = React.useState(null);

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

  return (
    <div>
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>
      {anchorEl && state?.status !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {(state?.status === 'To Deliver' || singleServiceOrderObj?.payment_status) && (
            <MenuItem onClick={() => handleSOPayment()}>Create Payment</MenuItem>
          )}
          {(state?.status === 'To Deliver and Bill' || state?.status === 'To Bill') && draft_invoice?.add && (
            <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem>
          )}
          {/* <MenuItem onClick={() => handleConsents()}>Attached Consents</MenuItem> */}
          {state?.status === 'Draft' && billing_service_order?.delete && (
            <ServiceOrderDeleteReasonModal
              selectedId={singleServiceOrderObj?.id}
              aptid={singleServiceOrderObj?.appointment_id}
            />
          )}
          {(state?.status === 'To Deliver and Bill' ||
            state?.status === 'To Bill' ||
            !singleServiceOrderObj?.payment_status) &&
            billing_service_order?.delete && (
              <ServiceOrderCancelModal
                selectedId={singleServiceOrderObj?.id}
                billType={singleServiceOrderObj?.bill_type}
              />
            )}
        </DropDown>
      )}
    </div>
  );
};
export default ServiceOrderTableAction;
