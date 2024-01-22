import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
// import { handleServiceClone, handleServicesTable } from '../config/ServiceSlice';
import { useNavigate } from 'react-router-dom';
import { DeletePackage, RestorePackageSoftDelete } from '../config/PackagesApi';
import { handlePackageClone } from '../config/PackagesSlice';

const ArchivedTableAction = ({ selectedItem, fetchList, index }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDeleteRestore, setOpenDeleteRestore] = useState(false);
  const [isConfirmRestore, setIsConfirmRestore] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeletePackage({
          actionId: selectedItem?.id,
          type: 'forceDelete',
        })
      )
        .unwrap()
        .then((data) => {
          if (data.status) {
            fetchList();
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  useEffect(() => {
    if (isConfirmRestore) {
      dispatch(RestorePackageSoftDelete(selectedItem?.id))
        .unwrap()
        .then((data) => {
          if (data.status) {
            fetchList();
            setIsConfirmRestore(false);
            setOpenDeleteRestore(false);
          }
        });
    }
  }, [isConfirmRestore]);

  const handleEdit = () => {
    navigate(`/services/packages/update/${selectedItem?.id}`);
    setMenu(null);
  };

  const handleClone = () => {
    dispatch(handlePackageClone(selectedItem?.id));
    navigate(`/services/packages/list/create`);
    setMenu(null);
  };

  const handleRestore = () => {
    setOpenDeleteRestore(true);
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
          <MenuItem onClick={() => handleRestore()}>Restore</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>

          {/* <MenuItem onClick={() => handleClone()}>Clone Package</MenuItem> */}
        </DropDown>
      )}

      {openDeleteRestore && (
        <MuiModal
          size="xs"
          text2={'Restore'}
          open={openDeleteRestore}
          close={() => setOpenDeleteRestore(false)}
          isdelete={setIsConfirmRestore}
        >
          <Typography align="center">{t('Are you sure you want to restore the package?')}</Typography>
        </MuiModal>
      )}
      {openDelete && (
        <MuiModal size="xs" open={open} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ArchivedTableAction;
