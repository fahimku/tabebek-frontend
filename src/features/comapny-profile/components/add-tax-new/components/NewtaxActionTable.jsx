import { MoreVert } from '@mui/icons-material'
import { Box, IconButton, MenuItem, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import AddUpdateTaxNew from './AddUpdateTaxNew';
import { DeleteTaxApplied, GetTaxApplied } from 'src/features/comapny-profile/config/CompanyProfileApi';
import MuiModal from 'src/components/ui/MuiModal';

const NewtaxActionTable = ({ item, body }) => {
    const { t } = useTranslation();
    const [menu, setMenu] = useState(null);
    const [open, setOpen] = useState(false);
    const [openDelete, setOpenDelete] = useState(false)
    const dispatch = useDispatch()
    const [actionId, setActionId] = useState('');
    const [isConfirm, setIsConfirm] = useState(false);
    const [addTaxObj, setAddTaxObj] = useState({
        precentage: '',
        description: '',
        exclude_nationality: [],
        account_type: '',
        is_inclusive: false,
    });
    useEffect(() => {
        if (isConfirm) {
            dispatch(DeleteTaxApplied(actionId)).then(() => {
                dispatch(GetTaxApplied(body));
                setAddTaxObj({
                    precentage: '',
                    description: '',
                    exclude_nationality: [],
                    account_type: '',
                });
                setIsConfirm(false);
                setOpenDelete(false);
            });
        }
    }, [isConfirm]);
    const handleMenu = (event) => {
        setMenu(event.currentTarget);
    };
    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }} >
                <IconButton onClick={e => handleMenu(e)} >
                    <MoreVert />
                </IconButton>
            </Box>

            {menu && (
                <DropDown ddlist={[]} width="7rem" control={menu} setcontrol={setMenu}>
                    <MenuItem onClick={() => setOpen(true)}>Edit</MenuItem>
                    <MenuItem onClick={() => {
                        setActionId(item.id);
                        setOpenDelete(true);
                    }}>Delete</MenuItem>
                </DropDown>
            )}
            {open && <AddUpdateTaxNew open={open} addTaxObj={addTaxObj} setAddTaxObj={setAddTaxObj} close={() => setOpen(false)} item={item} mode={"Edit"} />}
            {openDelete && (
                <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                    <Typography align="center">{t('delete_confirmation_msg')}</Typography>
                </MuiModal>
            )}
        </>
    )
}

export default NewtaxActionTable