import React from 'react';
import MenuItem from '@mui/material/MenuItem';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
// import ServiceOrderStatusCommentModal from '../cash-service-order-detail/ServiceOrderStatusCommentModal';
import { ReOpenResumeServiceOrder } from '../../config/ServiceOrderApi';
import { useNavigate } from 'react-router-dom';

export default function InsuranceServiceOrderStatus() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);
  const [open, setOpen] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const [type, setType] = React.useState('');

  const handleOnHoldOrClosed = (type) => {
    setShowModal(true);
    setType(type);
    setOpen(null);
  };

  const handleReOpenOrResume = () => {
    dispatch(ReOpenResumeServiceOrder(singleServiceOrderObj?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate(`/billing/view-service-order`, {
            state: {
              isView: true,
              id: singleServiceOrderObj?.id,
              status: type,
              fromStatus: true,
            },
          });
        }
      });
    setOpen(null);
  };

  return (
    <>
      <MuiSubmitBtn
        text="Status"
        variant="contained"
        type="button"
        width="6rem"
        height="2rem"
        textSize="16px"
        endIcon={<UnfoldMoreIcon />}
        onClick={(e) => setOpen(e.currentTarget)}
      />
      <DropDown ddlist={[]} ddWidth="6rem" control={open} setcontrol={setOpen}>
        {singleServiceOrderObj?.status !== 'Closed' && singleServiceOrderObj?.status !== 'On Hold' && (
          <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Hold on</MenuItem>
        )}
        {singleServiceOrderObj?.status === 'On Hold' && (
          <MenuItem onClick={() => handleReOpenOrResume()}>Resume</MenuItem>
        )}
        {(singleServiceOrderObj?.status !== 'Closed' || singleServiceOrderObj?.status === 'On Hold') && (
          <MenuItem onClick={() => handleOnHoldOrClosed('Closed')}>Close</MenuItem>
        )}
        {singleServiceOrderObj?.status === 'Closed' && (
          <MenuItem onClick={() => handleReOpenOrResume()}>Re-Open</MenuItem>
        )}
      </DropDown>
      {/* {showModal && <ServiceOrderStatusCommentModal open={showModal} close={() => setShowModal(false)} type={type} />} */}
    </>
  );
}
