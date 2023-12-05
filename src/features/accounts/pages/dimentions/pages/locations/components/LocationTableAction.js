// import thirdparties
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

// custom imports
import { DeleteLocation, GetAddChildDetails, GetAllLocationForSearch, GetAllLocationTree, ViewSingleForEdit, ViewSingleForEditLocation } from '../../../config/DimentionsApi';
import MuiModal from 'src/components/ui/MuiModal';
import DropDown from 'src/components/ui/DropDown';

const LocationTableAction = ({ row, setShow, setMode, setActionId }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [item, setItem] = useState({});
  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteLocation(item.id)).then(() => {

        dispatch(GetAllLocationTree());
      });
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleEdit = (row) => {

    dispatch(GetAllLocationForSearch());

    setMode('Edit');
    setShow(true);
    setActionId(row);
    dispatch(ViewSingleForEditLocation(row));
  };
  const handleAdd = (row) => {
    dispatch(GetAllLocationForSearch());
    // let obj = {
    //   id: row?.id,
    // };
    dispatch(GetAddChildDetails(row));
    // dispatch(GetAc setMode("Edit");
    setMode('Child');
    setActionId(row);
    setShow(true);
  };

  const handleDelete = (row) => {
    setItem(row);
    setOpenDelete(true);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {/* {row && row?.is_parent && !row.enable_status ? ( */}
          <MenuItem
            onClick={() => {
              handleAdd(row);
              setMenu(null);
            }}
          >
            Add Child
          </MenuItem>
          {/* ): null } */}

          <MenuItem
            onClick={() => {
              handleEdit(row);
              setMenu(null);
            }}
          >
            Edit
          </MenuItem>
          {/* <MenuItem
            onClick={() => {
              handleEdit(row);
              setMenu(null);
            }}
          >
            <VisibilityOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" /> View
          </MenuItem> */}
          <MenuItem
            onClick={() => {
              handleDelete(row);
              setMenu(null);
            }}
          >
            Delete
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

export default LocationTableAction;
