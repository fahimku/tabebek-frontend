import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { GetInprocessApprovalUcaf, ViewInprocessApr } from '../config/ApprovalApi';
import UcafModal from '../utils/UcafModal';
import { useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import InprocessModal from '../utils/InprocessModal';
import { handleInprogressTable } from '../config/ApprovalSlice';

const InProcessApprovalTableAction = ({ selectedItem }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { in_process_approval } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);

  const handleEdit = () => {
    dispatch(ViewInprocessApr(selectedItem?.id)).then(() => {
      dispatch(
        handleInprogressTable({
          check: 'checkedArr',
        })
      );
      setShowDropDown(null);
      setShow(true);
    });
  };

  const handleClinical = () => {
    setShowDropDown(null);
    window.open(`/clinical/patient-view/${selectedItem?.id}/${selectedItem?.patient_id}#vital-signs/`, '_blank');
  };

  const handleViewForm = () => {
    dispatch(GetInprocessApprovalUcaf(selectedItem?.id)).then(() => {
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
        {in_process_approval?.edit && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
        <MenuItem onClick={() => handleClinical()}>Clinical</MenuItem>
        <MenuItem onClick={() => handleViewForm()}>View Form</MenuItem>
      </DropDown>
      {show && <InprocessModal open={show} close={() => setShow(false)} selectedId={selectedItem?.id} />}
      {show1 && <UcafModal open={show1} close={() => setShow1(false)} />}
    </>
  );
};

export default InProcessApprovalTableAction;
