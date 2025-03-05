import { IconButton, MenuItem, Typography } from '@mui/material';
import React from 'react';
import { useState, useEffect } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { DeleteTreatmentNote, RestoreTreatmentNote } from '../config/TreatmentNotesTemplatesApi';
import { handleArchivedList } from '../config/TreatmentNotesTemplatesSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';

const ArchiveTempNoteAction = ({ selectedId }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        const deleteObj = {
          id: selectedId,
          type: 'delete',
        };
        dispatch(DeleteTreatmentNote(deleteObj)).then(({ data }) => {
          if (data?.success) {
            dispatch(handleArchivedList(selectedId));
            setIsConfirm(false);
            setOpenDelete(false);
          }
          else {
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
      }
    }, [isConfirm]);

  const handelRestore = () => {
    dispatch(RestoreTreatmentNote(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleArchivedList(selectedId));
          setMenu(null);
        }
      });
  };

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
        <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handelRestore()}>{t('restore')}</MenuItem>
          <MenuItem
            onClick={() => {
              setOpenDelete(true);
              // setIsConfirm(true);
              setMenu(null);
            }}
          >
            {t('delete')}
          </MenuItem>
          {/* <MenuItem
            onClick={() => {
              setActionId(selectedItem?.id);
              setOpenDelete(true);
              setMenu(null);
            }}
          >
            Permanent Delete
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
          <Typography align="center">{t('Are you sure you want to delete?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ArchiveTempNoteAction;
