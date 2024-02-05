import React from 'react';
import { IconButton, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteCategory, GetAccountTypesTree } from 'src/features/accounts/config/AccountsApi';
import { handleAccountCategoryList, handleCategoryParentList } from 'src/features/accounts/config/AccountsSlice';
// import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
// import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
// import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import AddUpdateAccountCategory from '../AddUpdateAccountCategory';
import MoreVertIcon from '@mui/icons-material/MoreVert';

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
            {/* <AddBoxOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" />  */}
            Add Child
          </MenuItem>
          <MenuItem
            onClick={() => {
              dispatch(handleCategoryParentList());
              setMode('Edit');
              setShow(true);
              setMenu(null);
            }}
          >
            {/* <EditOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" />  */}
            Edit
          </MenuItem>
          {row?.children_recursive?.length === 0 && (
            <MenuItem
              onClick={() => {
                handleDelete(row);
                setMenu(null);
              }}
            >
              {/* <DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" /> */}
              Delete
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
