import { MoreVert } from '@mui/icons-material'
import { Box, IconButton, MenuItem, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import DropDown from 'src/components/ui/DropDown';
import AddUpdatePaymentTerms from './AddUpdatePaymentTerms';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import { DeletePaymentTerms, GetPaymentTerms } from 'src/features/comapny-profile/config/CompanyProfileApi';
import { useTranslation } from 'react-i18next';
import { t } from 'i18next';

const PaymentTermsActionTable = ({ item, body }) => {
    const { t } = useTranslation();
    const [menu, setMenu] = useState(null);
    const [open, setOpen] = useState(false);
    const [openDelete, setOpenDelete] = useState(false)
    const dispatch = useDispatch()
    const [actionId, setActionId] = useState('');
    const [isConfirm, setIsConfirm] = useState(false);
    useEffect(() => {
        if (isConfirm) {
            dispatch(DeletePaymentTerms(actionId)).then(() => {
                dispatch(GetPaymentTerms(body));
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
                {menu && (
                    <DropDown ddlist={[]} width="7rem" control={menu} setcontrol={setMenu}>
                        <MenuItem onClick={() => setOpen(true)}>{t("edit")}</MenuItem>
                        <MenuItem onClick={() => {
                            setActionId(item.id);
                            setOpenDelete(true);
                        }}>{t("delete")}</MenuItem>
                    </DropDown>
                )}
            </Box>
            {open && <AddUpdatePaymentTerms open={open} mode={"Edit"} close={() => setOpen(false)} item={item} body={body} />}
            {openDelete && (
                <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                    <Typography align="center">{t('delete_confirmation_msg')}</Typography>
                </MuiModal>
            )}
        </>
    )
}

export default PaymentTermsActionTable