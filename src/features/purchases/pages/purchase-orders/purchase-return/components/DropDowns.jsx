import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import MenuItem from '@mui/material/MenuItem';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';

// import ServiceOrderStatusCommentModal from './ServiceOrderStatusCommentModal';
// import { ReOpenResumeServiceOrder } from '../../config/ServiceOrderApi';

export default function DropDowns() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);
  const [open, setOpen] = React.useState(false);
  const [openT, setOpenT] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const [type, setType] = React.useState('');

  const handleOnHoldOrClosed = (type) => {
    setShowModal(true);
    setType(type);
    setOpen(null);
  };

  const handleReOpenOrResume = () => {
    // dispatch(ReOpenResumeServiceOrder(singleServiceOrderObj?.id))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       navigate(`/billing/view-service-order`, {
    //         state: {
    //           isView: true,
    //           id: singleServiceOrderObj?.id,
    //           status: type,
    //           fromStatus: true,
    //         },
    //       });
    //     }
    //   });
    // setOpen(null);
  };

  return (
    <>
      <MuiSubmitBtn
        text="Get Items From"
        variant="contained"
        type="button"
        width="13.75rem"
        height="2rem"
        textSize="1rem"
        endIcon={<UnfoldMoreIcon />}
        onClick={(e) => setOpen(e.currentTarget)}
      />
      <DropDown ddlist={[]} control={open} setcontrol={setOpen}>
        <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Product Bundle</MenuItem>
        <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Material Request</MenuItem>
        <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>vendor Quotation</MenuItem>
      </DropDown>
      <MuiSubmitBtn
        text="Tools"
        variant="contained"
        type="button"
        width="6rem"
        height="2rem"
        textSize="16px"
        endIcon={<UnfoldMoreIcon />}
        onClick={(e) => setOpenT(e.currentTarget)}
      />
      <DropDown ddlist={[]} control={openT} setcontrol={setOpenT}>
        <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Update Rate as per Last Request</MenuItem>
        <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Link to Material Request</MenuItem>
      </DropDown>
      {/* {showModal && <ServiceOrderStatusCommentModal open={showModal} close={() => setShowModal(false)} type={type} />} */}
    </>
  );
}
