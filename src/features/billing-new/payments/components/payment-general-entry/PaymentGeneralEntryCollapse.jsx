import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { PaymentGeneralEntryTable } from '.';

const PaymentGeneralEntryCollapse = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>{t('General Entry')}</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <PaymentGeneralEntryTable />
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default PaymentGeneralEntryCollapse;
