import * as React from 'react';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { StyledMenu } from 'src/services/shared/sharedStyle';

const ViewInvoiceMenu = ({ viewInvObj }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment } = roleHasPermissionList;

  // console.log(viewInvObj)

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMoveToReceipt = () => {
    navigate('/billing/receipts/create-receipts', {
      state: {
        isInvoiceReceipt: true,
        invId: id,
      },
    });
    setAnchorEl(null);
  };

  const handleMoveToCreditNote = () => {
    navigate(`/billing/credit-note/update-credit-note`, {
      state: {
        isInvoiceCredit: true,
        invId: id,
        invPatient: viewInvObj,
      },
    });
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        id="demo-customized-button"
        aria-controls={open ? 'demo-customized-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        variant="contained"
        disableElevation
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
      >
        Create
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          'aria-labelledby': 'demo-customized-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {billing_draft_payment?.add && viewInvObj?.paid_status !== 'Paid' && (
          <MenuItem onClick={handleMoveToReceipt} disableRipple>
            <AddIcon />
            Receipt
          </MenuItem>
        )}
        {/* <MenuItem onClick={handleMoveToCreditNote} disableRipple>
          <AddIcon />
          Credit Note
        </MenuItem> */}
        {/* <Divider sx={{ my: 0.5 }} />
        <MenuItem onClick={handleClose} disableRipple>
          <ArchiveIcon />
          Archive
        </MenuItem>
        <MenuItem onClick={handleClose} disableRipple>
          <MoreHorizIcon />
          More
        </MenuItem> */}
      </StyledMenu>
    </div>
  );
};

export default ViewInvoiceMenu;
