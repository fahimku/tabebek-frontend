import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { RestoreSoftDelete } from '../config/ServicesApi';
import { handleServicesTable } from '../config/ServiceSlice';

const ArchivedTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(RestoreSoftDelete(selectedItem?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleServicesTable({
                sId: selectedItem?.id,
              })
            );
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleRestore = () => {
    setMenu(null);
    setOpenDelete(true);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleRestore()}>Restore</MenuItem>
        </DropDown>
      )}

      {openDelete && (
        <MuiModal
          size="xs"
          text2={'Restore'}
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure you want to Restore?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ArchivedTableAction;
