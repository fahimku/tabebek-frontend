import { Delete, Edit, MoreVert } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import DropDown from './../../../../components/ui/DropDown/index';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteReferralSetting } from './config/ReferralSettingApi';
import { useDispatch } from 'react-redux';
import AddUpdateModel from "./AddUpdateModel";
const ReferralListTableAction = ({ row, fetchList }) => {

    const dispatch = useDispatch();

    const [menu, setMenu] = useState(false);
    const [show, setShow] = useState(false)
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    const handleDelete = () => {
        setOpenDeleteModal(true);
    }

    const handleEdit = () => {
        setShow(true);
    }


    useEffect(() => {
        if (isConfirm) {
            dispatch(DeleteReferralSetting(row?.id))
                .unwrap()
                .then(({ data }) => {
                    if (data?.success) {
                        setIsConfirm(false);
                        setOpenDeleteModal(false);
                        fetchList();
                    }
                });
        }
    }, [isConfirm]);


    return (
        <>
            <IconButton onClick={(event) => setMenu(event.currentTarget)} >
                <MoreVert />
            </IconButton>
            {menu && (
                <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu} >
                    <MenuItem onClick={handleEdit}>
                        <ListItemIcon>
                            <Edit fontSize='small' />
                        </ListItemIcon>
                        <ListItemText>Edit</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={handleDelete}>
                        <ListItemIcon>
                            <Delete fontSize='small' />
                        </ListItemIcon>
                        <ListItemText>Delete</ListItemText>
                    </MenuItem>
                </DropDown>
            )}
            {show && <AddUpdateModel open={show} setOpen={setShow} updateData={true} id={row?.id} fetchList={fetchList} />}
            {openDeleteModal && (
                <MuiModal size="xs" open={openDeleteModal} close={() => setOpenDeleteModal(false)} isdelete={setIsConfirm}>
                    <Typography align="center">{t('delete_confirmation_msg')}</Typography>
                </MuiModal>
            )}

        </>
    )
}

export default ReferralListTableAction