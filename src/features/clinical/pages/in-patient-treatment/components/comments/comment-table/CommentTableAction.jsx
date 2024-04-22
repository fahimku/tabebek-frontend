import { IconButton, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { deleteDoctorClinicComment } from 'src/features/clinical/config/ClinicalApi';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';

const CommentTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(deleteDoctorClinicComment(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);
            setOpenDelete(false);
            fetchList();
          }
        });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    dispatch(
      handlePatientComment({
        check: 'isEdit',
        newValue: true,
        row,
      })
    );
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
        <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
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

export default CommentTableAction;
