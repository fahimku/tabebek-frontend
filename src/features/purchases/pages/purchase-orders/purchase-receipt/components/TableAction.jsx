import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Delete, Edit, Visibility } from '@mui/icons-material';
import PurchaseReceiptDeleteModal from './PurchaseReceiptDeleteModal';

const TableAction = ({ row, fetchList, body }) => {


    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [menu, setMenu] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false)


    const handleDelete = () => {
        setOpenDeleteModal(true);
    }

    const close = () => {
        setOpenDeleteModal(false)
    }
    const handleEdit = () => {
        navigate(`/buying/purchase-receipt/${row?.id}`);

        setMenu(null);
    };
    const handleApproved = () => {
        navigate(`/buying/purchase-view-receipt/${row?.id}`);

        setMenu(null);
    };




    return (
        <>
            <IconButton onClick={(event) => setMenu(event.currentTarget)}>
                <MoreVertIcon />
            </IconButton>

            {menu && (
                <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                    
                    {row?.status === "Draft" && <MenuItem onClick={() => handleEdit()}>
                        <ListItemIcon>
                            <Edit fontSize='small' />
                        </ListItemIcon>
                        <ListItemText>Edit</ListItemText>
                    </MenuItem>}

                    {row?.status !== "Draft" && <MenuItem onClick={() => handleApproved()}>
                        <ListItemIcon>
                            <Visibility fontSize='small' />
                        </ListItemIcon>
                        <ListItemText>View</ListItemText>
                    </MenuItem>
                    }

                    {row?.status === "Draft" && <MenuItem onClick={handleDelete}>
                        <ListItemIcon >
                            <Delete fontSize='small' />
                        </ListItemIcon>
                        <ListItemText>Delete</ListItemText>
                    </MenuItem>}
                </DropDown>
            )}


            <PurchaseReceiptDeleteModal row={row} show={openDeleteModal} close={close} fetchList={fetchList} body={body} />

        </>
    );
};

export default TableAction;
