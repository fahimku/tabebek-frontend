import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { Box, IconButton, MenuItem } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import PrintComponent from 'src/components/ui/PrintComponent';
import PaymentPrint from './payment-prints/PaymentPrint';
import { containsOnlyNumbers, getFixedAmount } from 'src/constants/helper';
import { ViewPayReceipt, ViewReceipt, ViewSoReceipt } from './config/PatientPaymentsApi';
import {
  handlePaymentReceiveTable,
  handleViewPaymentArrs,
} from 'src/features/billing-new/payments/config/BillsPaymentSlice';

const PatientPaymentAction = ({ row }) => {
  const dispatch = useDispatch();
  const { patientData } = useSelector((s) => s.PatientAuthSlice);
  const [menu, setMenu] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleSinglePrint = () => {
    if (row?.section !== 'Pay' && row?.section !== 'Service Order') return handleViewReceive();
    if (row?.section === 'Service Order') return handleViewSo();
    if (row?.section === 'Pay') return handleViewPay();
    dispatch(
      row?.section === 'Pay'
        ? ViewPayReceipt(row?.id)
        : row?.section === 'Service Order'
          ? ViewSoReceipt(row?.id)
          : handleViewReceive()
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
          setTimeout(() => {
            setOpenPrint(true);
          }, 500);
        }
      });
  };
  const handleViewReceive = () => {
    // dispatch(handlePaymentReset());
    dispatch(ViewReceipt(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;

          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });

          const invArr = [];
          var advanceTotal = 0;
          dObj?.receipt_invoice?.length > 0 &&
            dObj?.receipt_invoice?.map((i) => {
              advanceTotal += parseFloat(i?.paid_amount || 0);
              invArr.push({
                ...i,
                invoice_number: `INV - ${i?.invoice_information?.invoice_number}`,
                net_amount: i?.cash_invoice_information?.net_amount,
                pending_amount: i?.cash_invoice_information?.pending_amount,
                patient_information: dObj?.patient_informations,
              });
            });

          dObj?.connection?.length > 0 &&
            dObj?.connection?.map((i) => {
              var invNo = '';
              advanceTotal += parseFloat(i?.pay_amount || 0);
              if (i?.section === 'Service Order') invNo = `SO - ${i?.order_number}`;
              invArr.push({
                ...i,
                invoice_number: invNo,
                net_amount: i?.net_amount,
                pending_amount: i?.pending_amount,
                paid_amount: i?.pay_amount,
                patient_information: dObj?.patient_informations,
              });
            });

          var totalAmt = dObj?.receipt_amount - advanceTotal;

          setPrintAbleInvoice({
            ...dObj,
            receipt_invoice: invArr,
            paymentFooterCalc: {
              allowcated_amt: advanceTotal,
              unAllowcated_amt: totalAmt,
              diff_amt: 0,
            },
          });

          setTimeout(() => {
            setOpenPrint(true);
          }, 500);
        }
      });
  };
  const handleViewSo = () => {
    dispatch(ViewSoReceipt(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
          setTimeout(() => {
            setOpenPrint(true);
          }, 500);
        }
      });
  };

  const handleOpenPreview = () => {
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
  };
  const handleViewPay = () => {
    dispatch(ViewPayReceipt(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          let dObj = { ...data?.data };

          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });

          dObj.payment_method = pArr;
          const { mainArr } = handleViewPaymentArrs(dObj?.pay_receipts);

          var arr = [...mainArr];
          var rAmt = parseFloat(dObj.receipt_amount);
          var allowAmt = 0;

          arr?.map((item) => {
            var y = parseFloat(item?.allocated_amount);
            if (rAmt >= y) {
              allowAmt += y;
              rAmt = rAmt - y;
            } else {
              allowAmt += y;
              rAmt = 0;
            }
          });

          const paymentFooterCalc = {
            allowcated_amt: allowAmt,
            unAllowcated_amt: 0,
            diff_amt: Number(rAmt.toFixed(6)) || 0,
          };

          // state.refundPaymentsList = arr;

          var idsArr = [];
          dObj?.advance_entry?.map((i) => {
            if (i?.allocated_amount > 0) {
              idsArr.push(i?.id);
            }
          });

          setPrintAbleInvoice({
            ...dObj,
            paymentFooterCalc,
            advance_service: mainArr,
          });
          setTimeout(() => {
            setOpenPrint(true);
          }, 500);
        }
      });
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <IconButton
          onClick={(event) => {
            setMenu(event.currentTarget);
          }}
        >
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>

            <MenuItem onClick={() => handlePatientApptEdit()}>View</MenuItem>
            <MenuItem onClick={() => handleSinglePrint()}>{t('print')}</MenuItem>

            
           
          </DropDown>
        )}
      </Box>
      {openPrint && printAbleInvoice && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
          }}
          child={
            <PaymentPrint
              invoice={printAbleInvoice}
              printedName={`${patientData?.first_name || ''} ${patientData?.middle_name || ''} ${patientData?.family_name || ''}`}
            />
          }
        />
      )}
    </>
  );
};

export default PatientPaymentAction;
