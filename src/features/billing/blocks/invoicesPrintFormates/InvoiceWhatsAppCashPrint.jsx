import { Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';

import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

import WhatsAppPrint from 'src/components/ui/PrintComponent/WhatsAppPrint';
import { GenerateInvoicePdf, GenerateInvoiceWhatsappPdf } from '../../config/BillingApi';
import CashPrint from './CashPrint';

const InvoiceWhatsAppCashPrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleApprovePreview = () => {
    setLoading(true);
    const body = {
      invoiceid: id,
      apiType: 'print-branch-invoice',
    };
    // dispatch(GenerateInvoicePdf(body))
    dispatch(GenerateInvoiceWhatsappPdf(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);

          setLoading(false);
        }
      });
  };
  useEffect(() => {
    handleApprovePreview();
  }, []);

  return (
    <>
      <WhatsAppPrint child={<CashPrint invoice={printAbleInvoice} />} loading={loading} />
    </>
  );
};
export default InvoiceWhatsAppCashPrint;
