import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';

import BorderColorIcon from '@mui/icons-material/BorderColor';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { t } from 'i18next';
import { DeleteReferral } from 'src/features/clinical/config/ClinicalApi';
import MuiModal from 'src/components/ui/MuiModal';
import { handleAptFrom, setApptModal } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

const RefrralTableAction = ({ selectedItem, setOpen, setRow, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteReferral(selectedItem.id))
        .unwrap()
        .then((data) => {
          if (data.status === 200) {
            setIsConfirm(false);
            setOpenDelete(false);
            fetchList();
          }
        });
    }
  }, [isConfirm]);

  const handleRefrralServiceOrder = () => {
    navigate(`/add-service-order`, {
      state: {
        refrral_so_id: selectedItem?.id,
      },
    });
    setMenu(null);
  };
  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };
  const handlePatientNewAppt = () => {
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
  };
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="11rem" control={menu} setcontrol={setMenu}>
          {' '}
          <MenuItem
            onClick={() => {
              handlePatientNewAppt();
            }}
          >
            <ListItemIcon>
              <BorderColorIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('create_appointment')}</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleRefrralServiceOrder();
            }}
          >
            <ListItemIcon>
              <BorderColorIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('create_service_order')}</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              navigate(`view/${selectedItem.id}`);
            }}
          >
            <ListItemIcon>
              <VisibilityIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('view')}</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              navigate(`update/${selectedItem.id}`);
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('edit')}</ListItemText>
          </MenuItem>
          {selectedItem?.status === 'Draft' || selectedItem?.status === 'Pending' ? (
            <MenuItem onClick={() => handleDelete()}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t('delete')}</ListItemText>
            </MenuItem>
          ) : (
            <></>
          )}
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

export default RefrralTableAction;
