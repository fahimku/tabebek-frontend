import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PrintCreditNote } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CreditNotePrint from '../invoicesPrintFormates/CreditNotePrint';
import CreditNoteDeleteReasonModal from './CreditNoteDeleteReasonModal';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import EditIcon from '@mui/icons-material/Edit';
import PrintIcon from '@mui/icons-material/Print';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import SendIcon from '@mui/icons-material/Send';

const CreditNoteTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_credit_note_draft, billing_credit_note, billing_credit_note_print } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [printAbleCreditNote, setPrintAbleCreditNote] = useState({});
  const [menu, setMenu] = useState(null);

  const handleOpenPreview = () => {
    dispatch(PrintCreditNote(row?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        // console.log(data);
        setPrintAbleCreditNote(data);
      });
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleEdit = () => {
    navigate(`/billing/credit-note/update-credit-note/${row?.id}`);
  };

  const handleView = () => {
    navigate(`/billing/credit-note/update-credit-note/${row?.id}`, {
      state: {
        isInvoiceCreditNote: false,
        isView: true,
        invId: row?.id,
      },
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
        {/* {billing_credit_note_print?.view && (
          <InvoiceToolbar handleOpen={() => handleOpenPreview()}>
            <CreditNotePrint invoice={printAbleCreditNote} status={row?.credit_note_status} />
          </InvoiceToolbar>
        )} */}

        <PermissionsGate
          access={billing_credit_note_draft?.edit || billing_credit_note_draft?.delete || billing_credit_note?.view}
        >
          <IconButton onClick={(event) => handleMenu(event)}>
            <MoreVertIcon />
          </IconButton>
        </PermissionsGate>

        {/* {row?.credit_note_status !== 'Approved' &&
          (billing_credit_note_draft?.edit || billing_credit_note_draft?.delete) && (
            <IconButton onClick={(event) => handleMenu(event)}>
              <MoreVertIcon />
            </IconButton>
          )} */}

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {row?.credit_note_status !== 'Approved' && billing_credit_note_draft?.edit && (
              <MenuItem onClick={() => handleEdit()}>
                {' '}
                <IconButton sx={{ height: '.75rem', width: '.75rem', mr: 1 }}>
                  <EditIcon />
                </IconButton>{' '}
                Edit
              </MenuItem>
            )}
            <MenuItem>
              {' '}
              <IconButton sx={{ height: '.75rem', width: '.75rem', ml: 0.5, mr: 1 }}>
                <PrintIcon />
              </IconButton>
              Print
            </MenuItem>
            {billing_credit_note?.view && (
              <MenuItem onClick={() => handleView()}>
                <IconButton sx={{ height: '.75rem', width: '.75rem', ml: 0.5, mr: 1 }}>
                  <RemoveRedEyeIcon />
                </IconButton>{' '}
                View
              </MenuItem>
            )}
            {row?.credit_note_status !== 'Draft' && (
              <MenuItem>
                <IconButton sx={{ height: '.75rem', width: '.75rem', ml: 0.5, mr: 1 }}>
                  <SendIcon />
                </IconButton>
                WhatsApp{' '}
              </MenuItem>
            )}

            {row?.credit_note_status !== 'Approved' && billing_credit_note_draft?.delete && (
              <CreditNoteDeleteReasonModal serviceid={row?.id} fetchList={fetchList} />
            )}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default CreditNoteTableAction;
