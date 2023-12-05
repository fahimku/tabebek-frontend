import React from 'react';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';

import { DeleteProject, GetAddChildDetails, GetAllProjectTree, ViewSingleForEdit } from '../../../config/DimentionsApi';

const ProjectTableAction = ({ row, setShow, setMode, setActionId }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [item, setItem] = useState({});
  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteProject(item.id)).then(() => {
        // dispatch(
        //   handleAccountCategoryList({
        //     check: 'delete',
        //     item: actionId.id,
        //   })
        // );
        dispatch(GetAllProjectTree());
      });
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleEdit = (row) => {
    setMode('Edit');
    setShow(true);
    setActionId(row);
    dispatch(ViewSingleForEdit(row));
  };
  const handleAdd = (row) => {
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

export default ProjectTableAction;
