import React from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const NewApptDropdown = ({}) => {
  const navigate = useNavigate();
  const { aptFilters } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const isShowAppt = roleHasPermissionList?.appointment;
  const isShowPatient = roleHasPermissionList?.patient;

  const [newBtnShow, setNewBtnShow] = useState(false);

  return (
    <>
      <MuiSubmitBtn
        text="new"
        type="button"
        width="5rem"
        height="2rem"
        textSize="16px"
        endIcon={<UnfoldMoreIcon />}
        onClick={(e) => setNewBtnShow(e.currentTarget)}
      />
      {/* create new dropdown */}
      <DropDown ddlist={[]} ddWidth="8rem" control={newBtnShow} setcontrol={setNewBtnShow}>
        {isShowAppt?.add && (
          <MenuItem
          // onClick={() => {
          //   setNewBtnShow(null);
          //   handleCreateAppointment(aptFilters);
          // }}
          >
            Appointment
          </MenuItem>
        )}
        {isShowPatient?.add && <MenuItem onClick={() => navigate('/patient/create')}>Patient</MenuItem>}
      </DropDown>

      {/* {openSimpleAppt && <AddUpdateAppt open={openSimpleAppt} close={() => setOpenSimpleAppt(false)} />} */}
    </>
  );
};

export default NewApptDropdown;
