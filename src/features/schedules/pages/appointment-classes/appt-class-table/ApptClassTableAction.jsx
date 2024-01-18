import { IconButton, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import { DeleteApptClass } from '../config/ApptClassApi';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handleAppClasslist } from '../config/ApptClassSlice';

const ApptClassTableAction = ({ row }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteApptClass(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAppClasslist({
                check: 'delete',
                id: row?.id,
              })
            );
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    navigate(`update/${row?.id}`);
  };

  const handleView = () => {
    // dispatch(handleCleanData());
    navigate(`update/${row?.id}`, {
      state: {
        isView: true,
      },
    });
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };

  return (
    <>
      <IconButton onClick={(event) => handleMenu(event)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="10rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleView()}>View</MenuItem>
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

export default ApptClassTableAction;
