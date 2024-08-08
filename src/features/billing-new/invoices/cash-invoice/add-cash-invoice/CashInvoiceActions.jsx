import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { DraftPDF, GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/DraftPrint';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CashPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashPrint';
import CashDraft from 'src/features/billing-new/billing-prints/invoice-print/CashDraft';

const CashInvoiceActions = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment, invoice_credit_note } =
    roleHasPermissionList;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

  const handleDraftPreview = (selectedId) => {
    dispatch(DraftPDF(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  };

  const handleApprovePreview = () => {
    const body = {
      invoiceid: id,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  };

  const handleMoveToPayment = () => {
    if (SOInvData?.id) {
      navigate(`/billing/receipts/simple-payment`, {
        state: {
          invId: SOInvData?.id,
        },
      });
    }
    setMenu(null);
  };

  const handleMoveToCreditNote = () => {
    if (SOInvData?.id) {
      navigate(`/billing/credit-note/create-credit-note`, {
        state: {
          invId: SOInvData?.id,
          isInvoiceCredit: true,
        },
      });
    }
    setMenu(null);
  };

  const isDraftPrint = SOInvData?.invoice_status === 'Draft';

  const isApprovePrint =
    SOInvData?.invoice_status === 'Approved' && (approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit);

  const isPayment =
    billing_draft_payment?.add &&
    SOInvData?.invoice_status === 'Approved' &&
    SOInvData?.cash_invoice_information?.pending_amount > 0;

  const isCreditNote = Number(SOInvData?.invoice_qty) > Number(SOInvData?.credit_note_qty) && invoice_credit_note?.add;

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {isDraftPrint && (
          <InvoiceToolbar handleOpen={() => handleDraftPreview(SOInvData?.id)}>
            <CashDraft invoice={printAbleInvoice} />
          </InvoiceToolbar>
        )}
        {isApprovePrint && (
          <InvoiceToolbar handleOpen={() => handleApprovePreview(SOInvData?.id)}>
            <CashPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
        )}

        {(isPayment || isCreditNote) && (
          <IconButton onClick={(event) => setMenu(event.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        )}
        {menu && (
          <DropDown ddlist={[]} ddWidth="9.5rem" control={menu} setcontrol={setMenu}>
            {isPayment && <MenuItem onClick={() => handleMoveToPayment()}>Create Payment</MenuItem>}
            {isCreditNote && <MenuItem onClick={() => handleMoveToCreditNote()}>Create Credit Note</MenuItem>}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default CashInvoiceActions;

// if (SOInvData?.invoice_status !== 'Approved' || invoice_print?.view || draft_invoice?.delete) {
// }
