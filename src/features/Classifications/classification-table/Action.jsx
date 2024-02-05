import { IconButton, Typography, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { DeleteClassifications, GetClassifications } from '../config/ClassificationApi';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import DropDown from 'src/components/ui/DropDown';
import { handleEditData } from '../config/ClassificationSlice';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const Action = ({ index, data, show, setShow, mode, setMode, loading, setLoading }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteClassifications(data?.id)).then(() => {
        dispatch(GetClassifications());
      });

      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  return (
    <>
      <div>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                dispatch(handleEditData(data));
                setMenu(null);
                setShow(true);
                setMode('Edit');
              }}
            >
              Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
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
      </div>
    </>
  );
};
export default Action;
