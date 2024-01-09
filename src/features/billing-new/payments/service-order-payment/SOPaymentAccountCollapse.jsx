import { AccordionDetails, AccordionSummary, Grid, Typography } from '@mui/material';
import React, { useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { GetPaymentChartAccounts, GetPaymentChildChartAccounts } from '../config/BillsPaymentApi';

const SOPaymentAccountCollapse = ({ control, watch }) => {
  const dispatch = useDispatch();

  const [paidToList, setPaidToList] = useState([]);
  const [paidFromList, setPaidFromList] = useState([]);

  const handleOpenAccountPaidTo = () => {
    if (paidToList?.length === 0) {
      dispatch(GetPaymentChartAccounts())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaidToList(data?.data);
          }
        });
    }
  };
  const handleOpenAccountPaidFrom = () => {
    if (paidFromList?.length === 0) {
      dispatch(GetPaymentChildChartAccounts())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaidFromList(data?.data);
          }
        });
    }
  };
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <Typography>Accounts</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} lg={4}>
              <MuiTextField
                name="party_balance"
                label={t('Party Balance')}
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <MuiAutoComplete
                name="account_paid_to"
                label={t('Account Paid To')}
                list={paidToList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => {
                  return option.account_code ? `${option.account_code || ''} - ${option.english_name || ''}` : '';
                }}
                //   value={vat}
                //   changehandler={(newValue) => setVat(newValue)}
                onOpen={() => handleOpenAccountPaidTo()}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <MuiAutoComplete
                name="account_paid_from"
                label={t('Account Paid From')}
                list={paidFromList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => {
                  return option.account_code ? `${option.account_code || ''} - ${option.english_name || ''}` : '';
                }}
                //   value={vat}
                //   changehandler={(newValue) => setVat(newValue)}
                onOpen={() => handleOpenAccountPaidFrom()}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <MuiTextField label={t('Account Currency')} disabled={true} inputValue="SAR" />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SOPaymentAccountCollapse;
