import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { ViewRejectedApr } from '../config/ApprovalApi';
import { useDispatch } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RejectedModal from '../utils/rejected-modal';
import ApprovalDeleteModal from '../utils/ApprovalDeleteModal';

const RejectedApprovalTableAction = ({ selectedItem , fetchList }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { complete_approval } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const handleEdit = () => {
    dispatch(ViewRejectedApr(selectedItem?.id));
    setShow(true);
    setShowDropDown(null);
  };

  const handleOpen = (event) => {
    setShowDropDown(event.currentTarget);
  };

  const close = () => {
    setShowModal(false)
  }

  const handleDelete = ()=>{
    setShowModal(true);
  }

  return (
    <>
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
        <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
      </DropDown>
      {showModal && <ApprovalDeleteModal row={selectedItem} show={showModal} close={close} fetchList={fetchList} />}

      {show && <RejectedModal open={show} close={() => setShow(false)} singleCompletedId={selectedItem?.id} />}
    </>
  );
};

export default RejectedApprovalTableAction;
