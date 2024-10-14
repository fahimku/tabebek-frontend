import React from 'react';
import MenuItem from '@mui/material/MenuItem';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import DropDown from 'src/components/ui/DropDown';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { ReOpenResumeServiceOrder } from '../../config/ServiceOrderApi';
import { useNavigate } from 'react-router-dom';
import InsuranceSOStatusCommentModal from './InsuranceSOStatusCommentModal';

export default function InsuranceServiceOrderStatus() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { insSOObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const [open, setOpen] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const [type, setType] = React.useState('');

  const handleOnHoldOrClosed = (type) => {
    setShowModal(true);
    setType(type);
    setOpen(null);
  };

  const handleReOpenOrResume = () => {
    dispatch(ReOpenResumeServiceOrder(insSOObj?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate(`/billing/view-service-order/${insSOObj?.id}`, {
            state: {
              isView: true,
              id: insSOObj?.id,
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
        {insSOObj?.status !== 'Closed' && insSOObj?.status !== 'On Hold' && (
          <MenuItem onClick={() => handleOnHoldOrClosed('On Hold')}>Hold on</MenuItem>
        )}
        {insSOObj?.status === 'On Hold' && <MenuItem onClick={() => handleReOpenOrResume()}>Resume</MenuItem>}
        {(insSOObj?.status !== 'Closed' || insSOObj?.status === 'On Hold') && (
          <MenuItem onClick={() => handleOnHoldOrClosed('Closed')}>Close</MenuItem>
        )}
        {insSOObj?.status === 'Closed' && <MenuItem onClick={() => handleReOpenOrResume()}>Re-Open</MenuItem>}
      </DropDown>
      {showModal && <InsuranceSOStatusCommentModal open={showModal} close={() => setShowModal(false)} type={type} />}
    </>
  );
}
