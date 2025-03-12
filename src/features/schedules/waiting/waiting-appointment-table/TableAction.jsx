import { IconButton, MenuItem, Typography } from '@mui/material';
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
import { deleteApptWaiting } from '../configs/WaitingAppointmentApi';
import { handleAptFrom, handleCalSlot, setApptModal } from '../../add-update-appt/config/AddUpdateApptSlice';

const TableAction = ({ row, fetchList, setShow, show, setViewMode, setMode, mode, setValue, setConnection }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(deleteApptWaiting(row?.id))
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
    setMenu(null);
    setShow(true);
    setViewMode(false)
    setMode('Edit');

    setValue('appointment_date', row.appointment_date);
    setValue('patient_id', row.patient_information);
    setConnection(row?.appointment_info)
    setValue('speciality_id', {
      speciality_name: row?.speciality_information?.name,
      id: row?.speciality_information?.id,
      sub_specialities: [row?.sub_speciality_information],
    });
    setValue('sub_speciality_id', row.sub_speciality_information);
    setValue('staff_id', row.staff_information);
    setValue('priority', row.priority);
    setValue('id', row.id);
    setValue('sequence', row.sequence);
    setValue('note', row.note || '');
    setValue('type', row.type);
    setValue('class_recurring_id', row.class_recurring_information || '');
  };
  const handleView = () => {
    setMenu(null);
    setShow(true);
    setViewMode(true)
    setMode('Edit');
    setConnection(row?.appointment_info)

    setValue('appointment_date', row.appointment_date);
    setValue('patient_id', row.patient_information);

    setValue('speciality_id', {
      speciality_name: row?.speciality_information?.name,
      id: row?.speciality_information?.id,
      sub_specialities: [row?.sub_speciality_information],
    });
    setValue('sub_speciality_id', row.sub_speciality_information);
    setValue('staff_id', row.staff_information);
    setValue('priority', row.priority);
    setValue('id', row.id);
    setValue('sequence', row.sequence);
    setValue('note', row.note || '');
    setValue('type', row.type);
    setValue('class_recurring_id', row.class_recurring_information || '');
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };
  const handleCreateAppointment = () => {
    dispatch(setApptModal(true));
    setMenu(null);
    dispatch(handleAptFrom('apptList'));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: { ...row, id: '', waiting_appt_id: row?.id, duration: '15,30,45,60' },
      })
    );
  };

  return (
    <>
      <IconButton onClick={(event) => handleMenu(event)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
          {row?.status === "Pending" && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
          {row?.status === "Pending" && <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>}
          {row.status === 'Pending' && (
            <MenuItem onClick={() => handleCreateAppointment()}>Create Appointment</MenuItem>
          )}
          {row?.status !== "Pending" && <MenuItem onClick={() => handleView()}>View</MenuItem>}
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
