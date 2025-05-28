import { Box, IconButton, MenuItem, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CashInvoiceCancelModal from './CashInvoiceCancelModal';
import InsuranceInvPrintIcon from '../../invoice-print-actions/InsuranceInvPrintIcon';
import CreditInvPrintIcon from '../../invoice-print-actions/CreditInvPrintIcon';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import PerformaPrint from 'src/features/billing/blocks/invoicesPrintFormates/PerformaPrint';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { useDispatch } from 'react-redux';
import { SubmitInvoiceToZatca } from '../../config/InvoiceApi';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';

const CashInvoiceActions = ({ setValue }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, billing_draft_payment, invoice_credit_note } = roleHasPermissionList;
  // const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;
  const amendTo = SOInvData?.ahmed_to_information;

  const [menu, setMenu] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const handleOpenPreview = () => {
    const body = {
      invoiceid: SOInvData?.id,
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
    navigate(`/billing/credit-note/create-credit-note`, {
      state: {
        invId: SOInvData?.id,
      },
    });
    setMenu(null);
    // toast.info('Under Development');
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
  const invSec = SOInvData?.section;

  const isApprovePrint =
    SOInvData?.invoice_status === 'Approved' && (approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit);

  const isPayment =
    billing_draft_payment?.add &&
    SOInvData?.invoice_status === 'Approved' &&
    SOInvData?.cash_invoice_information?.pending_amount > 0;

  const isCreditNote =
    SOInvData &&
    SOInvData?.invoice_status &&
    SOInvData?.invoice_status !== 'Draft' &&
    SOInvData?.invoice_status !== 'Cancelled' &&
    SOInvData?.actual_type !== 'Credit';
  // SOInvData?.actual_type !== 'Insurance';

  //  Number(SOInvData?.invoice_qty) > Number(SOInvData?.credit_note_qty) && invoice_credit_note?.add; // need to discuss with bagicha sir for now i commented.
  const isCancelInv =
    SOInvData &&
    SOInvData?.invoice_status &&
    SOInvData?.invoice_status !== 'Draft' &&
    SOInvData?.invoice_status !== 'Cancelled' &&
    SOInvData?.zatca_status_info === 'Not Reported';
  const isAmendInv = SOInvData && SOInvData?.invoice_status === 'Cancelled' && !amendTo?.id && !state?.isAmend;
  const isShowZatca =
    SOInvData?.zatca_status_info === 'Not Reported' &&
    SOInvData?.invoice_status !== 'Draft' &&
    SOInvData?.invoice_status !== 'Cancelled';

  const handleSubmitToZatca = () => {
    const body = {
      invoice_id: SOInvData?.id,
    };
    dispatch(SubmitInvoiceToZatca(body))
      .unwrap()
      .then(({ data }) => {
        navigate(`/billing/invoices/view-invoice/${SOInvData?.id}`, {
          state: {
            isView: true,
            id: SOInvData?.id,
          },
        });
      });
  };

  const handleInvPrintLink = () => {
    if (isDraftPrint) {
      window.open(`${window.location.origin}/invoice/draft/${SOInvData?.hashId}`, '_blank');
    }
    if (isApprovePrint) {
      window.open(`${window.location.origin}/invoice/approved/${SOInvData?.hashId}`, '_blank');
    }
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {invSec !== 'Credit Note' ? (
          invType === 'Cash' ? (
            <>
              <IconButton
                onClick={() => handleInvPrintLink()}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </>
          ) : invType === 'Cash Insurance' && state?.section !== 'Proforma' ? (
            <InsuranceInvPrintIcon
              isDraftPrint={isDraftPrint}
              isApprovePrint={isApprovePrint}
              id={SOInvData?.id}
              from="inside"
            />
          ) : invType === 'Cash Insurance' && state?.section === 'Proforma' ? (
            <InvoiceToolbar handleOpen={() => handleOpenPreview(SOInvData?.id)}>
              <PerformaPrint invoice={printAbleInvoice} printedName={userData?.name || ''} />
            </InvoiceToolbar>
          ) : (
            invType === 'Cash Credit' && (
              <CreditInvPrintIcon
                isDraftPrint={isDraftPrint}
                isApprovePrint={isApprovePrint}
                id={SOInvData?.id}
                from="inside"
              />
            )
          )
        ) : (
          ''
        )}
        {isShowZatca ? (
          <Tooltip
            title={!SOInvData?.verify_status ? 'Please verify invoice before submitting to Zatca' : ''}
            disableHoverListener={SOInvData?.verify_status}
          >
            <span>
              <MuiSubmitBtn
                type="button"
                variant="contained"
                width="10rem"
                height="2rem"
                text="Submit to Zatca"
                disabled={!SOInvData?.verify_status}
                onClick={() => handleSubmitToZatca()}
              />
            </span>
          </Tooltip>
        ) : (
          ''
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
            {/* {SOInvData?.zatca_information === 'Not Reported' && (
              <MenuItem onClick={() => handleSubmitToZatca()}>
                <ListItemText>{t('Submit to ZATCA')}</ListItemText>
              </MenuItem>
            )} */}
            {/* {isAmendInv && <MenuItem onClick={() => handleInvAmend()}>Amend</MenuItem>} */}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default CashInvoiceActions;
