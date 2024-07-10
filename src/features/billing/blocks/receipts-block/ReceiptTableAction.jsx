import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PrintReceipt } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ReceiptPrint from '../invoicesPrintFormates/ReceiptPrint';
import DropDown from 'src/components/ui/DropDown';
import ReceiptDeleteReasonModal from './ReceiptDeleteReasonModal';
import { useNavigate } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import PaymentCancelReasonModal from './PaymentCancelReasonModal';

const ReceiptTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_payment, billing_print_payment, billing_print_advance_payment } =
    roleHasPermissionList;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

  const handleOpenPreview = () => {
    dispatch(PrintReceipt(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleEdit = () => {
    if (row?.section === 'Service Order') {
      navigate(`/billing/receipts/service-order-payment/${row?.id}`);
    } else {
      navigate(`/billing/receipts/draft-receipt/${row?.id}`);
    }
  };

  const handleView = () => {
    if (row?.section === 'Service Order') {
      navigate(`/billing/receipts/service-order-payment/${row?.id}`, {
        state: {
          isView: true,
          id: row?.id,
        },
      });
    } else {
      navigate(`/billing/receipts/receipt/${row?.id}`);
    }
    // navigate(`/billing/receipts/draft-receipt/${row?.id}`, {
    //   state: {
    //     isInvoiceReceipt: false,
    //     isView: true,
    //     invId: row?.id,
    //   },
    // });
  };

  const handleAmend = () => {
    navigate(`/billing/receipts/service-order-payment`, {
      state: {
        id,
      },
    });
  };

  const printPermission = row?.create_advance_receipt
    ? billing_print_advance_payment?.view
    : billing_print_payment?.view;

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* row?.receipt_status !== 'Draft' && */}
        <PermissionsGate access={printPermission}>
          <InvoiceToolbar handleOpen={() => handleOpenPreview()}>
            <ReceiptPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
        </PermissionsGate>

        {/* <PermissionsGate access={billing_draft_payment?.edit || billing_draft_payment?.delete || billing_payment?.view}>
          <IconButton onClick={(event) => handleMenu(event)}>
            <MoreVertIcon />
          </IconButton>
        </PermissionsGate> */}

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {row?.receipt_status !== 'Approved' && billing_draft_payment?.edit && (
              <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            )}
            {row?.receipt_status === 'Draft' && billing_payment?.view && (
              <MenuItem onClick={() => handleView()}>View</MenuItem>
            )}
            {row?.receipt_status === 'Draft' && billing_payment?.view && (
              <MenuItem onClick={() => handleAmend()}>Amend</MenuItem>
            )}
            {row?.receipt_status !== 'Approved' && billing_draft_payment?.delete && (
              <ReceiptDeleteReasonModal isAdvance={row?.create_advance_receipt} row={row} fetchList={fetchList} />
            )}
            {row?.receipt_status !== 'Draft' && billing_draft_payment?.delete && (
              <PaymentCancelReasonModal row={row} fetchList={fetchList} />
            )}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default ReceiptTableAction;
