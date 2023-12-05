import React from 'react';
import { Grid, Typography } from '@mui/material';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import { getDateFormate } from 'src/constants/helper';
import { receiptStatus } from 'src/features/billing/blocks/receipts-block/ReceiptTable';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ReceiptPrint from 'src/features/billing/blocks/invoicesPrintFormates/ReceiptPrint';
import { PrintReceipt } from 'src/features/billing/config/BillingApi';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const ReceiptViewDetail = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_print_payment, billing_print_advance_payment } = roleHasPermissionList;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  // console.log(selectedItem);

  const handleOpenPreview = () => {
    dispatch(PrintReceipt(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  };

  const printPermission = selectedItem?.create_advance_receipt
    ? billing_print_advance_payment?.view
    : billing_print_payment?.view;

  return (
    <>
      <Grid
        container
        sx={{
          padding: '1rem',
          backgroundColor: 'rgb(244, 246, 248)',
        }}
      >
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <PermissionsGate access={printPermission}>
            <InvoiceToolbar handleOpen={() => handleOpenPreview()}>
              <ReceiptPrint invoice={printAbleInvoice} />
            </InvoiceToolbar>
          </PermissionsGate>
          {receiptStatus(selectedItem?.receipt_status)}
        </Grid>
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
            <Typography className="title">Payment Number:</Typography>
            <Typography className="content"> {selectedItem?.receipt_number || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Payment Date:</Typography>
            <Typography className="content">
              {selectedItem?.create_date ? getDateFormate(new Date(selectedItem?.create_date)) : '-'}
            </Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Payment Type:</Typography>
            <Typography className="content">{`${
              selectedItem?.create_advance_receipt ? 'Advance Receipt' : 'Receipt'
            }`}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Created By:</Typography>
            <Typography className="content"> {selectedItem?.created_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Approved By:</Typography>
            <Typography className="content">{selectedItem?.approved_information?.name || '-'}</Typography>
          </CollapseStyle>
        </Grid>
        <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Business Unit Name:</Typography>
            <Typography className="content">{selectedItem?.business_unit_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Address:</Typography>
            <Typography className="content">{selectedItem?.business_unit_information?.address || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Tax Number:</Typography>
            <Typography className="content">{selectedItem?.business_unit_information?.name || '-'}</Typography>
          </CollapseStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default ReceiptViewDetail;
