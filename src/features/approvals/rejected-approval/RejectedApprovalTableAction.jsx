import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { ViewRejectedApr } from '../config/ApprovalApi';
import { useDispatch } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RejectedModal from '../utils/rejected-modal';

const RejectedApprovalTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { complete_approval } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);

  const handleEdit = () => {
    dispatch(ViewRejectedApr(selectedItem?.id));
    setShow(true);
    setShowDropDown(null);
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
        <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
      </DropDown>

      {show && <RejectedModal open={show} close={() => setShow(false)} singleCompletedId={selectedItem?.id} />}
    </>
  );
};

export default RejectedApprovalTableAction;
