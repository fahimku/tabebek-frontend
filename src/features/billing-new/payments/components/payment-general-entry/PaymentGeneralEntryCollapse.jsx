import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { PaymentGeneralEntryTable } from '.';
import { useSelector } from 'react-redux';
import PaymentGEView from './PaymentGEView';

const PaymentGeneralEntryCollapse = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { paymentGEList } = useSelector((state) => state.BillsPaymentSlice);
  const viewOnly = state?.isView;

  console.log(paymentGEList,"paymentGEList");
  

  return (
    <>
      {paymentGEList?.length > 0 && (
        <AccordionStyle defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
            <HeadTitle>{t('Journal Entry')}</HeadTitle>
          </AccordionSummary>
          <AccordionDetails>
            {!viewOnly ? (
              <PaymentGeneralEntryTable dataList={paymentGEList} />
            ) : (
              <PaymentGEView dataList={paymentGEList} />
            )}
          </AccordionDetails>
        </AccordionStyle>
      )}
    </>
  );
};

export default PaymentGeneralEntryCollapse;
