import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { InvoiceApprovedPrint, InvoiceDraftPrint } from '../cash-invoice/config/CashInvoiceApi';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import { useLocation, useParams } from 'react-router-dom';
import PrintPreview from 'src/components/ui/PrintComponent/PrintPreview';
import CashDraft from '../../billing-prints/invoice-print/CashDraft';
import CashPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashPrint';

const CashInvPrintIcon = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { pathname } = useLocation();
  const { userData } = useSelector((state) => state.AuthSlice);
  const segments = pathname.split('/');
  const printType = segments[2];

  const [loading, setLoading] = useState(false);
  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleDraftPreview = () => {
    setLoading(true);
    const body = {
      hashId: id,
    };
    dispatch(InvoiceDraftPrint(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const c_id = newObj?.patient_information?.country_id;
          const { newArr, footerObj } = cashItemsCalculation(newObj?.services, c_id);

          setTimeout(() => {
            setPrintAbleInvoice({
              ...newObj,
              services: newArr,
              fObj: footerObj,
            });
            setOpenPrint(true);
            setLoading(false);
          }, 1000); // 1 second delay
        } else {
          setLoading(false);
        }
      });
  };

  const handleApprovePreview = () => {
    setLoading(true);
    const body = {
      hashId: id,
    };
    dispatch(InvoiceApprovedPrint(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTimeout(() => {
            setPrintAbleInvoice(data?.data);
            setLoading(false);
            setOpenPrint(true);
          }, 1000); // 1 second delay
        } else {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (printType === 'draft') handleDraftPreview();
    if (printType === 'approved') handleApprovePreview();
  }, [printType]);

  return (
    <>
      {printType === 'draft' && printAbleInvoice && openPrint && (
        <PrintPreview child={<CashDraft invoice={printAbleInvoice} printedName={userData?.name} />} loading={loading} />
      )}
      {printType === 'approved' && printAbleInvoice && openPrint && (
        <PrintPreview child={<CashPrint invoice={printAbleInvoice} printedName={userData?.name} />} loading={loading} />
      )}
    </>
  );
};

export default CashInvPrintIcon;
