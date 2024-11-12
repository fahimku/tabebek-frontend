import { Box, IconButton, MenuItem, Stack } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { DraftPDF, GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/DraftPrint';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CashPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashPrint';
import CashDraft from 'src/features/billing-new/billing-prints/invoice-print/CashDraft';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import CashInvoiceCancelModal from './CashInvoiceCancelModal';
import InsuranceInvDraft from 'src/features/billing-new/billing-prints/invoice-print/InsuranceInvDraft';
import InsuranceInvApproved from 'src/features/billing-new/billing-prints/invoice-print/InsuranceInvApproved';

const CashInvoiceActions = ({ setValue }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment, invoice_credit_note } =
    roleHasPermissionList;
  // const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;
  const amendTo = SOInvData?.ahmed_to_information;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [openPrint, setOpenPrint] = useState(false);
  const [menu, setMenu] = useState(null);

  const handleDraftPreview = (selectedId) => {
    dispatch(DraftPDF(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
          setOpenPrint(true);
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
          setOpenPrint(true);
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
        {isDraftPrint && (
          <>
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleDraftPreview(SOInvData?.id)}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
            {openPrint && (
              <PrintComponent
                text={'ins Inv'}
                onPrintOpen={() => {
                  // setOpenPrint(false);
                }}
                child={<InsuranceInvDraft invoice={printAbleInvoice} printedName={userData?.name} />}
              />
            )}
          </>
        )}

        {isApprovePrint && (
          <>
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleApprovePreview(SOInvData?.id)}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
            {openPrint && (
              <PrintComponent
                text={'ins Inv'}
                onPrintOpen={() => {
                  // setOpenPrint(false);
                }}
                child={<InsuranceInvApproved invoice={printAbleInvoice} printedName={userData?.name} />}
              />
            )}
          </>
        )}
        {/* {isDraftPrint && (
          <>
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleDraftPreview(SOInvData?.id)}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
            {openPrint && (
              <PrintComponent
                text={'Visit summary'}
                onPrintOpen={() => {
                  // setOpenPrint(false);
                }}
                child={<CashDraft invoice={printAbleInvoice} />}
              />
            )}
          </>
        )} */}
        {/* {isApprovePrint && (
          <>
            {' '}
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleApprovePreview(SOInvData?.id)}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
            {openPrint && (
              <PrintComponent
                text={'Visit summary'}
                onPrintOpen={() => {
                  setOpenPrint(false);
                }}
                child={<CashPrint invoice={printAbleInvoice} printedName={userData?.name} />}
              />
            )}
          </>
        )} */}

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

// if (SOInvData?.invoice_status !== 'Approved' || invoice_print?.view || draft_invoice?.delete) {
// }
