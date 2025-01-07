import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { DeleteService, RestoreSoftDelete } from '../config/ServicesApi';
import { handleServicesTable } from '../config/ServiceSlice';
import { useNavigate } from 'react-router-dom';

const ExpiredTableAction = ({ selectedItem, fetchList }) => {
    const dispatch = useDispatch();

    const navigate = useNavigate();

    const [menu, setMenu] = useState(false);
    const [openRestore, setOpenRestore] = useState(false);
    const [isConfirmRestore, setIsConfirmRestore] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
        if (isConfirm) {
            dispatch(
                DeleteService({
                    actionId: selectedItem?.id,
                    type: 'forceDelete',
                })
            )
                .unwrap()
                .then(({ data: { success } }) => {
                    if (success) {
                        setOpenDelete(false);
                        fetchList();
                    }
                });
        }
    }, [isConfirm]);

    // useEffect(() => {
    //     if (isConfirmRestore) {
    //         dispatch(RestoreSoftDelete(selectedItem?.id))
    //             .unwrap()
    //             .then(({ data }) => {
    //                 if (data?.success) {
    //                     dispatch(
    //                         handleServicesTable({
    //                             sId: selectedItem?.id,
    //                             flag: 'Expire',
    //                         })
    //                     );
    //                     setIsConfirmRestore(false);
    //                     setOpenRestore(false);
    //                 }
    //             });
    //     }
    // }, [isConfirmRestore]);

    // const handleRestore = () => {
    //     setMenu(null);
    //     setOpenRestore(true);
    // };
    const handleDelete = () => {
        setMenu(null);
        setOpenDelete(true);
    };
    const handleEdit = () => {
        navigate(`/services/update/${selectedItem?.id}`);
        setMenu(null);
    };

    return (
        <>
            <IconButton onClick={(event) => setMenu(event.currentTarget)}>
                <MoreVertIcon />
            </IconButton>

            {menu && (
                <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                    {/* <MenuItem onClick={() => handleRestore()}>{t('restore')}</MenuItem> */}
                    <MenuItem onClick={() => handleEdit()}>{t('edit')}</MenuItem>
                    <MenuItem onClick={() => handleDelete()}>{t('delete')}</MenuItem>
                </DropDown>
            )}

            {/* {openRestore && (
                <MuiModal
                    size="xs"
                    text2={'Restore'}
                    open={openRestore}
                    close={() => setOpenRestore(false)}
                    isdelete={setIsConfirmRestore}
                >
                    <Typography align="center">{t('Are you sure you want to Restore?')}</Typography>
                </MuiModal>
            )} */}
            {openDelete && (
                <MuiModal size="xs" open={open} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                    <Typography align="center">{t('delete_confirmation_msg')}</Typography>
                </MuiModal>
            )}
        </>
    );
};

export default ExpiredTableAction;
