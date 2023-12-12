import React from 'react';
import { Grid, Typography } from '@mui/material';
import StatusChip from './invoice-table/StatusChip';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import { getDateFormate } from 'src/constants/helper';
import { isInvoiceType } from '../../utils/UpdateCashInvoice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import InsurancePrint from '../invoicesPrintFormates/InsurancePrint';
import CreditPrint from '../invoicesPrintFormates/CreditPrint';
import CashInsurancePrint from '../invoicesPrintFormates/CashInsurancePrint';
import CashCreditPrint from '../invoicesPrintFormates/CashCreditPrint';
import CashPrint from '../invoicesPrintFormates/CashPrint';
import { GenerateInvoicePdf } from '../../config/BillingApi';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

const InvoiceDetailView = ({ selectedItem, isStatus }) => {
  const dispatch = useDispatch();
  // const specialityInfo = JSON.parse(selectedItem?.invoice_information?.speciality_info || null);
  const insInfo = JSON.parse(selectedItem?.invoice_information?.insurance_info || null);
  const policyInfo = JSON.parse(selectedItem?.invoice_information?.policy_info || null);
  const creditInfo = JSON.parse(selectedItem?.invoice_information?.credit_info || null);

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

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

  const handleOpenPreview = (selectedId) => {
    const body = {
      invoiceid: selectedId,
      apiType:
        selectedItem?.invoice_type === 'Insurance' || selectedItem?.invoice_type === 'Credit'
          ? 'print-insurance-credit-invoice'
          : 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  };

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
          <Typography
            sx={{
              padding: '2px 5px',
              fontSize: '20px',
              fontWeight: '600',
              color: '#0da6ae',
            }}
          >
            {selectedItem?.invoice_number
              ? `Invoice - ${selectedItem?.invoice_number || ''}`
              : `Draft - ${selectedItem?.draft_number || ''}`}
          </Typography>
          {/* <CollapseStyle>
            <Typography className="content">{selectedItem?.invoice_number || '-'}</Typography>
          </CollapseStyle> */}
        </Grid>
        <Grid
          item
          xs={12}
          md={6}
          xl={9}
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          {isStatus && (
            <>
              <InvoiceToolbar handleOpen={() => handleOpenPreview(selectedItem?.id)}>
                {selectedItem?.invoice_type === 'Insurance' ? (
                  <InsurancePrint invoice={printAbleInvoice} type="no" />
                ) : selectedItem?.invoice_type === 'Credit' ? (
                  <CreditPrint invoice={printAbleInvoice} type="no" />
                ) : selectedItem?.invoice_type === 'Cash Insurance' ? (
                  <CashInsurancePrint invoice={printAbleInvoice} />
                ) : selectedItem?.invoice_type === 'Cash Credit' ? (
                  <CashCreditPrint invoice={printAbleInvoice} />
                ) : (
                  <CashPrint invoice={printAbleInvoice} />
                )}
              </InvoiceToolbar>
              <StatusChip row={selectedItem} />
            </>
          )}
        </Grid>

        {selectedItem?.invoice_type !== 'Insurance' && selectedItem?.invoice_type !== 'Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Name:</Typography>
              <Typography className="content">
                {`${selectedItem?.patient_information?.patient_mrn || ''} - ${
                  selectedItem?.patient_information?.first_name || ''
                } ${selectedItem?.patient_information?.family_name || ''} ` || '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">ID/Iqama No:</Typography>
              <Typography className="content">{selectedItem?.patient_information?.iqama_id_no || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Nationality:</Typography>
              <Typography className="content">{selectedItem?.patient_information?.name || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Bill Type:</Typography>
              <Typography className="content"> {isInvoiceType(selectedItem?.invoice_type) || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Appointment Id:</Typography>
              <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
            </CollapseStyle>
            {selectedItem?.invoice_status === 'Draft' ? (
              <>
                <CollapseStyle>
                  <Typography className="title">Created By:</Typography>
                  <Typography className="content">{selectedItem?.created_information?.name || '-'}</Typography>
                </CollapseStyle>
                <CollapseStyle>
                  <Typography className="title">Approved By:</Typography>
                  <Typography className="content">{selectedItem?.approved_information?.name || '-'}</Typography>
                </CollapseStyle>
              </>
            ) : (
              <>
                <CollapseStyle>
                  <Typography className="title">Created By:</Typography>
                  <Typography className="content">{selectedItem?.invoice_information?.created_by || '-'}</Typography>
                </CollapseStyle>
                <CollapseStyle>
                  <Typography className="title">Approved By:</Typography>
                  <Typography className="content">{selectedItem?.invoice_information?.approved_by || '-'}</Typography>
                </CollapseStyle>
              </>
            )}
          </Grid>
        )}
        {(selectedItem?.invoice_type === 'Cash Insurance' || selectedItem?.invoice_type === 'Insurance') &&
          (selectedItem?.invoice_status === 'Draft' ? draftIns : approveIns)}

        {selectedItem?.invoice_type === 'Cash Insurance' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Performa Number:</Typography>
              <Typography className="content">{selectedItem?.performa_number || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Insurance Receivable:</Typography>
              <Typography className="content">
                {selectedItem?.performa_invoice_information?.insurance_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Vat On Insurance Receivable:</Typography>
              <Typography className="content">
                {selectedItem?.performa_invoice_information?.vat_on_insurance_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Net Insurance Receivable:</Typography>
              <Typography className="content">
                {selectedItem?.performa_invoice_information?.net_insurance_receivable || 0}
              </Typography>
            </CollapseStyle>
          </Grid>
        )}

        {selectedItem?.invoice_type === 'Cash Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Performa Number:</Typography>
              <Typography className="content">{selectedItem?.performa_number || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Credit Receivable:</Typography>
              <Typography className="content">
                {selectedItem?.credit_invoice_information?.credit_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Vat On Credit Receivable:</Typography>
              <Typography className="content">
                {selectedItem?.credit_invoice_information?.vat_on_credit_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Net Credit Receivable:</Typography>
              <Typography className="content">
                {selectedItem?.credit_invoice_information?.net_credit_receivable || 0}
              </Typography>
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
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default InvoiceDetailView;
