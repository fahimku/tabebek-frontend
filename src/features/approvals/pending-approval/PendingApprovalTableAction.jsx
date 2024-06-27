import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { GetPendingApprovalUcaf, ViewPendingApr } from '../config/ApprovalApi';
import UcafModal from '../utils/UcafModal';
import { useSelector } from 'react-redux';
import PendingModal from '../utils/PendingModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';

const PendingApprovalTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { pending_approval } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);

  const handleEdit = () => {
    dispatch(ViewPendingApr(selectedItem?.id));
    setShow(true);
    setShowDropDown(null);
  };

  const handleClinical = () => {
    setShowDropDown(null);
    window.open(`/clinical/patient-view/${selectedItem?.id}/${selectedItem?.patient_id}#vital-signs`, '_blank');
  };

  const handleViewForm = () => {
    dispatch(GetPendingApprovalUcaf(selectedItem?.id)).then(() => {
      setShowDropDown(null);
      setShow1(true);
    });
  };

  const handleOpen = (event) => {
    setShowDropDown(event.currentTarget);
  };

  return (
    <>
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {pending_approval?.edit && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
        {/* <MenuItem onClick={() => handleClinical()}>Clinical</MenuItem>
        <MenuItem onClick={() => handleViewForm()}>View Form</MenuItem> */}
      </DropDown>
      {show && <PendingModal open={show} close={() => setShow(false)} id={selectedItem?.id} />}
      {show1 && <UcafModal open={show1} close={() => setShow1(false)} />}
    </>
  );
};

export default PendingApprovalTableAction;
