import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DropDown from 'src/components/ui/DropDown';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import SimplePaymentCancelModal from './SimplePaymentCancelModal';
import PaymentPrint from '../../billing-prints/payment-prints/PaymentPrint';
import {
  GetDraftRefundPayment,
  GetSingleSimplePayment,
  ViewDraftInvPayment,
  ViewPayment,
} from '../config/BillsPaymentApi';

const SimplePaymentHeader = ({ watch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { singlePaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_print_payment, billing_print_advance_payment } = roleHasPermissionList;
  const amendTo = singlePaymentObj?.ahmed_to_information || null;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

  const handleOpenPreview = () => {
    if (singlePaymentObj?.receipt_status === 'Draft') {
      if (singlePaymentObj?.section === 'Receive') {
        dispatch(GetSingleSimplePayment(id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setPrintAbleInvoice(data?.data);
              // setTimeout(() => {
              //   setOpenPrint(true);
              // }, 500);
            }
          });
      }
      if (singlePaymentObj?.section === 'Pay') {
        dispatch(GetDraftRefundPayment(id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setPrintAbleInvoice(data?.data);
              // setTimeout(() => {
              //   setOpenPrint(true);
              // }, 500);
            }
          });
      }
      if (singlePaymentObj?.section === 'Invoice') {
        dispatch(ViewDraftInvPayment(id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setPrintAbleInvoice(data?.data);
              // setTimeout(() => {
              //   setOpenPrint(true);
              // }, 500);
            }
          });
      }
    } else {
      dispatch(ViewPayment(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPrintAbleInvoice(data?.data);
            // setTimeout(() => {
            //   setOpenPrint(true);
            // }, 500);
          }
        });
    }
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleAmend = () => {
    navigate('/billing/receipts/simple-payment', {
      state: {
        isAmend: true,
        type: watch('payment_type'),
      },
    });

    setMenu(null);
  };

  const printPermission = singlePaymentObj?.create_advance_receipt
    ? billing_print_advance_payment?.view
    : billing_print_payment?.view;

  const isCancelRct = singlePaymentObj?.receipt_status === 'Approved' && !state?.isAmend;
  const isAmendRct = singlePaymentObj?.receipt_status === 'Cancelled' && !amendTo?.id && !state?.isAmend;

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <PermissionsGate access={printPermission}>
          <InvoiceToolbar handleOpen={() => handleOpenPreview()}>
            <PaymentPrint invoice={printAbleInvoice} printedName={userData?.name} />
          </InvoiceToolbar>
        </PermissionsGate>

        <PermissionsGate access={isCancelRct || isAmendRct}>
          <IconButton onClick={(event) => handleMenu(event)}>
            <MoreVertIcon />
          </IconButton>
        </PermissionsGate>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {isAmendRct && <MenuItem onClick={() => handleAmend()}>Amend</MenuItem>}
            {isCancelRct && <SimplePaymentCancelModal watch={watch} />}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default SimplePaymentHeader;
