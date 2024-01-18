import React from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddUpdateAppointment from './AddUpdateAppointment';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import AddUpdateClassAppointment from 'src/features/schedules/class-appointments/add-update-class-appointment';
import AddUpdateAppt from '../add-update-appt';

const ApptNewButton = ({ isTempPatient, setIsTempPatient, tempAptData, setTempAptData, handleCreateAppointment }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { aptFilters } = useSelector((state) => state.AppointmentSlice);
  const { appointment, patient } = roleHasPermissionList;

  const [newBtnShow, setNewBtnShow] = useState(false);
  const [openSimpleAppt, setOpenSimpleAppt] = useState(false);
  const [openClassAppt, setOpenClassAppt] = useState(false);

  return (
    <>
      <MuiSubmitBtn
        text="new"
        type="button"
        width="5rem"
        height="2rem"
        textSize="16px"
        startIcon={<AddIcon />}
        onClick={(e) => setNewBtnShow(e.currentTarget)}
      />

      {/* create new dropdown */}
      <DropDown ddlist={[]} ddWidth="8rem" control={newBtnShow} setcontrol={setNewBtnShow}>
        {appointment?.add && (
          <MenuItem
            onClick={() => {
              setNewBtnShow(null);
              // setOpenSimpleAppt(true);
              // setOpenClassAppt(true);
              handleCreateAppointment(aptFilters);
            }}
          >
            Appointment
          </MenuItem>
        )}
        {patient?.add && <MenuItem onClick={() => navigate('/patient/create')}>Patient</MenuItem>}
        {/* {patient?.add && <MenuItem onClick={() => navigate('/patient/create')}>Invoice</MenuItem>} */}
      </DropDown>

      {/* {openSimpleAppt && <AddUpdateAppt open={openSimpleAppt} close={() => setOpenSimpleAppt(false)} />} */}

      <AddUpdateAppointment
        isTempPatient={isTempPatient}
        setIsTempPatient={setIsTempPatient}
        tempAptData={tempAptData}
        setTempAptData={setTempAptData}
      />

      {/* {openClassAppt && <AddUpdateClassAppointment open={openClassAppt} close={() => setOpenClassAppt(false)} />} */}
    </>
  );
};

export default React.memo(ApptNewButton);
