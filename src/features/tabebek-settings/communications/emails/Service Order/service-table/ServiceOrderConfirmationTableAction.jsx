import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useDispatch } from 'react-redux';
import { ApptConfirmationTemplatesDelete } from '../../config/CommunicationsEmailSettingApi';
import MuiModal from 'src/components/ui/MuiModal';
import { useEffect } from 'react';
import { t } from 'i18next';
import {
  handleApptConfirmationSettingList,
  handleApptFormType,
  handleWelcomeFormEdit,
} from '../../config/CommunicationsEmailSettingSlice';

const ServiceOrderConfirmationTableAction = ({ row, handleEdit, handleClone, fetchList }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(ApptConfirmationTemplatesDelete(row?.id)).then(() => {
        dispatch(handleApptConfirmationSettingList(row?.id));
        setIsConfirm(false);
        setOpenDelete(false);
        fetchList();
      });
    }
  }, [isConfirm]);

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <IconButton onClick={(event) => handleMenu(event)}>
          <MoreVertIcon />
        </IconButton>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem onClick={() => handleClone(row)}>{t('clone')}</MenuItem>
            <MenuItem onClick={() => handleEdit(row)}>{t('edit')}</MenuItem>
            <MenuItem onClick={() => handleDelete()}>{t('delete')}</MenuItem>
          </DropDown>
        )}

        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      </Box>
    </>
  );
};

export default ServiceOrderConfirmationTableAction;
