import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DraftPDF, GenerateInvoicePdf, ViewPerformaTaxInvoice } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import CashPrint from '../../invoicesPrintFormates/CashPrint';
import DraftPrint from '../../invoicesPrintFormates/DraftPrint';
import CreditCompanyModal from './CreditCompanyModal';
import DraftDeleteReasonModal from './DraftDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { checkInvoiceType } from './InvoiceTable';
import InsurancePrint from '../../invoicesPrintFormates/InsurancePrint';
import CreditPrint from '../../invoicesPrintFormates/CreditPrint';
import CashInsurancePrint from '../../invoicesPrintFormates/CashInsurancePrint';
import CashCreditPrint from '../../invoicesPrintFormates/CashCreditPrint';
import CashDraft from 'src/features/billing-new/billing-prints/invoice-print/CashDraft';

const InvoiceTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment } = roleHasPermissionList;
  const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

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

  const handleDraftPreview = useCallback((selectedId) => {
    if (row?.invoice_type === 'Insurance' || row?.invoice_type === 'Credit') {
      dispatch(ViewPerformaTaxInvoice(selectedId))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPrintAbleInvoice(data?.data);
          }
        });
    } else {
      dispatch(DraftPDF(selectedId))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPrintAbleInvoice(data?.data);
          }
        });
    }
  }, []);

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
    navigate(`/billing/invoices/view-invoice/${row?.id}`);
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
        {userData?.id === 22050 && <CreditCompanyModal selectedId={row?.id} fetchList={fetchList} />}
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
        )}
        <IconButton onClick={(event) => handleMenu(event)}>
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {row?.invoice_status !== 'Approved' && invoice_print?.view && (
              <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            )}
            {row?.invoice_status !== 'Draft' && approve_invoice?.view && (
              <MenuItem onClick={() => handleView()}>View</MenuItem>
            )}
            {row?.invoice_status !== 'Approved' && draft_invoice?.delete && (
              <DraftDeleteReasonModal billType={checkInvoiceType(row)} serviceid={row?.id} fetchList={fetchList} />
            )}
            {row?.invoice_status !== 'Draft' && row?.paid_status !== 'Paid' && billing_draft_payment?.add && (
              <MenuItem onClick={() => handleMoveToReceipt()}>Receipt</MenuItem>
            )}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default InvoiceTableAction;

// {row?.invoice_type === 'Insurance' ? (
//   <InsurancePrint invoice={printAbleInvoice} type="draft" />
// ) : row?.invoice_type === 'Credit' ? (
//   <CreditPrint invoice={printAbleInvoice} type="draft" />
// ) : (
//   <DraftPrint invoice={printAbleInvoice} />
// )}

{
  /* <Box>
{row?.invoice_status !== 'Approved' && invoice_print ? (
  <IconButton
    onClick={() => {
      var move =
        row?.invoice_type === 'Cash'
          ? `/invoice/update-cash-invoice/${row?.id}`
          : row?.invoice_type === 'Insurance'
          ? `/invoice/update-insurance-invoice/${row?.id}`
          : row?.invoice_type === 'Credit'
          ? `/invoice/update-credit-invoice/${row?.id}`
          : row?.invoice_type === 'Cash Insurance'
          ? `/invoice/update-insurance-invoice/${row?.id}`
          : row?.invoice_type === 'Cash Credit'
          ? `/invoice/update-credit-invoice/${row?.id}`
          : `/invoice/update-insurance-invoice/${row?.id}`;
      navigate(move);
    }}
    sx={{
      ':hover': {
        color: (t) => t.palette.primary.main,
      },
    }}
  >
    <BorderColorIcon />
  </IconButton>
) : (
  ''
)}
</Box> */
}

// import React, { useState } from 'react';
// import Menu from '@mui/material/Menu';
// import MenuItem from '@mui/material/MenuItem';
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import { Box, IconButton } from '@mui/material';
// import { Link, useNavigate } from 'react-router-dom';
// import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
// import PerformaPrint from '../../invoicesPrintFormates/PerformaPrint';

// const InvoiceTableAction = ({ row }) => {
//   const navigate = useNavigate();
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [printAbleInvoice, setPrintAbleInvoice] = useState({});

//   const open = Boolean(anchorEl);

//   const handleClick = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   return (
//     <div>
//       <IconButton
//         id="basic-button"
//         aria-controls={open ? 'basic-menu' : undefined}
//         aria-haspopup="true"
//         aria-expanded={open ? 'true' : undefined}
//         onClick={handleClick}
//       >
//         <MoreVertIcon />
//       </IconButton>
//       <Box>
//         <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
//           <PerformaPrint invoice={printAbleInvoice} />
//         </InvoiceToolbar>
//         {row?.invoice_status !== 'Approved' && (
//           <Link
//             to={
//               row?.invoice_type === 'Cash'
//                 ? `/invoice/update-cash-invoice/${row?.id}`
//                 : row?.invoice_type === 'Insurance'
//                 ? `/invoice/update-insurance-invoice/${row?.id}`
//                 : row?.invoice_type === 'Credit'
//                 ? `/invoice/update-credit-invoice/${row?.id}`
//                 : row?.invoice_type === 'Cash Insurance'
//                 ? `/invoice/update-insurance-invoice/${row?.id}`
//                 : row?.invoice_type === 'Cash Credit'
//                 ? `/invoice/update-credit-invoice/${row?.id}`
//                 : `/invoice/update-insurance-invoice/${row?.id}`
//             }
//           >
//             Edit
//           </Link>
//         )}
//       </Box>
//       <Menu
//         id="basic-menu"
//         anchorEl={anchorEl}
//         open={open}
//         onClose={handleClose}
//         MenuListProps={{
//           'aria-labelledby': 'basic-button',
//         }}
//       >
//         {row?.invoice_status !== 'Approved' && (
//           <MenuItem
//             component={Link}
//             to={
//               row?.invoice_type === 'Cash'
//                 ? `/invoice/update-cash-invoice/${row?.id}`
//                 : row?.invoice_type === 'Insurance'
//                 ? `/invoice/update-insurance-invoice/${row?.id}`
//                 : row?.invoice_type === 'Credit'
//                 ? `/invoice/update-credit-invoice/${row?.id}`
//                 : row?.invoice_type === 'Cash Insurance'
//                 ? `/invoice/update-insurance-invoice/${row?.id}`
//                 : row?.invoice_type === 'Cash Credit'
//                 ? `/invoice/update-credit-invoice/${row?.id}`
//                 : `/invoice/update-insurance-invoice/${row?.id}`
//             }
//           >
//             Edit
//           </MenuItem>
//         )}
//       </Menu>
//     </div>
//   );
// };
// export default InvoiceTableAction;
