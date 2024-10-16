import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';

import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
// import { DeleteSplashScreen } from '../config/GeneralSettingsApi';

const TableAction = ({ row, fetchList, handleEdit }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  // useEffect(() => {
  //   if (isConfirm) {
  //     dispatch(DeleteSplashScreen(row.id))
  //       .unwrap()
  //       .then(({ data }) => {
  //         if (data?.success) {
  //           setIsConfirm(false);
  //           setOpenDelete(false);
  //           fetchList();
  //         }
  //       });
  //   }
  // }, [isConfirm]);

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  // const handleDelete = () => {
  //   setOpenDelete(true);
  //   setMenu(null);
  // };

  return (
    <>
      <IconButton onClick={(event) => handleMenu(event)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              handleEdit(row);
              setMenu(null);
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          {/* <MenuItem onClick={() => handleDelete()}>
            <ListItemIcon>
              <DeleteIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem> */}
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

export default TableAction;
