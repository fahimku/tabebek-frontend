import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { DeleteService } from '../config/ServicesApi';
import { handleServiceClone, handleServicesTable } from '../config/ServiceSlice';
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
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleServicesTable({
                sId: selectedItem?.id,
                flag: 'Active',
              })
            );
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    navigate(`/services/update/${selectedItem?.id}`);
    setMenu(null);
  };

  const handleClone = () => {
    dispatch(handleServiceClone(selectedItem?.id));
    navigate(`/services/create`);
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
          <MenuItem onClick={() => handleEdit()}>{t('edit')}</MenuItem>
          <MenuItem onClick={() => handleClone()}>{t('clone_service')}</MenuItem>
          <MenuItem onClick={() => handleDelete()}>{t('delete')}</MenuItem>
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
