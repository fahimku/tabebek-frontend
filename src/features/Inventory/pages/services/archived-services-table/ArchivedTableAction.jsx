import React, { useEffect, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { MenuItem } from '@mui/material';

const ArchivedTableAction = ({ index }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      //   dispatch(
      //     handleGlobalServices({
      //       check: 'serviceDelete',
      //       sIndex: index,
      //     })
      //   );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleEdit = () => {};
  const handleClone = () => {};
  const handleDelete = () => {};
  return (
    <>
      <IconButton onClick={() => setMenu(true)}>
        <DeleteIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleClone()}>Clone</MenuItem>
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

export default ArchivedTableAction;
