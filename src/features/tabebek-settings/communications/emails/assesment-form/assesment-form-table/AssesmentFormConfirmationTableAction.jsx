import { MoreVert } from '@mui/icons-material'
import { Box, IconButton, MenuItem, Typography } from '@mui/material'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import DropDown from 'src/components/ui/DropDown'
import MuiModal from 'src/components/ui/MuiModal'
import { ApptConfirmationTemplatesDelete } from '../../config/CommunicationsEmailSettingApi'
import { handleApptConfirmationSettingList } from '../../config/CommunicationsEmailSettingSlice'
import { useTranslation } from 'react-i18next'

const AssesmentFormConfirmationTableAction = ({ row, handleEdit, handleClone, fetchList }) => {
    const dispatch = useDispatch();

    const { t } = useTranslation();

    const [menu, setMenu] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    useEffect(() => {
        if (isConfirm) {
            dispatch(ApptConfirmationTemplatesDelete(row?.id)).then(() => {
                dispatch(handleApptConfirmationSettingList(row?.id));
                setIsConfirm(false);
                setOpenDelete(false);
                fetchList();
            });
        }
    }, [isConfirm]);

    const handleMenu = (event) => {
        setMenu(event.currentTarget);
    };

    const handleDelete = () => {
        setOpenDelete(true);
        setMenu(null);
    };
    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <IconButton onClick={(event) => handleMenu(event)}>
                    <MoreVert />
                </IconButton>

                {menu && (
                    <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                        <MenuItem onClick={() => handleClone(row)}>Clone</MenuItem>
                        <MenuItem onClick={() => handleEdit(row)}>Edit</MenuItem>
                        <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
                    </DropDown>
                )}

                <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                    <Typography align="center">{t('delete_confirmation_msg')}</Typography>
                </MuiModal>
            </Box>
        </>
    )
}

export default AssesmentFormConfirmationTableAction