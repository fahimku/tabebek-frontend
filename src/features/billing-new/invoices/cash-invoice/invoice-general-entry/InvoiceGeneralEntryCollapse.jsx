import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { InvoiceGeneralEntryTable } from '.';
import { useSelector } from 'react-redux';
import InvoiceGEView from './InvoiceGEView';

const InvoiceGeneralEntryCollapse = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { invLedger } = useSelector((state) => state.CashInvoiceSlice);
  const viewOnly = state?.isView;
  // console.log({ invLedger });

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>{t('Invoice Journal Entry')}</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          {!viewOnly ? <InvoiceGeneralEntryTable dataList={invLedger} /> : <InvoiceGEView dataList={invLedger} />}
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default InvoiceGeneralEntryCollapse;
