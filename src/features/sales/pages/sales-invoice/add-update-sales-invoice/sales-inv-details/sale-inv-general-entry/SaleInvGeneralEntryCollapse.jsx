import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import SaleInvGEView from './SaleInvGEView';
import SaleInvGeneralEntryTable from './SaleInvGeneralEntryTable';

const SaleInvGeneralEntryCollapse = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { invSaleLedger } = useSelector((state) => state.SalesInvoiceSlice);
  const viewOnly = state?.isView;
  console.log({ invSaleLedger });

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>{t('Invoice Journal Entry')}</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          {!viewOnly ? (
            <SaleInvGeneralEntryTable dataList={invSaleLedger} />
          ) : (
            <SaleInvGEView dataList={invSaleLedger} />
          )}
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SaleInvGeneralEntryCollapse;
