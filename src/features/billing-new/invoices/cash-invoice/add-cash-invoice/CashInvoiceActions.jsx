import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CashInvoiceCancelModal from './CashInvoiceCancelModal';
import CashInvPrintIcon from '../../invoice-print-actions/CashInvPrintIcon';
import InsuranceInvPrintIcon from '../../invoice-print-actions/InsuranceInvPrintIcon';
import CreditInvPrintIcon from '../../invoice-print-actions/CreditInvPrintIcon';

const CashInvoiceActions = ({ setValue }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, billing_draft_payment, invoice_credit_note } = roleHasPermissionList;
  // const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;
  const amendTo = SOInvData?.ahmed_to_information;

  const [menu, setMenu] = useState(null);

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

  const handleInvAmend = () => {
    navigate(`/billing/invoices/add-invoice`, {
      state: {
        isAmend: true,
        id,
      },
    });
    setMenu(null);
  };

  const isDraftPrint = SOInvData?.invoice_status === 'Draft';
  const invType = SOInvData?.invoice_type;

  const isApprovePrint =
    SOInvData?.invoice_status === 'Approved' && (approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit);

  const isPayment =
    billing_draft_payment?.add &&
    SOInvData?.invoice_status === 'Approved' &&
    SOInvData?.cash_invoice_information?.pending_amount > 0;

  const isCreditNote = Number(SOInvData?.invoice_qty) > Number(SOInvData?.credit_note_qty) && invoice_credit_note?.add;
  const isCancelInv =
    SOInvData &&
    SOInvData?.invoice_status &&
    SOInvData?.invoice_status !== 'Draft' &&
    SOInvData?.invoice_status !== 'Cancelled';
  const isAmendInv = SOInvData && SOInvData?.invoice_status === 'Cancelled' && !amendTo?.id && !state?.isAmend;

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {invType === 'Cash' && (
          <CashInvPrintIcon
            isDraftPrint={isDraftPrint}
            isApprovePrint={isApprovePrint}
            id={SOInvData?.id}
            from="inside"
          />
        )}
        {invType === 'Cash Insurance' && (
          <InsuranceInvPrintIcon
            isDraftPrint={isDraftPrint}
            isApprovePrint={isApprovePrint}
            id={SOInvData?.id}
            from="inside"
          />
        )}
        {invType === 'Cash Credit' && (
          <CreditInvPrintIcon
            isDraftPrint={isDraftPrint}
            isApprovePrint={isApprovePrint}
            id={SOInvData?.id}
            from="inside"
          />
        )}

        {(isPayment || isCreditNote || isCancelInv) && (
          <IconButton onClick={(event) => setMenu(event.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        )}
        {menu && (
          <DropDown ddlist={[]} ddWidth="9.5rem" control={menu} setcontrol={setMenu}>
            {isPayment && <MenuItem onClick={() => handleMoveToPayment()}>Create Payment</MenuItem>}
            {isCreditNote && <MenuItem onClick={() => handleMoveToCreditNote()}>Create Credit Note</MenuItem>}
            {isCancelInv && (
              <CashInvoiceCancelModal
                selectedId={SOInvData?.id}
                billType="Cash"
                setMenu={setMenu}
                changeTab={setValue}
              />
            )}
            {/* {isAmendInv && <MenuItem onClick={() => handleInvAmend()}>Amend</MenuItem>} */}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default CashInvoiceActions;
