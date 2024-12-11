import { MoreVert } from '@mui/icons-material';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import { DeleteRole, GetRolesList } from '../config/RolesApi';
import MuiModal from 'src/components/ui/MuiModal';

const ManageRoleActionTable = ({ item, body }) => {
    const { t } = useTranslation();
    const [menu, setMenu] = useState(null);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [openDelete, setOpenDelete] = useState(false)
    const dispatch = useDispatch()
    const [actionId, setActionId] = useState('');
    const [isConfirm, setIsConfirm] = useState(false);
    const handleMenu = (event) => {
        setMenu(event.currentTarget);
    };
    useEffect(() => {
        if (isConfirm) {
            dispatch(DeleteRole(actionId)).then(() => {
                dispatch(GetRolesList(body));
                setIsConfirm(false);
                setOpenDelete(false);
            });
        }
    }, [isConfirm]);
    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }} >
                <IconButton onClick={e => handleMenu(e)} >
                    <MoreVert />
                </IconButton>
            </Box>
            {menu && (
                <DropDown ddlist={[]} width="7rem" control={menu} setcontrol={setMenu}>
                    <MenuItem onClick={() => navigate(`/users/roles/update/${item?.id}`)}>Edit</MenuItem>
                    <MenuItem onClick={() => {
                        setActionId(item.id);
                        setOpenDelete(true);
                    }}>Delete</MenuItem>
                </DropDown>
            )}
            {openDelete && (
                <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                    <Typography align="center">{t('delete_confirmation_msg')}</Typography>
                </MuiModal>
            )}
        </>
    )
}

export default ManageRoleActionTable