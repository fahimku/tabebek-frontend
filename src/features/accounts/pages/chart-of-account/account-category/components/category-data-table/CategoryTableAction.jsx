import React from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteCategory, GetAccountTypesTree } from 'src/features/accounts/config/AccountsApi';
import { handleAccountCategoryList, handleCategoryParentList } from 'src/features/accounts/config/AccountsSlice';
import AddBoxIcon from '@mui/icons-material/AddBox';
import AddUpdateAccountCategory from '../AddUpdateAccountCategory';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const CategoryTableAction = ({ row }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [actionId, setActionId] = useState({});
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('');

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCategory(actionId.id)).then(() => {
        dispatch(
          handleAccountCategoryList({
            check: 'delete',
            item: actionId.id,
          })
        );
      });
      dispatch(GetAccountTypesTree());
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleDelete = (row) => {
    setActionId(row);
    setOpenDelete(true);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              setMode('Child');
              setMenu(null);
              setShow(true);
            }}
          >
            <ListItemIcon>
              <AddBoxIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('Add Child')}</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              dispatch(handleCategoryParentList());
              setMode('Edit');
              setShow(true);
              setMenu(null);
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('Edit')}</ListItemText>
          </MenuItem>
          {row?.children_recursive?.length === 0 && (
            <MenuItem
              onClick={() => {
                handleDelete(row);
                setMenu(null);
              }}
            >
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t('Delete')}</ListItemText>
            </MenuItem>
          )}
        </DropDown>
      )}

      {show && <AddUpdateAccountCategory open={show} close={() => setShow(false)} mode={mode} item={row} />}

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default CategoryTableAction;
