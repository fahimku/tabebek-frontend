import * as React from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { useState } from 'react';
import { useCallback } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import PerformaPrint from 'src/features/billing/blocks/invoicesPrintFormates/PerformaPrint';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';

const PerformaTableAction = ({ row }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print } = roleHasPermissionList;
  // const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const handleOpenPreview = useCallback(() => {
    const body = {
      invoiceid: row?.id,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  }, []);

  // const handleView = () => {
  //   navigate(`/performa/update-performa/${row?.id}`, {
  //     state: {
  //       isView: true,
  //       invId: row?.id,
  //     },
  //   });
  // };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
        <PerformaPrint invoice={printAbleInvoice} printedName={userData?.name || ''} />
      </InvoiceToolbar>

      {/* <IconButton onClick={(event) => setAnchorEl(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton> */}

      {anchorEl && (
        <DropDown ddlist={[]} ddWidth="7rem" control={anchorEl} setcontrol={setAnchorEl}>
          {/* {row?.invoice_status !== 'Approved' && invoice_print?.view && (
            <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          )} */}
          {/* {row?.invoice_status !== 'Draft' && approve_invoice?.view && (
            <MenuItem onClick={() => handleView()}>View</MenuItem>
          )} */}
          {/* {row?.invoice_status !== 'Approved' && draft_invoice?.delete && (
            <DraftDeleteReasonModal serviceid={row?.id} fetchList={fetchList} />
          )} */}
        </DropDown>
      )}
    </Box>
  );
};
export default PerformaTableAction;
