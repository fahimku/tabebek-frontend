import { Box, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DraftDeleteReasonModal from './DraftDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { checkInvoiceType } from './InvoiceTable';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import EditIcon from '@mui/icons-material/Edit';
import SendIcon from '@mui/icons-material/Send';
import {
  handleCashInvoiceStatus,
  handleCIAdvance,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { t } from 'i18next';
import InsuranceInvPrintIcon from 'src/features/billing-new/invoices/invoice-print-actions/InsuranceInvPrintIcon';
import CreditInvPrintIcon from 'src/features/billing-new/invoices/invoice-print-actions/CreditInvPrintIcon';
import CreditNotePrintIcon from 'src/features/billing-new/invoices/credit-note-print-actions/CreditNotePrintIcon';
import SalesCNPrintIcon from 'src/features/sales/pages/sales-invoice/sales-credit-note/sales-credit-note-print-actions/SalesCNPrintIcon';
import { SubmitInvoiceToZatca } from 'src/features/billing-new/invoices/config/InvoiceApi';
import { AlEtihadInvoicePrint } from '../../invoicesPrintFormates/AlEtihadInvoicePrint';
import { MedGulfInvoicePrint } from '../../invoicesPrintFormates/MedGulfInvoicePrint';
import { BupaInvoicePrint } from '../../invoicesPrintFormates/BupaInvoicePrint';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { TawuniyaInvoicePrint } from '../../invoicesPrintFormates/TawuniyaInvoicePrint';
import { findInsCompanyName } from 'src/utils/formatString';

const InvoiceTableListDropdown = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment, invoices_section } =
    roleHasPermissionList;
  const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;

  const isDraftPrint = row?.invoice_status === 'Draft';
  const invType = row?.invoice_type;
  const invSec = row?.section;
  const isApprovePrint =
    row?.invoice_status === 'Approved' && (approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit);
  const insCompanyName = findInsCompanyName(row?.insurance_company_information?.name || '');

  const [menu, setMenu] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);

  const handleNavigate = (row) => {
    if (row?.section === 'Credit Note') {
      navigate(`/billing/credit-note/update-credit-note/${row?.id}`);
    } else {
      dispatch(handleCIAdvance());
      dispatch(handleCashInvoiceStatus(false));
      // navigate(`/billing/invoices/update-invoice/${row?.id}`);
      // return;
      var move = '';
      if (invoices_section?.view && row?.invoice_status !== 'Draft') {
        var invType = row?.invoice_type;
        navigate(`/billing/invoices/view-invoice/${row?.id}`, {
          state: {
            isView: true,
            billType:
              invType === 'Cash'
                ? 'Cash'
                : invType === 'Cash Insurance' || invType === 'Insurance'
                  ? 'Insurance'
                  : invType === 'Cash Credit' || invType === 'Credit'
                    ? 'Credit'
                    : 'Cash',
          },
        });
      } else if (invoices_section?.edit) {
        // var move =
        //   row?.invoice_type === 'Cash' && row?.appointment_id
        //     ? `/invoice/cash-invoice/${row?.id}`
        //     : row?.invoice_type === 'Insurance'
        //     ? `/performa/update-simple-invoice/${row?.id}`
        //     : row?.invoice_type === 'Credit'
        //     ? `/performa/update-simple-invoice/${row?.id}`
        //     : row?.invoice_type === 'Cash Insurance'
        //     ? `/invoice/update-insurance-invoice/${row?.id}`
        //     : row?.invoice_type === 'Cash Credit'
        //     ? `/invoice/update-credit-invoice/${row?.id}`
        //     : ``;
        navigate(`/billing/invoices/update-invoice/${row?.id}`);
      }
      // if (!row?.appointment_id) {
      //   navigate(`/performa/update-simple-invoice/${row?.id}`, {
      //     state: {
      //       invoiceType: row?.invoice_type === 'Cash' ? 'Patient' : 'Customer',
      //     },
      //   });
      // } else {
      //   if (invoices_section?.view && row?.invoice_status !== 'Draft') {
      //     navigate(`/invoices/view-invoice/${row?.id}`, {
      //       state: {
      //         isView: true,
      //       },
      //     });
      //   } else if (invoices_section?.edit) {
      //     var move =
      //       row?.invoice_type === 'Cash' && row?.appointment_id
      //         ? `/invoice/cash-invoice/${row?.id}`
      //         : row?.invoice_type === 'Insurance'
      //         ? `/performa/update-simple-invoice/${row?.id}`
      //         : row?.invoice_type === 'Credit'
      //         ? `/performa/update-simple-invoice/${row?.id}`
      //         : row?.invoice_type === 'Cash Insurance'
      //         ? `/invoice/update-insurance-invoice/${row?.id}`
      //         : row?.invoice_type === 'Cash Credit'
      //         ? `/invoice/update-credit-invoice/${row?.id}`
      //         : ``;
      //     navigate(move);
      //   }
      // }
    }
  };
  const handleEdit = () => {
    var move = `/billing/invoices/update-invoice/${row?.id}`;
    if (!row?.appointment_id) {
      navigate(`/performa/update-simple-invoice/${row?.id}`, {
        state: {
          invoiceType: 'Customer',
        },
      });
    } else {
      navigate(move);
      // var move =
      //   row?.invoice_type === 'Cash' && row?.appointment_id
      //     ? `/invoice/update-cash-invoice/${row?.id}`
      //     : row?.invoice_type === 'Insurance'
      //       ? `/performa/update-simple-invoice/${row?.id}`
      //       : row?.invoice_type === 'Credit'
      //         ? `/performa/update-simple-invoice/${row?.id}`
      //         : row?.invoice_type === 'Cash Insurance'
      //           ? `/invoice/update-insurance-invoice/${row?.id}`
      //           : row?.invoice_type === 'Cash Credit'
      //             ? `/invoice/update-credit-invoice/${row?.id}`
      //             : ``;
      // navigate(move);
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

  const handleSubmitToZatca = () => {
    const body = {
      invoice_id: row?.id,
    };
    dispatch(SubmitInvoiceToZatca(body)).then(() => {
      fetchList(0, 10);
    });
  };

  const handleWhatsappLink = () => {
    const pPhone = row?.patient_information?.phone || '966565625980';
    const printLink = `${window.location.origin}/invoice/${row?.hashId}`;
    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(printLink)}`);
  };

  const handleInvPrintLink = () => {
    if (isDraftPrint) {
      window.open(`${window.location.origin}/invoice/draft/${row?.hashId}`, '_blank');
    }
    if (isApprovePrint) {
      window.open(`${window.location.origin}/invoice/approved/${row?.hashId}`, '_blank');
    }
  };

  const handleOpenPreview = () => {
    const body = {
      invoiceid: row?.id,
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
        <IconButton onClick={(event) => handleMenu(event)}>
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {row?.invoice_status !== 'Approved' && invoice_print?.view && row?.section !== 'Tax Invoice' && (
              <MenuItem onClick={() => handleNavigate(row)}>
                <ListItemIcon>
                  <EditIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('edit')}</ListItemText>
              </MenuItem>
            )}
            {row?.invoice_status !== 'Draft' && approve_invoice?.view && row?.section !== 'Tax Invoice' && (
              <MenuItem onClick={() => handleView()}>
                <ListItemIcon>
                  <RemoveRedEyeIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('view')}</ListItemText>
              </MenuItem>
            )}
            {invSec === 'Credit Note' && row?.patient_id && (
              <CreditNotePrintIcon
                isDraftPrint={isDraftPrint}
                isApprovePrint={isApprovePrint}
                id={row?.id}
                from="list"
              />
            )}
            {invSec === 'Credit Note' && !row?.patient_id && (
              <SalesCNPrintIcon isDraftPrint={isDraftPrint} isApprovePrint={isApprovePrint} id={row?.id} from="list" />
            )}
            {invType === 'Cash' && invSec !== 'Credit Note' && (
              <MenuItem onClick={() => handleInvPrintLink()}>
                <ListItemIcon>
                  <SendIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('Print')}</ListItemText>
              </MenuItem>
            )}
            {(invType === 'Cash Insurance' || invType === 'Insurance') &&
              invSec !== 'Credit Note' &&
              (insCompanyName === 'etihad' && row?.section === 'Tax Invoice' ? (
                <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
                  <AlEtihadInvoicePrint invoice={printAbleInvoice} />
                </InvoiceToolbar>
              ) : insCompanyName === 'medgulf' && row?.section === 'Tax Invoice' ? (
                <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
                  <MedGulfInvoicePrint invoice={printAbleInvoice} />
                </InvoiceToolbar>
              ) : insCompanyName === 'bupa' && row?.section === 'Tax Invoice' ? (
                <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
                  <BupaInvoicePrint invoice={printAbleInvoice} />
                </InvoiceToolbar>
              ) : insCompanyName === 'tawuniya' && row?.section === 'Tax Invoice' ? (
                <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
                  <TawuniyaInvoicePrint invoice={printAbleInvoice} />
                </InvoiceToolbar>
              ) : (
                <InsuranceInvPrintIcon
                  isDraftPrint={isDraftPrint}
                  isApprovePrint={isApprovePrint}
                  id={row?.id}
                  from="list"
                />
              ))}
            {invType === 'Cash Credit' && invSec !== 'Credit Note' && (
              <CreditInvPrintIcon
                isDraftPrint={isDraftPrint}
                isApprovePrint={isApprovePrint}
                id={row?.id}
                from="list"
              />
            )}
            {row?.invoice_status !== 'Draft' && approve_invoice?.view && row?.section !== 'Tax Invoice' && (
              <MenuItem onClick={() => handleWhatsappLink()}>
                <ListItemIcon>
                  <SendIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{t('whatsapp')}</ListItemText>
              </MenuItem>
            )}
            {row?.invoice_status === 'Draft' && draft_invoice?.delete && (
              <DraftDeleteReasonModal
                billType={checkInvoiceType(row)}
                serviceid={row?.id}
                fetchList={fetchList}
                row={row}
              />
            )}
            {row?.zatca_information === 'Not Reported' &&
              row?.invoice_status !== 'Draft' &&
              row?.section !== 'Tax Invoice' && (
                <MenuItem onClick={() => handleSubmitToZatca()}>
                  <ListItemIcon>
                    <RemoveRedEyeIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>{t('Submit to ZATCA')}</ListItemText>
                </MenuItem>
              )}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default InvoiceTableListDropdown;

{
  /* {isCash(row?.invoice_type) && statusColor(row)?.statusType === 'Unpaid' && (
          <CreditCompanyModal selectedId={row?.id} fetchList={fetchList} />
        )} */
}

{
  /* {userData?.id === 22050 && <CreditCompanyModal selectedId={row?.id} fetchList={fetchList} />}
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
        )} */
}
