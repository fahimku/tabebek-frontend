import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { DraftPDF, GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/DraftPrint';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CashPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashPrint';

const CashInvoiceActions = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment, invoice_credit_note } =
    roleHasPermissionList;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

  const handleOpenPreview = () => {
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

  const handleDraftPreview = useCallback((selectedId) => {
    dispatch(DraftPDF(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  }, []);

  const handleMenu = (event) => {
    if (SOInvData?.invoice_status !== 'Approved' || invoice_print?.view || draft_invoice?.delete) {
      setMenu(event.currentTarget);
    }
  };

  const handleMoveToPayment = () => {
    if (SOInvData?.id) {
      navigate(`/receipts/simple-payment`, {
        state: {
          invId: SOInvData?.id,
        },
      });
    }
    // navigate('/receipts/create-receipts', {
    //   state: {
    //     isInvoiceReceipt: true,
    //     invId: SOInvData?.id,
    //   },
    // });
    setMenu(null);
  };

  const handleMoveToCreditNote = () => {
    if (SOInvData?.id) {
      navigate(`/credit-note/create-credit-note`, {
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
    SOInvData?.id &&
    SOInvData?.invoice_status !== 'Draft' &&
    SOInvData?.paid_status !== 'Paid' &&
    billing_draft_payment?.add;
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
            <DraftPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
        )}
        {isApprovePrint && (
          <InvoiceToolbar handleOpen={() => handleOpenPreview(SOInvData?.id)}>
            <CashPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
        )}

        {(isPayment || isCreditNote) && (
          <IconButton onClick={(event) => handleMenu(event)}>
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
