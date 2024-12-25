import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { DeleteMaterialRequest } from 'src/features/sales/pages/customers/config/CustomerApi';
// import { ChangeCustomerStatus, DeleteCustomer } from '../config/CustomerApi';
// import { handleServiceClone, handleServicesTable } from '';

const TableAction = ({ selectedItem, index, fetchList }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteMaterialRequest(selectedItem?.main_id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);  
            setOpenDelete(false);
            fetchList();
          }
        });
    }
  }, [isConfirm]);

  //   const handleCustomerStatus = (statusId) => {
  //     dispatch(ChangeCustomerStatus(statusId)).then(() => {
  //       fetchList();
  //       setMenu(null);
  //     });
  //   };

  const handleEdit = () => {
    navigate(`/buying/material-request/${selectedItem?.id}`);
    setMenu(null);
  };

  const handleClone = () => {
    // dispatch(handleServiceClone(selectedItem?.id));
    navigate(`/services/create`);
    setMenu(null);
  };

  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {/* {customers?.view && (
            <MenuItem onClick={() => navigate(`/customers/view/${selectedItem?.main_id}`)}>View</MenuItem>
          )} */}
          {customers?.edit && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
          {customers?.delete && <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>}
          {/* <MenuItem onClick={() => handleCustomerStatus(selectedItem?.main_id)}>Off User</MenuItem> */}
        </DropDown>
      )}

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default TableAction;
