import { AccordionDetails, AccordionSummary, Grid, Typography } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const SOPaymentFromToCollapse = ({ control }) => {
  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <Typography>Payment From / To</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="party_type"
                label={t('Party Type')}
                list={partyTypeList}
                isOptionEqualToValue={(option, value) => option === value}
                getOptionLabel={(option) => {
                  return option || partyTypeList[0] || '';
                }}
                //   value={vat}
                //   changehandler={(newValue) => setVat(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('Party')}
                disabled={true}
                inputValue={`${singleSOPaymentObj?.cusotmers?.cash_customer_information?.customer_code} - ${singleSOPaymentObj?.cusotmers?.cash_customer_information?.name}`}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('Party Bank Account')}
                disabled={true}
                inputValue={singleSOPaymentObj?.cusotmers?.cash_customer_information?.bank_account_number}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SOPaymentFromToCollapse;

const partyTypeList = ['Customer'];
// , 'Vendor', 'Employee'
