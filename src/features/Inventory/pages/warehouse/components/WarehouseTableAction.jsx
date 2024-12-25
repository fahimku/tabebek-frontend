import React from 'react';
import { IconButton, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import {
  DeleteCostCenter,
  GetAddChildDetails,
  GetAllCostCenterForSearch,
  GetAllCostCenterTree,
  ViewSingleForEdit,
} from 'src/features/accounts/config/AccountsApi';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddUpdateCostCenter from './AddUpdateWarehouse';
import { deleteWarehouse, GetWarehouseData, warehouseTreeView } from '../configs/InventoryWhereHouseApi';
import { handleSingleRecord } from '../configs/InventoryWhereHouseSlice';

const WarehouseTableAction = ({ row }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('Edit');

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

  const handleEdit = () => {
    setMode('Edit');
    setMenu(null);
    dispatch(GetWarehouseData(row?.id));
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
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
      {show && <AddUpdateCostCenter open={show} close={() => setShow(false)} mode={mode} item={row} />}
    </>
  );
};

export default WarehouseTableAction;
