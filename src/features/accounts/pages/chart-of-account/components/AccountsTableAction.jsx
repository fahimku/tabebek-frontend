import React from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteCategory, GetAccountById } from 'src/features/accounts/config/AccountsApi';
// import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
// import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
// import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
// import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import AddUpdateAccount from './AddUpdateChartOfAccount';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddBoxIcon from '@mui/icons-material/AddBox';
import EditIcon from '@mui/icons-material/Edit';

const AccountsTableAction = ({ row }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('');

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCategory(row?.id)).then(() => {
        dispatch(
          handleAccountCategoryList({
            check: 'delete',
            item: row?.id,
          })
        );
      });
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleEdit = () => {
    setMode('Edit');
    setShow(true);
    setMenu(null);
  };

  const handleAddChild = () => {
    let obj = {
      id: row?.id,
    };
    dispatch(GetAccountById(obj));
    // dispatch(GetAccountTypes(row?.id));
    setMode('Child');
    setShow(true);
    setMenu(null);
  };

  // const handleDelete = (row) => {
  //   setOpenDelete(true);
  // };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleAddChild()}>
            <ListItemIcon>
              <AddBoxIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('Add Child')}</ListItemText>
          </MenuItem>

          <MenuItem onClick={() => handleEdit()}>
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('Edit')}</ListItemText>
          </MenuItem>

          {/* <MenuItem
            onClick={() => {
              handleDelete(row);
              setMenu(null);
            }}
          >
            <DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" /> Delete
          </MenuItem> */}
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" text2="Update" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}

      {show && <AddUpdateAccount open={show} close={() => setShow(false)} mode={mode} item={row} />}
    </>
  );
};

export default AccountsTableAction;
