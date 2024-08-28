import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import SOPaymentCancelModal from './SOPaymentCancelModal';

const SOPaymentHeaderDropdown = ({ watch,tableData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  //   const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const amendTo = singleSOPaymentObj?.ahmed_to_information || null;

  const [menu, setMenu] = useState(null);

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleAmend = () => {
    navigate('/billing/receipts/simple-payment', {
      state: {
        isAmend: true,
        type: watch('payment_type'),
        id,
      },
    });

    setMenu(null);
  };

  const isCancelRct = singleSOPaymentObj?.receipt_status === 'Approved' && !state?.isAmend;
  const isAmendRct = singleSOPaymentObj?.receipt_status === 'Cancelled' && !amendTo?.id && !state?.isAmend;

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <PermissionsGate access={isCancelRct || isAmendRct}>
          <IconButton onClick={(event) => handleMenu(event)}>
            <MoreVertIcon />
          </IconButton>
        </PermissionsGate>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {isAmendRct && <MenuItem onClick={() => handleAmend()}>Amend</MenuItem>}
            {isCancelRct && <SOPaymentCancelModal watch={watch}tableData={tableData} />}
          </DropDown>
        )}
      </Box>
    </>
  );
};
export default SOPaymentHeaderDropdown;
