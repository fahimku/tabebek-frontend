import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
// import { deleteDoctorClinicComment } from 'src/features/clinical/config/ClinicalApi';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import moment from 'moment';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { deleteApptWaiting } from 'src/features/waiting/configs/WaitingAppointmentApi';
import { DeleteLabSettings, ViewLabSettings } from '../config/LaboratorySettingApi';

const TableAction = ({ row, fetchList, setShow, show, setMode, mode, setValue, setOpen, setUpdateData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      let data = {
        id: row?.id,
        type : "Specimen Storage"
      }
      dispatch(DeleteLabSettings(data))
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
    setOpen(true);
    setMenu(null);

    // setMode('Edit');
    dispatch(ViewLabSettings(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setUpdateData(data.data);
        }
      });
    // setValue('name', row.title || '');
    // setValue('other_name', row.sub_title || '');
    // setValue('status', row.status || '');
    // setValue('appointment_date', moment(row.appointment_date, 'DD-MM-YYYY'));
    // setValue('patient_id', row.patient_information);
    // setValue('speciality_id', {
    //   speciality_name: row.speciality_information.name,
    //   id: row.speciality_information.id,
    //   sub_specialities: [row.sub_speciality_information],
    // });
    // setValue('sub_speciality_id', row.sub_speciality_information);
    // setValue('staff_id', row.staff_information);
    // setValue('priority', row.priority);
    // setValue('id', row.id);
    // setValue('sequence', row.sequence);
    // setValue('note', row.note || '');
    // setValue('type', row.type);
    // setValue('class_recurring_id', row.class_recurring_information || '');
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
          <MenuItem onClick={() => handleEdit()}>
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleDelete()}>
            <ListItemIcon>
              <DeleteIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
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

export default TableAction;
