import React from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { handleAptFrom, setApptModal } from '../../add-update-appt/config/AddUpdateApptSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';

const NewApptDropdown = ({}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const isShowAppt = roleHasPermissionList?.appointment;
  const isShowPatient = roleHasPermissionList?.patient;

  const [newBtnShow, setNewBtnShow] = useState(false);

  const handleNewAppt = () => {
    setNewBtnShow(null);
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
  };

  return (
    <>
      <MuiSubmitBtn
        text={t('new')}
        type="button"
        width="5rem"
        height="2rem"
        textSize="16px"
        endIcon={<UnfoldMoreIcon />}
        onClick={(e) => setNewBtnShow(e.currentTarget)}
      />
      {/* create new dropdown */}
      <DropDown ddlist={[]} ddWidth="8rem" control={newBtnShow} setcontrol={setNewBtnShow}>
        {isShowAppt?.add && <MenuItem onClick={() => handleNewAppt()}>{t('appointment')}</MenuItem>}
        {isShowPatient?.add && <MenuItem onClick={() => navigate('/patient/create')}>{t('patient')}</MenuItem>}
      </DropDown>
    </>
  );
};

export default NewApptDropdown;
