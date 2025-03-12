import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import DraftDeleteReasonModal from './DraftDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { GetPatientSettings } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';

const PatientFilesAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { approve_invoice, draft_invoice, invoice_print, billing_draft_payment } = roleHasPermissionList;
  const isEdit = approve_invoice?.add || approve_invoice?.edit || draft_invoice?.edit;

  // const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [menu, setMenu] = useState(null);

  const handleEdit = () => {
    navigate(`update/${row?.id}`);
    dispatch(GetPatientSettings({ keyword: "required_fields" }))
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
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
          row?.invoice_status !== 'Approved' && invoice_print?.view && !row?.merge_file_status && (
            <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
              <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
              {/* {row?.invoice_status !== 'Approved' && draft_invoice?.delete && (
                <DraftDeleteReasonModal billType={checkInvoiceType(row)} serviceid={row?.id} fetchList={fetchList} />
                )} */}
            </DropDown>
          )
        )}
      </Box>
    </>
  );
};
export default PatientFilesAction;
