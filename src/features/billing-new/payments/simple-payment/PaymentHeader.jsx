import { Box } from '@mui/material';
import React from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import SimplePaymentHeader from './SimplePaymentHeader';
import MuiChip from 'src/components/form/MuiChip';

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

const PaymentHeader = ({ watch, handleViewReceive, handleViewPay }) => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singlePaymentObj, draftRefundSinglePayment } = useSelector((state) => state.BillsPaymentSlice);
  const DataValue = state?.type === 'Pay' ? draftRefundSinglePayment : singlePaymentObj;

  const PaymentTitle = viewOnly
    ? `Payment - ${DataValue?.receipt_number || ''}`
    : id && !viewOnly
      ? `Payment - ${DataValue?.draft_number || ''}`
      : 'Payment';

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billing/receipts" />
        <HeadTitle>
          <Box marginRight={1}>{t(PaymentTitle)}</Box>
          {handlePaymentStatus(id || viewOnly ? DataValue?.receipt_status : 'New')}
        </HeadTitle>
        <Wrapper>
          {DataValue?.id && (
            <SimplePaymentHeader watch={watch} handleViewReceive={handleViewReceive} handleViewPay={handleViewPay} />
          )}
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default PaymentHeader;
