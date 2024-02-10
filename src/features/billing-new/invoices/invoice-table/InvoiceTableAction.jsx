import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { DraftPDF, GenerateInvoicePdf, ViewPerformaTaxInvoice } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/DraftPrint';
import CreditCompanyModal from './CreditCompanyModal';
import DraftDeleteReasonModal from './DraftDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { checkInvoiceType } from '.';
import InsurancePrint from 'src/features/billing/blocks/invoicesPrintFormates/InsurancePrint';
import CreditPrint from 'src/features/billing/blocks/invoicesPrintFormates/CreditPrint';
import CashInsurancePrint from 'src/features/billing/blocks/invoicesPrintFormates/CashInsurancePrint';
import CashCreditPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashCreditPrint';
import CashPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashPrint';

const InvoiceTableAction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment } = roleHasPermissionList;
  const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

  const handleOpenPreview = (selectedId) => {
    const body = {
      invoiceid: id,
      apiType:
        SOInvData?.invoice_type === 'Insurance' || SOInvData?.invoice_type === 'Credit'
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

  const handleDraftPreview = useCallback((selectedId) => {
    if (SOInvData?.invoice_type === 'Insurance' || SOInvData?.invoice_type === 'Credit') {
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

  const handleMenu = (event) => {
    if (SOInvData?.invoice_status !== 'Approved' || invoice_print?.view || draft_invoice?.delete) {
      setMenu(event.currentTarget);
    }
  };

  const handleMoveToPayment = () => {
    console.log(SOInvData);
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

  const isPayment = SOInvData?.invoice_status !== 'Draft' && SOInvData?.paid_status !== 'Paid';
  const isCreditNote =
    Number(SOInvData?.invoice_qty) > Number(SOInvData?.credit_note_qty) && billing_draft_payment?.add;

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
        {userData?.id === 22050 && <CreditCompanyModal selectedId={SOInvData?.id} />}
        {SOInvData?.invoice_status !== 'Draft' && isEdit ? (
          <InvoiceToolbar handleOpen={() => handleOpenPreview(SOInvData?.id)}>
            {SOInvData?.invoice_type === 'Insurance' ? (
              <InsurancePrint invoice={printAbleInvoice} type="no" />
            ) : SOInvData?.invoice_type === 'Credit' ? (
              <CreditPrint invoice={printAbleInvoice} type="no" />
            ) : SOInvData?.invoice_type === 'Cash Insurance' ? (
              <CashInsurancePrint invoice={printAbleInvoice} />
            ) : SOInvData?.invoice_type === 'Cash Credit' ? (
              <CashCreditPrint invoice={printAbleInvoice} />
            ) : (
              <CashPrint invoice={printAbleInvoice} />
            )}
          </InvoiceToolbar>
        ) : SOInvData?.invoice_type !== 'Insurance' && SOInvData?.invoice_type !== 'Credit' ? (
          <InvoiceToolbar handleOpen={() => handleDraftPreview(SOInvData?.id)}>
            <DraftPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
        ) : (
          <Box padding="1rem"></Box>
        )}
        {(isPayment || isCreditNote) && (
          <IconButton onClick={(event) => handleMenu(event)}>
            <MoreVertIcon />
          </IconButton>
        )}
        {menu && (
          <DropDown ddlist={[]} ddWidth="9.5rem" control={menu} setcontrol={setMenu}>
            {/* {SOInvData?.invoice_status === 'Draft' && draft_invoice?.delete && (
              <DraftDeleteReasonModal billType={checkInvoiceType(SOInvData)} serviceid={SOInvData?.id} />
            )} */}
            {isPayment && billing_draft_payment?.add && (
              <MenuItem onClick={() => handleMoveToPayment()}>Create Payment</MenuItem>
            )}
            {isCreditNote && <MenuItem onClick={() => handleMoveToCreditNote()}>Create Credit Note</MenuItem>}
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
