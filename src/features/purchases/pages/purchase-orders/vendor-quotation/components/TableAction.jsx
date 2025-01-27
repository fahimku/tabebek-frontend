import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Delete, Edit, Visibility } from '@mui/icons-material';
import { DeleteVendorQoutation } from '../config/VendorQoutationApi';
// import { ChangeCustomerStatus, DeleteCustomer } from '../config/CustomerApi';
// import { handleServiceClone, handleServicesTable } from '';

const TableAction = ({ selectedItem, body, fetchList }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteVendorQoutation(selectedItem?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);
            setOpenDelete(false);
            fetchList(body);
          }
        });
    }
  }, [isConfirm]);


  const handleEdit = () => {
    navigate(`/buying/vendor-quotations/${selectedItem?.id}`);
    
    setMenu(null);
  };
  
  
  const handleView = () => {
    navigate(`/buying/vendor-quotations-view/${selectedItem?.id}`);
    setMenu(null);
  }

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
          {selectedItem?.status === "Draft" && <MenuItem onClick={() => handleEdit()}>
            <ListItemIcon>
              <Edit fontSize='small' />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>}
          {selectedItem?.status !== "Draft" && <MenuItem onClick={() => handleEdit()}>
            <ListItemIcon>
              <Visibility fontSize='small' />
            </ListItemIcon>
            <ListItemText>View</ListItemText>
          </MenuItem>}
          {selectedItem?.status === "Draft" && <MenuItem onClick={() => handleDelete()}>
            <ListItemIcon>
              <Delete fontSize='small' />
            </ListItemIcon>
            <ListItemText>
              Delete
            </ListItemText>
          </MenuItem>}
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
