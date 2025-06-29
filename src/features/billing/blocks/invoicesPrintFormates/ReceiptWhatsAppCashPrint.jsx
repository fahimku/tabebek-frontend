import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import PrintPreview from 'src/components/ui/PrintComponent/PrintPreview';
import { RecPrint, SoRecPrint } from '../../config/BillingApi';
import PaymentPrint from 'src/features/billing-new/billing-prints/payment-prints/PaymentPrint';
import { useSelector } from 'react-redux';

const ReceiptWhatsAppCashPrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const location = useLocation();
  const type = location.pathname.split('/')[1];
  const { userData } = useSelector((state) => state.AuthSlice);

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
      <PrintPreview
        child={<PaymentPrint invoice={printAbleInvoice} printedName={userData?.name} />}
        loading={loading}
      />
    </>
  );
};
export default ReceiptWhatsAppCashPrint;
