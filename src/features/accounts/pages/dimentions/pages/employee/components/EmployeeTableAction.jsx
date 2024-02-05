import React from 'react';
import { IconButton, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
// import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
// import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { DeleteEmployee } from '../../../config/DimentionsApi';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { handleEmployee } from 'src/features/accounts/pages/dimentions/config/DimentionsSlice';
import AddUpdateEmployee from './AddUpdateEmployee';

const EmployeeTableAction = ({ row }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteEmployee(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleEmployee({
                check: 'delete',
                item: row,
              })
            );
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleEdit = () => {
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
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
      {show && <AddUpdateEmployee open={show} close={() => setShow(false)} mode="Edit" row={row} />}
    </>
  );
};

export default EmployeeTableAction;
{
  /* <EditOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" />
<DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" /> */
}
