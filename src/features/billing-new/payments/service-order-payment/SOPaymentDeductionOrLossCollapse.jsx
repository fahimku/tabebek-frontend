import { AccordionDetails, AccordionSummary, Grid, Typography } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const SOPaymentDeductionOrLossCollapse = ({ control }) => {
  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <Typography>Deductions or Loss</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="series_no"
                label={t('Transaction ID')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiDatePicker
                name="posting_date"
                label={t('Cheque/Reference Date')}
                inputFormat="dd-MM-yyyy"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default SOPaymentDeductionOrLossCollapse;
