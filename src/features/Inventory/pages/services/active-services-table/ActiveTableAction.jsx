import React, { useEffect, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { DeleteService } from '../config/ServicesApi';
import { handleServiceClone } from '../config/ServiceSlice';
import { useNavigate } from 'react-router-dom';

const ActiveTableAction = ({ selectedItem, index }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeleteService({
          actionId: selectedItem?.id,
          type: 'delete',
        })
      ).then(() => {
        // dispatch(GetServices(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    navigate(`/services/update/${selectedItem?.id}`);
  };

  const handleClone = () => {
    dispatch(handleServiceClone(selectedItem?.id));
    navigate(`/services/create`);
  };

  const handleDelete = () => {
    setOpenDelete(true);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleClone()}>Clone Service</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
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

export default ActiveTableAction;
