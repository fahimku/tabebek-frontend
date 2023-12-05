import { Grid, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { InvoiceBox } from '../../styles';
import { getFixedAmount } from 'src/constants/helper';

const CreditNoteServicesFooter = () => {
  const { printCreditNoteData, co_insurance_with_vat } = useSelector((state) => state.BillingSlice);
  return (
    <>
      <Grid item xs={12} md={4} xl={8}></Grid>
      {printCreditNoteData?.actual_type === 'Insurance' ? (
        <Grid item xs={12} md={4} xl={2}>
          <InvoiceBox>
            <Typography>Patient Share On Unapproved Services</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.patient_share_not_approved_services) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Vat on Unapproved services</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.vat_on_unapproved_services) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Co Insurance with VAT</Typography>
            <Typography>{getFixedAmount(co_insurance_with_vat) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Citizen VAT Exemption</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.citizen_vat_exemption) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Insurance Receivable</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.insurance_credit_receivable) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>VAT on Insurance Receivable</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.vat_on_insurance_credit_receivable) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Net Insurance Receivable</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.net_insurance_credit_receivable) || 0}</Typography>
          </InvoiceBox>
          {/* <InvoiceBox>
            <Typography>Co insurance By</Typography>
            <Typography>{printCreditNoteData?.co_insurance_by}</Typography>
          </InvoiceBox> */}
        </Grid>
      ) : printCreditNoteData?.actual_type === 'Credit' ? (
        <Grid item xs={12} md={4} xl={2}>
          <InvoiceBox>
            <Typography>Co Insurance with VAT</Typography>
            <Typography>{getFixedAmount(co_insurance_with_vat) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Citizen VAT Exemption</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.citizen_vat_exemption) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Credit Receivable</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.insurance_credit_receivable) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>VAT on Credit Receivable</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.vat_on_insurance_credit_receivable) || 0}</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Citizen Vat Exemption on Credit Receivable</Typography>
            <Typography>
              {getFixedAmount(printCreditNoteData?.citizen_vat_exemption_insurance_credit_receivable) || 0}
            </Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>Net Credit Receivable</Typography>
            <Typography>{getFixedAmount(printCreditNoteData?.net_insurance_credit_receivable) || 0}</Typography>
          </InvoiceBox>
        </Grid>
      ) : (
        <Grid item xs={12} md={4} xl={2}></Grid>
      )}
      <Grid item xs={12} md={4} xl={2}>
        <InvoiceBox>
          <Typography>Gross</Typography>
          <Typography>{getFixedAmount(printCreditNoteData?.gross_amount) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Discount Amount</Typography>
          <Typography>{getFixedAmount(printCreditNoteData?.discount_amount) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Total Before VAT:</Typography>
          <Typography>{getFixedAmount(printCreditNoteData?.net_before_vat) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Total VAT</Typography>
          <Typography>{getFixedAmount(printCreditNoteData?.vat) || 0}</Typography>
        </InvoiceBox>
        {printCreditNoteData?.actual_type === 'Cash' && (
          <InvoiceBox>
            <Typography>Citizen VAT Exemption</Typography>
            <Typography>{`(${getFixedAmount(printCreditNoteData?.citizen_vat_exemption) || 0})`}</Typography>
          </InvoiceBox>
        )}
        <InvoiceBox>
          <Typography>Net Amount</Typography>
          <Typography>{getFixedAmount(printCreditNoteData?.net_amount) || 0}</Typography>
        </InvoiceBox>
      </Grid>
    </>
  );
};

export default CreditNoteServicesFooter;
