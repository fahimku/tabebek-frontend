import { Box, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DraftPDF, GenerateInvoicePdf, ViewPerformaTaxInvoice } from 'src/features/billing/config/BillingApi';

import CashPrint from '../../invoicesPrintFormates/CashPrint';

import DraftDeleteReasonModal from './DraftDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { checkInvoiceType } from './InvoiceTable';
import CashDraft from 'src/features/billing-new/billing-prints/invoice-print/CashDraft';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';

import EditIcon from '@mui/icons-material/Edit';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import {
  handleCashInvoiceStatus,
  handleCIAdvance,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import PrintComponent from 'src/components/ui/PrintComponent';
import { t } from 'i18next';
import { pdf, Text, Document, Page } from '@react-pdf/renderer';

const InvoiceTableActionNew = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment, invoices_section } =
    roleHasPermissionList;
  const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;

  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [menu, setMenu] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleOpenPreview = useCallback((selectedId) => {
    const body = {
      invoiceid: selectedId,
      apiType:
        row?.invoice_type === 'Insurance' || row?.invoice_type === 'Credit'
          ? 'print-insurance-credit-invoice'
          : 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  }, []);

  // const handleDraftPreview = useCallback((selectedId) => {
  //   if (row?.invoice_type === 'Insurance' || row?.invoice_type === 'Credit') {
  //     dispatch(ViewPerformaTaxInvoice(selectedId))
  //       .unwrap()
  //       .then(({ data }) => {
  //         if (data?.success) {
  //           setPrintAbleInvoice(data?.data);
  //         }
  //       });
  //   } else {
  //     dispatch(DraftPDF(selectedId))
  //       .unwrap()
  //       .then(({ data }) => {
  //         if (data?.success) {
  //           setPrintAbleInvoice(data?.data);
  //         }
  //       });
  //   }
  // }, []);

  const handleEdit = () => {
    var move = '';
    if (!row?.appointment_id) {
      navigate(`/performa/update-simple-invoice/${row?.id}`, {
        state: {
          invoiceType: row?.invoice_type === 'Cash' ? 'Patient' : 'Customer',
        },
      });
    } else {
      var move =
        row?.invoice_type === 'Cash' && row?.appointment_id
          ? `/invoice/update-cash-invoice/${row?.id}`
          : row?.invoice_type === 'Insurance'
            ? `/performa/update-simple-invoice/${row?.id}`
            : row?.invoice_type === 'Credit'
              ? `/performa/update-simple-invoice/${row?.id}`
              : row?.invoice_type === 'Cash Insurance'
                ? `/invoice/update-insurance-invoice/${row?.id}`
                : row?.invoice_type === 'Cash Credit'
                  ? `/invoice/update-credit-invoice/${row?.id}`
                  : ``;
      navigate(move);
    }
  };

  const handleMenu = (event) => {
    if (row?.invoice_status !== 'Approved' || invoice_print?.view || draft_invoice?.delete) {
      setMenu(event.currentTarget);
    }
  };

  const handleView = () => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    if (invoices_section?.view && row?.invoice_status !== 'Draft') {
      navigate(`/billing/invoices/view-invoice/${row?.id}`, {
        state: {
          isView: true,
        },
      });
    } else if (invoices_section?.edit) {
    }
  };

  const handleMoveToReceipt = () => {
    navigate('/billing/receipts/create-receipts', {
      state: {
        isInvoiceReceipt: true,
        invId: row?.id,
      },
    });
    setMenu(null);
  };
  const isDraftPrint = row && row.invoice_status === 'Draft';

  const isApprovePrint =
    row &&
    row.invoice_status === 'Approved' &&
    approve_invoice &&
    (approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit);

  const handleDraftPreview = (selectedId) => {
    dispatch(DraftPDF(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data && data.success) {
          setPrintAbleInvoice(data && data.data);
          setOpenPrint(true);
          setMenu(null);
        }
      });
  };

  const handleApprovePreview = (id) => {
    const body = {
      invoiceid: id,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data && data.data);
          setOpenPrint(true);
          setMenu(null);
        }
      });
  };
  const handleWhatsappLink = () => {
    const pPhone = row?.patient_information?.phone || '966565625980';
    const printLink = `${window.location.origin}/invoice/${row?.id}`;
    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(printLink)}`);
  };

  const generatePdf = async (document) => {
    try {
      const instance = pdf(document);
      const blob = await instance.toBlob();
      // Create a URL for the Blob and open it in a new window
      const url = URL.createObjectURL(blob);
      // const newWindow = window.open();
      // newWindow.location.href = url;
      console.log({ url });
      window.open(url);
      // Do something with the blob, like opening or downloading it
    } catch (error) {
      console.error('Error generating PDF:', error);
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
        {/* {isCash(row?.invoice_type) && statusColor(row)?.statusType === 'Unpaid' && (
          <CreditCompanyModal selectedId={row?.id} fetchList={fetchList} />
        )} */}

        {/* {userData?.id === 22050 && <CreditCompanyModal selectedId={row?.id} fetchList={fetchList} />}
        {row?.invoice_status !== 'Draft' && isEdit ? (
          <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
            {row?.invoice_type === 'Insurance' ? (
              <InsurancePrint invoice={printAbleInvoice} type="no" />
            ) : row?.invoice_type === 'Credit' ? (
              <CreditPrint invoice={printAbleInvoice} type="no" />
            ) : row?.invoice_type === 'Cash Insurance' ? (
              <CashInsurancePrint invoice={printAbleInvoice} />
            ) : row?.invoice_type === 'Cash Credit' ? (
              <CashCreditPrint invoice={printAbleInvoice} />
            ) : (
              <CashPrint invoice={printAbleInvoice} />
            )}
          </InvoiceToolbar>
        ) : row?.invoice_type !== 'Insurance' && row?.invoice_type !== 'Credit' ? (
          <InvoiceToolbar handleOpen={() => handleDraftPreview(row?.id)}>
            <CashDraft invoice={printAbleInvoice} />
          </InvoiceToolbar>
        ) : (
          <Box padding="1rem"></Box>
        )} */}
        <IconButton onClick={(event) => handleMenu(event)}>
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {row?.invoice_status !== 'Approved' && invoice_print?.view && (
              <MenuItem onClick={() => handleEdit()}>
                <ListItemIcon>
                  <EditIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('edit')}</ListItemText>
              </MenuItem>
            )}
            {row && row.invoice_status !== 'Draft' && approve_invoice.view && (
              <MenuItem onClick={() => handleView()}>
                <ListItemIcon>
                  <RemoveRedEyeIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('view')}</ListItemText>
              </MenuItem>
            )}

            <MenuItem
              onClick={() => {
                isDraftPrint && handleDraftPreview(row?.id);
                isApprovePrint && handleApprovePreview(row?.id);
              }}
            >
              <ListItemIcon>
                <PrintIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText> {t('print')}</ListItemText>
            </MenuItem>

            {row?.invoice_status !== 'Draft' && approve_invoice?.view && (
              <MenuItem disabled onClick={() => handleWhatsappLink()}>
                <ListItemIcon>
                  <SendIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('whatsapp')}</ListItemText>
              </MenuItem>
            )}
            {row?.invoice_status !== 'Approved' && draft_invoice?.delete && (
              <DraftDeleteReasonModal billType={checkInvoiceType(row)} serviceid={row?.id} fetchList={fetchList} />
            )}
            {/* {row?.invoice_status !== 'Draft' && row?.paid_status !== 'Paid' && billing_draft_payment?.add && (
              <MenuItem onClick={() => handleMoveToReceipt()}>
                <IconButton sx={{ height: '.75rem', width: '.75rem', ml: 0.51, mr: 1 }}>
                  <ReceiptLongIcon />
                </IconButton>
                Receipt
              </MenuItem>
            )} */}
          </DropDown>
        )}
      </Box>

      {
        openPrint &&
          generatePdf(
            <Document>
              <Page>
                <Text>Simple Test PDF</Text>
              </Page>
            </Document>
          )
        // <PrintComponent
        //   text={t('')}
        //   onPrintOpen={() => {
        //     setOpenPrint(false);
        //   }}
        //   child={
        //     isDraftPrint ? (
        //       <CashDraft invoice={printAbleInvoice} printedName={userData?.name || ''} />
        //     ) : (
        //       <CashPrint invoice={printAbleInvoice} printedName={userData?.name || ''} />
        //     )
        //   }
        // />
      }
      {/* {isApprovePrint && (
        <>
          {openPrint && (
            <PrintComponent
              text={''}
              onPrintOpen={() => {
                setOpenPrint(false);
              }}
              child={<CashPrint invoice={printAbleInvoice} />}
            />
          )}
        </>
      )} */}
    </>
  );
};
export default InvoiceTableActionNew;
