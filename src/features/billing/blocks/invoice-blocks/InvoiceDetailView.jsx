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
import { t } from 'i18next';

const InvoiceDetailView = ({ selectedItem, isStatus }) => {
  console.log(selectedItem);
  const dispatch = useDispatch();
  // const specialityInfo = JSON.parse(selectedItem?.invoice_information?.speciality_info || null);
  const insInfo = JSON.parse(selectedItem?.invoice_information?.insurance_info || null);
  const policyInfo = JSON.parse(selectedItem?.invoice_information?.policy_info || null);
  const creditInfo = JSON.parse(selectedItem?.invoice_information?.credit_info || null);

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const draftIns = (
    <Grid item xs={12} md={6} xl={3}>
      <CollapseStyle>
        <Typography className="title">{t('insurance_company')}:</Typography>
        <Typography className="content">{selectedItem?.insurance_company_information?.name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('policy_holder_name')}:</Typography>
        <Typography className="content">{selectedItem?.policy_information?.policy_holder_name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('policy_number')}:</Typography>
        <Typography className="content">{selectedItem?.policy_information?.policy_number || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('expiry_date')}:</Typography>
        <Typography className="content">
          {selectedItem?.policy_information?.expiry_date
            ? getDateFormate(new Date(selectedItem?.policy_information?.expiry_date))
            : '-'}
        </Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('class')}:</Typography>
        <Typography className="content">{selectedItem?.invoice_information?.class_info || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('co_insurance')}(%):</Typography>
        <Typography className="content">{selectedItem?.class_information?.coinsurance_patient_share || 0}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('co_insurance_max')} :</Typography>
        <Typography className="content">{selectedItem?.class_information?.coinsurance_maximum || 0}</Typography>
      </CollapseStyle>
    </Grid>
  );

  const approveIns = (
    <Grid item xs={12} md={6} xl={3}>
      <CollapseStyle>
        <Typography className="title">{t('insurance_company')}:</Typography>
        <Typography className="content">{insInfo?.name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('policy_holder_name')}:</Typography>
        <Typography className="content">{policyInfo?.policy_holder_name || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('policy_number')}:</Typography>
        <Typography className="content">{policyInfo?.policy_number || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('expiry_date')}:</Typography>
        <Typography className="content">
          {selectedItem?.policy_information?.expiry_date
            ? getDateFormate(new Date(selectedItem?.policy_information?.expiry_date))
            : '-'}
        </Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('class')}:</Typography>
        <Typography className="content">{selectedItem?.invoice_information?.class_info || '-'}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('co_insurance')}(%):</Typography>
        <Typography className="content">{selectedItem?.class_information?.coinsurance_patient_share || 0}</Typography>
      </CollapseStyle>
      <CollapseStyle>
        <Typography className="title">{t('co_insurance_max')} :</Typography>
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

  var info = selectedItem?.credit_note_invoice_informaton?.invoice_information;
  var invNum = info?.performa_number || info?.invoice_number || info?.draft_number;
  var invDate = `${info?.create_date ? getDateFormate(new Date(info?.create_date)) : ''}, `;
  var invTime = `${info?.create_date ? new Date(info?.create_date).toLocaleTimeString() : ''}.`;
  var invString = `INV - ${invNum}, ${selectedItem?.credit_note_invoice_informaton?.status || ''}, ${invDate} ${invTime}`;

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
              ? `${t('invoice')} - ${selectedItem?.invoice_number || ''}`
              : `${t('draft')} - ${selectedItem?.draft_number || ''}`}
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
              <Typography className="title">{t('name')}:</Typography>
              <Typography className="content">
                {`${selectedItem?.patient_information?.patient_mrn || ''} - ${
                  selectedItem?.patient_information?.first_name || ''
                } ${selectedItem?.patient_information?.family_name || ''} ` || '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('id_iqama_no')}:</Typography>
              <Typography className="content">{selectedItem?.patient_information?.iqama_id_no || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('nationality')}:</Typography>
              <Typography className="content">
                {selectedItem?.patient_information?.country_information?.name || '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('bill_type')}:</Typography>
              <Typography className="content"> {isInvoiceType(selectedItem?.invoice_type) || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('appointment_id')}:</Typography>
              <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
            </CollapseStyle>
            {selectedItem?.invoice_status === 'Draft' ? (
              <>
                <CollapseStyle>
                  <Typography className="title">{t('created_by')}:</Typography>
                  <Typography className="content">{selectedItem?.created_information?.name || '-'}</Typography>
                </CollapseStyle>
                <CollapseStyle>
                  <Typography className="title">{t('approved_by')}:</Typography>
                  <Typography className="content">{selectedItem?.approved_information?.name || '-'}</Typography>
                </CollapseStyle>
              </>
            ) : (
              <>
                <CollapseStyle>
                  <Typography className="title">{t('created_by')}:</Typography>
                  <Typography className="content">
                    {`${selectedItem?.invoice_information?.created_by} ${selectedItem?.create_date}` || '-'}
                  </Typography>
                </CollapseStyle>
                <CollapseStyle>
                  <Typography className="title">{t('approved_by')}:</Typography>
                  <Typography className="content">
                    {`${selectedItem?.invoice_information?.approved_by} ${selectedItem?.approved_date}` || '-'}
                  </Typography>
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
              <Typography className="title">{t('performa_number')}:</Typography>
              <Typography className="content">{selectedItem?.performa_number || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('insurance_receivable')}:</Typography>
              <Typography className="content">
                {selectedItem?.performa_invoice_information?.insurance_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('vat_on_ins_receivable')}:</Typography>
              <Typography className="content">
                {selectedItem?.performa_invoice_information?.vat_on_insurance_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('net_ins_receivable')}:</Typography>
              <Typography className="content">
                {selectedItem?.performa_invoice_information?.net_insurance_receivable || 0}
              </Typography>
            </CollapseStyle>
          </Grid>
        )}

        {selectedItem?.invoice_type === 'Cash Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">{t('performa_number')}:</Typography>
              <Typography className="content">{selectedItem?.performa_number || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('credit_receivable')}:</Typography>
              <Typography className="content">
                {selectedItem?.credit_invoice_information?.credit_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('vat_on_credit_receivable')}:</Typography>
              <Typography className="content">
                {selectedItem?.credit_invoice_information?.vat_on_credit_receivable || 0}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('net_credit_receivable')}:</Typography>
              <Typography className="content">
                {selectedItem?.credit_invoice_information?.net_credit_receivable || 0}
              </Typography>
            </CollapseStyle>
          </Grid>
        )}

        {selectedItem?.invoice_type === 'Cash Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">{t('credit_company_name')}:</Typography>
              <Typography className="content">
                {selectedItem?.invoice_status === 'Draft'
                  ? selectedItem?.credit_company_information?.name
                  : creditInfo?.name || '-'}
              </Typography>
            </CollapseStyle>
          </Grid>
        )}
        {selectedItem?.invoice_credit_not_informaton?.length > 0 &&
          selectedItem?.invoice_credit_not_informaton?.map((item) => {
            var info = item?.credit_note_information;
            var cnNum = info?.performa_number || info?.invoice_number || info?.draft_number;
            var cnDate = `${info?.create_date ? getDateFormate(new Date(info?.create_date)) : ''}, `;
            var cnTime = `${info?.create_date ? new Date(info?.create_date).toLocaleTimeString() : ''}.`;
            var cnString = `CN - ${cnNum}, ${item?.status || ''}, ${cnDate} ${cnTime}`;
            return (
              <Grid item xs={12} md={6} xl={3}>
                <CollapseStyle>
                  <Typography className="title">{t('Credit Note')}:</Typography>
                  <Typography className="content">{cnString}</Typography>
                </CollapseStyle>
              </Grid>
            );
          })}
        {selectedItem?.credit_note_invoice_informaton && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">{t('Invoice')}:</Typography>
              <Typography className="content">{invString}</Typography>
            </CollapseStyle>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default InvoiceDetailView;
