import { Grid, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { InvoiceBox } from '../../styles';
import { getFixedAmount } from 'src/constants/helper';

const PerformaInvoiceFooter = ({ isCompany }) => {
  const { PerformaInvoiceTotal } = useSelector((state) => state?.BillingSlice);

  const invType = isCompany?.company_type === 'Insurance' ? 'Insurance' : 'Credit';

  return (
    <>
      <Grid item xs={12} md={8} xl={10}></Grid>
      <Grid item xs={12} md={4} xl={2}>
        <InvoiceBox>
          <Typography>Gross</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.gross_amount) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Discount Amount</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.discount_amount) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Total Before VAT:</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.net_before_vat) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Total Vat:</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.tax) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Net Amount:</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.net_amount) || 0}</Typography>
        </InvoiceBox>

        <InvoiceBox>
          <Typography>Co Insurance</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.co_insurance) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Vat On Co Insurance</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.vat_on_co_insurance) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Citizen Vat Exemption</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.citizen_vat_exemption) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>{invType} Receivable</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.insurance_credit_receivable) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Vat On {invType} Receivable</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.vat_on_insurance_credit_receivable) || 0}</Typography>
        </InvoiceBox>
        {invType === 'Credit' && (
          <InvoiceBox>
            <Typography>Vat Exemption On Credit Receivable</Typography>
            <Typography>
              {getFixedAmount(PerformaInvoiceTotal?.vat_exemption_insurance_credit_receivable) || 0}
            </Typography>
          </InvoiceBox>
        )}
        <InvoiceBox>
          <Typography>Net {invType} Receivable</Typography>
          <Typography>{getFixedAmount(PerformaInvoiceTotal?.net_insurance_credit_receivable) || 0}</Typography>
        </InvoiceBox>
      </Grid>
    </>
  );
};

export default PerformaInvoiceFooter;
