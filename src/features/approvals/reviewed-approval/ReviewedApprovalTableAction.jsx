import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import UcafModal from '../utils/UcafModal';
import { useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { handleEmptyData } from '../config/ApprovalSlice';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { GetUcafData, ViewReviewApr } from '../config/ApprovalApi';
import { useDispatch } from 'react-redux';
import ReviewedModal from '../utils/reviewed-modal';
import PrintComponent from 'src/components/ui/PrintComponent';
import UCAFPDF from '../utils/UCAFPDF';

const ReviewedApprovalTableAction = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { reviewed_approval } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [showDropDown, setShowDropDown] = useState(null);
  const [printableObj, setPrintableObj] = useState(null);

  const handleEdit = () => {
    dispatch(ViewReviewApr(selectedItem?.id));
    setShow(true);
    setShowDropDown(null);
  };

  const handleClinical = () => {
    setShowDropDown(null);
    window.open(`/clinical/patient-view/${selectedItem?.id}/${selectedItem?.patient_id}#vital-signs/`, '_blank');
  };

  const handleViewForm = () => {
    setShowDropDown(null);
    dispatch(ViewReviewApr(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintableObj(data?.data);
          setShow1(true);
        }
      });
  };

  const handlePreAuth = () => {
    window.open(`${selectedItem?.preauth}`, '_blank');
    setShowDropDown(null);
  };

  const handleOpen = (event) => {
    setShowDropDown(event.currentTarget);
  };

  return (
    <>
      {show1 && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setShow1(false);
            setPrintableObj(null);
          }}
          child={<UCAFPDF printObj={printableObj} printedName={userData?.name} />}
        />
      )}
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        {reviewed_approval?.edit && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
        {/* <MenuItem onClick={() => handleClinical()}>Clinical</MenuItem> */}
        <MenuItem onClick={() => handleViewForm()}>View Form</MenuItem>
        <MenuItem onClick={() => handlePreAuth()}>PreAuth</MenuItem>
      </DropDown>
      {show && (
        <ReviewedModal
          open={show}
          close={() => {
            dispatch(handleEmptyData());
            setShow(false);
          }}
          selectedId={selectedItem?.id}
        />
      )}
      {/* {show1 && <UcafModal open={show1} close={() => setShow1(false)} />} */}
    </>
  );
};

export default ReviewedApprovalTableAction;
