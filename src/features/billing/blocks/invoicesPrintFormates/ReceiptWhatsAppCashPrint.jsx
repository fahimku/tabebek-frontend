import React, { useEffect, useState } from 'react';

import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';

import WhatsAppPrint from 'src/components/ui/PrintComponent/WhatsAppPrint';
import { PrintReceipt, RecPrint, SoRecPrint } from '../../config/BillingApi';

import ReceiptPrint from './ReceiptPrint';

const ReceiptWhatsAppCashPrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const location = useLocation();
  const type = location.pathname.split('/')[1];

  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleOpenPreview = () => {
    setLoading(true);
    dispatch(type === 'service-order-payment' ? SoRecPrint(id) : RecPrint(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
          setLoading(false);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    handleOpenPreview();
  }, []);

  return (
    <>
      <WhatsAppPrint child={<ReceiptPrint invoice={printAbleInvoice} />} loading={loading} />
    </>
  );
};
export default ReceiptWhatsAppCashPrint;
