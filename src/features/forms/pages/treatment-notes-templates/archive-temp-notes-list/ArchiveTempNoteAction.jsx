import { IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { RestoreTreatmentNote } from '../config/TreatmentNotesTemplatesApi';
import { handleArchivedList } from '../config/TreatmentNotesTemplatesSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';

const ArchiveTempNoteAction = ({ selectedId }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);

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
    </>
  );
};

export default ArchiveTempNoteAction;
