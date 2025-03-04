import { IconButton, MenuItem, Typography } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteTreatmentNote } from '../config/TreatmentNotesTemplatesApi';
import { handleActiveList } from '../config/TreatmentNotesTemplatesSlice';
import { useEffect } from 'react';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import ActiveTempNotePermissionModal from './ActiveTempNotePermissionModal';

const ActiveTempNoteAction = ({ selectedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      const deleteObj = {
        id: selectedId,
        type: 'delete',
      };
      dispatch(DeleteTreatmentNote(deleteObj)).then(() => {
        dispatch(handleActiveList(selectedId));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  return (
    <>
      <IconButton
        onClick={(event) => {
          setMenu(event.currentTarget);
        }}
      >
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => navigate(`/forms/update-treatement-note/${selectedId}`)}>
          {t('edit')}
          </MenuItem>
          <MenuItem
            onClick={() => {
              setOpenDelete(true);
              setMenu(null);
            }}
          >
            {t('archive')}
          </MenuItem>
          {/* <MenuItem
            onClick={() => {
              setOpenModal(true);
              setMenu(null);
            }}
          >
            Permissions
          </MenuItem> */}
          {/* <MenuItem
            onClick={() => {
              setOpenDelete(true);
              // setIsConfirm(true);
              setMenu(null);
            }}
          >
            {t('delete')}
          </MenuItem> */}
        </DropDown>
      )}
      {openDelete && (
        <MuiModal
          text2="Yes"
          text1="No"
          size="xs"
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure you want to archive?')}</Typography>
        </MuiModal>
      )}
      {openModal && (
        <ActiveTempNotePermissionModal selectedId={selectedId} open={openModal} close={() => setOpenModal(false)} />
      )}
    </>
  );
};

export default ActiveTempNoteAction;
