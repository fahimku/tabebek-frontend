import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
// import { handleServiceClone, handleServicesTable } from '../config/ServiceSlice';
import { useNavigate } from 'react-router-dom';
import { DeletePackage } from '../config/PackagesApi';
import { handlePackageClone } from '../config/PackagesSlice';

const ArchivedTableAction = ({ selectedItem, index }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeletePackage({
          actionId: selectedItem?.id,
          type: 'delete',
        })
      ).then(() => {
        // dispatch(
        //   handleServicesTable({
        //     sId: selectedItem?.id,
        //   })
        // );
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    navigate(`/services/packages/update/${selectedItem?.id}`);
    setMenu(null);
  };

  const handleClone = () => {
    dispatch(handlePackageClone(selectedItem?.id));
    navigate(`/services/packages/list/create`);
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
          <MenuItem onClick={() => handleEdit()}>Restore</MenuItem>
          {/* <MenuItem onClick={() => handleClone()}>Clone Package</MenuItem> */}
          {/* <MenuItem onClick={() => handleDelete()}>Delete</MenuItem> */}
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
