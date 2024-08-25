import React from 'react';
import MenuItem from '@mui/material/MenuItem';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import CreditSOStatusCommentModal from './CreditSOStatusCommentModal';
import { ReOpenResumeServiceOrder } from '../../../config/ServiceOrderApi';
import { useNavigate } from 'react-router-dom';

export default function CreditSOStatus() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleCreditSOObj } = useSelector((state) => state.CreditServiceOrderSlice);

  const [open, setOpen] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const [type, setType] = React.useState('');

  const handleOnHoldOrClosed = (type) => {
    setShowModal(true);
    setType(type);
    setOpen(null);
  };

  const handleReOpenOrResume = () => {
    dispatch(ReOpenResumeServiceOrder(singleCreditSOObj?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate(`/billing/view-service-order/${singleCreditSOObj?.id}`, {
            state: {
              isView: true,
              id: singleCreditSOObj?.id,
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
        {singleCreditSOObj?.status !== 'Closed' && singleCreditSOObj?.status !== 'On Hold' && (
          <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Hold on</MenuItem>
        )}
        {singleCreditSOObj?.status === 'On Hold' && (
          <MenuItem onClick={() => handleReOpenOrResume()}>Resume</MenuItem>
        )}
        {(singleCreditSOObj?.status !== 'Closed' || singleCreditSOObj?.status === 'On Hold') && (
          <MenuItem onClick={() => handleOnHoldOrClosed('Closed')}>Close</MenuItem>
        )}
        {singleCreditSOObj?.status === 'Closed' && (
          <MenuItem onClick={() => handleReOpenOrResume()}>Re-Open</MenuItem>
        )}
      </DropDown>
      {showModal && <CreditSOStatusCommentModal open={showModal} close={() => setShowModal(false)} type={type} />}
    </>
  );
}
