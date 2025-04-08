import * as React from 'react';
import { Box, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { useState } from 'react';
import { useCallback } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import { LocalPrintshopTwoTone, MoreVert, RemoveRedEye } from '@mui/icons-material';
import PrintComponent from 'src/components/ui/PrintComponent';
import Loading from 'src/components/Loading';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import PerformaPrint from 'src/features/billing/blocks/invoicesPrintFormates/PerformaPrint';
import { t } from 'i18next';
const PerformaTableAction = ({ row }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print } = roleHasPermissionList;
  // const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;
  const { userData } = useSelector((state) => state.AuthSlice);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [openPrint, setOpenPrint] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleOpenPreview = useCallback(() => {
    setLoading(true)
    const body = {
      invoiceid: row?.id,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTimeout(() => {
            setPrintAbleInvoice(data?.data);
            setOpenPrint(true);
            setLoading(false)
          }, 1000)
        } else {
          setLoading(false);
        }
      });
  }, []);

  const handleView = () => {
    if (row?.invoice_status !== 'Draft') {
      var invType = row?.invoice_type;
      navigate(`/billing/invoices/view-invoice/${row?.id}`, {
        state: {
          isView: true,
          section: 'Proforma',
          billType:
            invType === 'Cash'
              ? 'Cash'
              : invType === 'Cash Insurance' || invType === 'Insurance' || invType === 'Insurance Performa'
                ? 'Insurance'
                : invType === 'Cash Credit' || invType === 'Credit'
                  ? 'Credit'
                  : 'Cash',
        },
      });
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
        <PerformaPrint invoice={printAbleInvoice} />
      </InvoiceToolbar> */}

      <IconButton onClick={(event) => setAnchorEl(event.currentTarget)}>
        <MoreVert />
      </IconButton>

      {anchorEl && (
        <DropDown ddlist={[]} ddWidth="7rem" control={anchorEl} setcontrol={setAnchorEl}>
          {/* {row?.invoice_status !== 'Approved' && invoice_print?.view && (
            <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          )} */}
          {row?.invoice_status !== 'Draft' && approve_invoice?.view && (
            <MenuItem onClick={() => handleView()}>
              <ListItemIcon>
                <RemoveRedEye />
              </ListItemIcon>
              <ListItemText>
                View
              </ListItemText>
            </MenuItem>
          )}
          <MenuItem onClick={() => handleOpenPreview(row?.id)}>
            <ListItemIcon>
              <LocalPrintshopTwoTone fontSize="small" />
            </ListItemIcon>
            <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
          </MenuItem>
          {/* {row?.invoice_status !== 'Approved' && draft_invoice?.delete && (
            <DraftDeleteReasonModal serviceid={row?.id} fetchList={fetchList} />
          )} */}
        </DropDown>
      )}
      {printAbleInvoice && openPrint && (
        <PrintComponent
          text={'Performa Print'}
          onPrintOpen={() => {
            setOpenPrint(false);
            setPrintAbleInvoice(null);
          }}
          child={<PerformaPrint invoice={printAbleInvoice} printedName={userData?.name} />}
        />
      )}
    </Box>
  );
};
export default PerformaTableAction;
