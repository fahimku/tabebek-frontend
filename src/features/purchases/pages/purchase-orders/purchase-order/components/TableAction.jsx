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
import PurchaseOrderDeleteModal from './PurchaseOrderDeleteModal';

const TableAction = ({ selectedItem, fetchList , body }) => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false)

  
  const handleDelete = () => {
    setOpenDeleteModal(true);
  }

  const close = ()=>{
    setOpenDeleteModal(false)
  }
  const handleEdit = () => {
    navigate(`/buying/purchase-orders/${selectedItem?.id}`);

    setMenu(null);
  };
  const handleApproved = () => {
    navigate(`/buying/purchase-orders-view/${selectedItem?.id}`);
    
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
          {selectedItem?.status === "Draft" &&  <MenuItem onClick={() => handleEdit()}>
            <ListItemIcon>
              <Edit fontSize='small' />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>}
          
          {selectedItem?.status !== "Draft" &&  <MenuItem onClick={() => handleApproved()}>
            <ListItemIcon>
              <Visibility fontSize='small' />
            </ListItemIcon>
            <ListItemText>View</ListItemText>
            </MenuItem>
            }
            
          {selectedItem?.status === "Draft" && <MenuItem onClick={handleDelete}>
            <ListItemIcon >
              <Delete fontSize='small' />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>}
        </DropDown>
      )}

     
        <PurchaseOrderDeleteModal row={selectedItem} show={openDeleteModal} close={close} fetchList={fetchList} body={body} />
      
    </>
  );
};

export default TableAction;
