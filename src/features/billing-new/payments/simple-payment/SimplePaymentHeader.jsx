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
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import {
  GetAdvancePayments,
  GetDraftRefundPayment,
  GetSingleSimplePayment,
  ViewDraftInvPayment,
  ViewPayment,
} from '../config/BillsPaymentApi';
import { handleAdvancePayment } from '../config/BillsPaymentSlice';
import PrintComponent from 'src/components/ui/PrintComponent';

const SimplePaymentHeader = ({ watch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const {
    singlePaymentObj,
    paymentPendingInvoiceList,
    draftRefundSinglePayment,
    refundPaymentsList,
    paymentFooterCalc,
  } = useSelector((state) => state?.BillsPaymentSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_print_payment, billing_print_advance_payment } = roleHasPermissionList;
  const amendTo = singlePaymentObj?.ahmed_to_information || null;
  const DataValue = state?.type === 'Pay' ? draftRefundSinglePayment : singlePaymentObj;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleOpenPreview = () => {
    // if (singlePaymentObj?.receipt_status === 'Draft') {
    if (state?.type === 'Receive' || state?.type === 'Invoice') {
      // section === 'Receive' and  type === 'Receipt' ||  type === 'Invoice'
      setPrintAbleInvoice({
        ...DataValue,
        receipt_invoice: paymentPendingInvoiceList,
        paymentFooterCalc,
      });
      setTimeout(() => {
        setOpenPrint(true);
      }, 500);
    }
    if (state?.type === 'Pay') {
      setPrintAbleInvoice({
        ...DataValue,
        advance_service: refundPaymentsList,
        paymentFooterCalc,
      });
      setTimeout(() => {
        setOpenPrint(true);
      }, 500);
    }
    // } else {
    //   dispatch(ViewPayment(id))
    //     .unwrap()
    //     .then(({ data }) => {
    //       if (data?.success) {
    //         setPrintAbleInvoice(data?.data);
    //         // setTimeout(() => {
    //         //   setOpenPrint(true);
    //         // }, 500);
    //       }
    //     });
    // }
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
          <IconButton
            onClick={handleOpenPreview}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <LocalPrintshopTwoToneIcon />
          </IconButton>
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
      {openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
          }}
          child={<PaymentPrint invoice={printAbleInvoice} printedName={userData?.name} />}
        />
      )}
    </>
  );
};
export default SimplePaymentHeader;
