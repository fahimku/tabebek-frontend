import { IconButton, Typography, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
// import { deletePaymentMethod, getPaymentMode } from './config/ModeOfPaymentApi';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ViewBulkAppointment } from '../../config/BulkAppointmentApi';
import ViewBulkCompletedModal from '../../components/ViewBulkCompletedModal';
// import UpdateBulkApptModal from './UpdateBulkApptModal';

const ActionComplete = ({ index, selectedItem, fetchList, isDisabled }) => {
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [menu, setMenu] = useState(false);
  const [show, setShow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isConfirm) {
      // dispatch(deletePaymentMethod(selectedItem?.id)).then(() => {
      //   dispatch(getPaymentMode());
      // });

      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleViewBulk = () => {
    setShow(true);
    dispatch(ViewBulkAppointment(selectedItem?.id));
    // .unwrap()
    // .then(({ selectedItem }) => {
    //   if (selectedItem?.success) {
    //   }
    // });
  };

  return (
    <>
      <div>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                handleViewBulk();
                setMenu(null);
              }}
            >
              View
            </MenuItem>
            <MenuItem
              disabled={isDisabled}
              onClick={() => {
                setMenu(null);
                setIsOpen(true);
                const state = { updateSelectedItem: selectedItem };
                navigate('/bulk-appointment-update', { state });
              }}
            >
              Edit
            </MenuItem>
          </DropDown>
        )}
        {openDelete && (
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        )}
      </div>

      {/* <UpdateBulkAppoint
        selectedItem={selectedItem}
        fetchList={fetchList}
        setShow={setShow}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      /> */}

      {show && <ViewBulkCompletedModal {...{ setShow, show, selectedItem }} />}
    </>
  );
};
export default ActionComplete;
