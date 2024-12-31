import React from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import {
  GetAddChildDetails,
  GetAllCostCenterForSearch,
} from 'src/features/accounts/config/AccountsApi';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {  deleteWarehouse, warehouseTreeView } from '../configs/InventoryWhereHouseApi';
import { Delete, Edit } from '@mui/icons-material';

const WarehouseTableAction = ({ row , setSelectedItem , setShow , setMode }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(deleteWarehouse(row.id))
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            dispatch(warehouseTreeView());
          }
        });
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleEdit = (row) => {
    setMode('Edit');
    setMenu(null);
    setSelectedItem(row)
    setShow(true);
  };

  const handleAddChild = () => {
    setMode('Child');
    dispatch(GetAllCostCenterForSearch());
    dispatch(GetAddChildDetails(row));
    setShow(true);
    setMenu(null);
  };

  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row && row?.is_parent && !row.enable_status ? (
            <MenuItem onClick={() => handleAddChild()}>Add Child</MenuItem>
          ) : null}
          <MenuItem onClick={() => handleEdit(row)}>
            <ListItemIcon>
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText> Edit</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleDelete()}>
            <ListItemIcon>
              <Delete fontSize="small" />
            </ListItemIcon>
            <ListItemText> Delete</ListItemText>
          </MenuItem>
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default WarehouseTableAction;
