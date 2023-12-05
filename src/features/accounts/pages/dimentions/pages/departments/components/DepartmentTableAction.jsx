import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { DeleteProject, GetAddChildDetailsDepartment } from '../../../config/DimentionsApi';

import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';

const DepartmentTableAction = ({ row, setShow, setMode, setActionId }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [item, setItem] = useState({});
  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteProject(item.id)).then(() => {
        dispatch(GetAllDepartmentTree());
      });
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleEdit = (row) => {
    setMode('Edit');
    setShow(true);
    setActionId(row);
  };
  const handleAdd = (row) => {
    dispatch(GetAddChildDetailsDepartment(row));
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
          <MenuItem
            onClick={() => {
              handleAdd(row);
              setMenu(null);
            }}
          >
            Add Child
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleEdit(row);
              setMenu(null);
            }}
          >
            Edit
          </MenuItem>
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

export default DepartmentTableAction;
