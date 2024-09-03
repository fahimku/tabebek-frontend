import { Box, IconButton, Stack } from '@mui/material';
import React, { useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
// import SimplePaymentHeader from './SimplePaymentHeader';
import MuiChip from 'src/components/form/MuiChip';
import PrintComponent from 'src/components/ui/PrintComponent';
// import { PrintReceipt } from 'src/features/billing/config/BillingApi';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import { useDispatch } from 'react-redux';
import PaymentPrint from '../../billing-prints/payment-prints/PaymentPrint';
import SOPaymentHeaderDropdown from './SOPaymentHeaderDropdown';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { GetDraftSOPayment, ServiceOrderPaymentView } from '../config/BillsPaymentApi';

export const handlePaymentStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Cancelled') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
};

const SOPaymentHeader = ({ watch, tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleSOPaymentObj } = useSelector((state) => state.BillsPaymentSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_print_payment } = roleHasPermissionList;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [openPrint, setOpenPrint] = useState(false);

  const PaymentTitle = viewOnly
    ? `Payment - ${singleSOPaymentObj?.receipt_number || ''}`
    : id && !viewOnly
      ? `Payment - ${singleSOPaymentObj?.draft_number || ''}`
      : 'Payment';

  const handleOpenPreview = () => {
    if (singleSOPaymentObj?.receipt_status === 'Draft') {
      dispatch(GetDraftSOPayment(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPrintAbleInvoice(data?.data);
            setTimeout(() => {
              setOpenPrint(true);
            }, 500);
          }
        });
    } else {
      dispatch(ServiceOrderPaymentView(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPrintAbleInvoice(data?.data);
            setTimeout(() => {
              setOpenPrint(true);
            }, 500);
          }
        });
    }
  };

  const printPermission = billing_print_payment?.view;

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billing/receipts" />
        <HeadTitle>
          <Box marginRight={1}>{t(PaymentTitle)}</Box>
          {handlePaymentStatus(id || viewOnly ? singleSOPaymentObj?.receipt_status : 'New')}
        </HeadTitle>
        <>
          <PermissionsGate access={printPermission}>
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleOpenPreview()}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
          </PermissionsGate>
          {openPrint && (
            <PrintComponent
              text={''}
              onPrintOpen={() => {
                setOpenPrint(false);
              }}
              child={<PaymentPrint invoice={printAbleInvoice} />}
            />
          )}
        </>
        <Wrapper>{singleSOPaymentObj?.id && <SOPaymentHeaderDropdown watch={watch} tableData={tableData} />}</Wrapper>
      </TitleWrapper>
    </>
  );
};

export default SOPaymentHeader;
