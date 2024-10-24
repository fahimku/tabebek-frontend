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
  handleApptConfirmFormEdit,
  handleApptConfirmationSettingList,
  handleApptFormType,
} from '../../config/CommunicationsEmailSettingSlice';

const ApptConfirmationTableAction = ({ row, fetchList }) => {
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

  const handleEdit = () => {
    dispatch(handleApptFormType(row?.type));
    dispatch(handleApptConfirmFormEdit(row));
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
            <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
          </DropDown>
        )}

        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      </Box>
    </>
  );
};

export default ApptConfirmationTableAction;
