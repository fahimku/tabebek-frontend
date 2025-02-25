import React from 'react';
import { Grid, Typography } from '@mui/material';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import { getInvoiceType } from '../../utils/invoicetype';
import { getDateFormate } from 'src/constants/helper';

const PerformaTableAccordion = ({ selectedItem }) => {
  const insInfo = JSON.parse(selectedItem?.invoice_information?.insurance_info || null);
  const policyInfo = JSON.parse(selectedItem?.invoice_information?.policy_info || null);
  const creditInfo = JSON.parse(selectedItem?.invoice_information?.credit_info || null);

  const draftIns = (
    <Grid item xs={12} md={6} xl={3}>
      <CollapseStyle>
        <Typography className="title">Insurance Company:</Typography>
        <Typography className="content">{selectedItem?.insurance_company_information?.name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">Policy Holder:</Typography>
        <Typography className="content">{selectedItem?.policy_information?.policy_holder_name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">Policy Number:</Typography>
        <Typography className="content">{selectedItem?.policy_information?.policy_number || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">Expiry Date:</Typography>
        <Typography className="content">
          {selectedItem?.policy_information?.expiry_date
            ? getDateFormate(new Date(selectedItem?.policy_information?.expiry_date))
            : '-'}
        </Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">Class:</Typography>
        <Typography className="content">{selectedItem?.invoice_information?.class_info || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">CoInsurance(%):</Typography>
        <Typography className="content">{selectedItem?.class_information?.coinsurance_patient_share || 0}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">CoInsurance(Max) :</Typography>
        <Typography className="content">{selectedItem?.class_information?.coinsurance_maximum || 0}</Typography>
      </CollapseStyle>
    </Grid>
  );

  const approveIns = (
    <Grid item xs={12} md={6} xl={3}>
      <CollapseStyle>
        <Typography className="title">Insurance Company:</Typography>
        <Typography className="content">{insInfo?.name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">Policy Holder:</Typography>
        <Typography className="content">{policyInfo?.policy_holder_name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">Policy Number:</Typography>
        <Typography className="content">{policyInfo?.policy_number || '-'}</Typography>
      </CollapseStyle>
      {/* <CollapseStyle>
        <Typography className="title">Expiry Date:</Typography>
        <Typography className="content">
          {policyInfo?.expiry_date ? getDateFormate(new Date(policyInfo?.expiry_date)) : '-'}
        </Typography>
      </CollapseStyle> */}
      <CollapseStyle>
        <Typography className="title">Class:</Typography>
        <Typography className="content">{selectedItem?.invoice_information?.class_info || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">CoInsurance(%):</Typography>
        <Typography className="content">{selectedItem?.coinsurance_patient_share || 0}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">CoInsurance(Max) :</Typography>
        <Typography className="content">{selectedItem?.coinsurance_max || 0}</Typography>
      </CollapseStyle>
    </Grid>
  );

  return (
    <>
      <Grid
        container
        sx={{
          padding: '1rem',
          backgroundColor: 'rgb(244, 246, 248)',
        }}
      >
        <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Name:</Typography>
            <Typography className="content">
              {`${selectedItem?.patient_information?.patient_mrn} - ${selectedItem?.patient_information?.first_name || ''
                } ${selectedItem?.patient_information?.family_name || ''} ` || '-'}
            </Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">ID/Iqama No:</Typography>
            <Typography className="content">{selectedItem?.patient_information?.iqama_id_no || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Nationality:</Typography>
            <Typography className="content">{selectedItem?.patient_information?.country_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Bill Type:</Typography>
            <Typography className="content">{getInvoiceType(selectedItem?.invoice_type) || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Appointment Id:</Typography>
            <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Created By:</Typography>
            <Typography className="content">{`${selectedItem?.created_information?.name} ${selectedItem.create_date} ` || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Approved By:</Typography>
            <Typography className="content">{`${selectedItem?.approved_information?.name} ${selectedItem.approved_date} ` || '-'}</Typography>
          </CollapseStyle>
        </Grid>

        {(selectedItem?.invoice_type === 'Cash Insurance' ||
          selectedItem?.invoice_type === 'Insurance Performa' ||
          selectedItem?.invoice_type === 'Insurance') &&
          (selectedItem?.invoice_status === 'Draft' ? draftIns : approveIns)}

        {selectedItem?.invoice_type === 'Cash Insurance' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Invoice Number:</Typography>
              <Typography className="content">{selectedItem?.invoice_number}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Co Insurance:</Typography>
              <Typography className="content">{selectedItem?.cash_invoice_information?.co_insurance || 0}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Vat On Co Insurance:</Typography>
              <Typography className="content">
                {selectedItem?.cash_invoice_information?.vat_on_co_insurance || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Citizen Vat Exemption:</Typography>
              <Typography className="content">
                {selectedItem?.cash_invoice_information?.citizen_vat_exemption || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Net Amount:</Typography>
              <Typography className="content">{selectedItem?.cash_invoice_information?.net_amount || 0}</Typography>
            </CollapseStyle>
          </Grid>
        )}

        {selectedItem?.invoice_type === 'Cash Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Credit Company Name:</Typography>
              <Typography className="content">
                {selectedItem?.invoice_status === 'Draft'
                  ? selectedItem?.credit_company_information?.name
                  : creditInfo?.name || '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Invoice Number:</Typography>
              <Typography className="content">{selectedItem?.invoice_number}</Typography>
            </CollapseStyle>

            <CollapseStyle>
              <Typography className="title">Co Insurance:</Typography>
              <Typography className="content">{selectedItem?.cash_invoice_information?.co_insurance || 0}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Vat On Co Insurance:</Typography>
              <Typography className="content">
                {selectedItem?.cash_invoice_information?.vat_on_co_insurance || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Citizen Vat Exemption:</Typography>
              <Typography className="content">
                {selectedItem?.cash_invoice_information?.citizen_vat_exemption || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Net Amount:</Typography>
              <Typography className="content">{selectedItem?.cash_invoice_information?.net_amount || 0}</Typography>
            </CollapseStyle>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default PerformaTableAccordion;
