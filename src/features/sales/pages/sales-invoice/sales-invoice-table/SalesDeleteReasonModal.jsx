import { Grid, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { Delete } from '@mui/icons-material';
import { DeleteTaxInvoice } from '../config/SalesInvoiceApi';

const SalesDeleteReasonModal = ({ row, fetchList }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { handleSubmit, control, setValue } = useForm();
    const [isComment, setIsComment] = useState(false);
    const [show, setShow] = useState(false);
    const handleDeleteWithReason = (data) => {
        const body = {
            id: row?.id,
            obj: {
                business_unit_id: row?.business_unit_id,
                delete_reason: data?.delete_reason?.title,
                comment: data?.delete_comments,
                invoice_type: row?.invoice_type
            }
        };
        dispatch(DeleteTaxInvoice(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    navigate('/sales/sales-invoices');
                    setValue('delete_reason', { title: '' });
                    setValue('delete_comments', '');
                    setShow(false);
                    fetchList(0, 10);
                }
            });
    };
    return (
        <>
            <MenuItem onClick={() => setShow(true)}>
                <ListItemIcon>
                    <Delete />
                </ListItemIcon>
                <ListItemText>Delete</ListItemText>
            </MenuItem>
            <MuiDialog close={() => setShow(false)} open={show} title={t('Delete Reason')} size="xs">
                <Grid
                    container
                    spacing={2}
                    component="form"
                    marginTop
                    noValidate
                    onSubmit={handleSubmit((data) => handleDeleteWithReason(data))}
                >
                    <Grid item xs={12}>
                        <MuiAutoComplete
                            label="Reason"
                            name="delete_reason"
                            placeholder="select reason"
                            isRequired={true}
                            list={deleteReason}
                            getOptionLabel={(option) => option?.title || ''}
                            changehandler={(newValue) => {
                                if (newValue?.title === 'Others') {
                                    setIsComment(true);
                                } else {
                                    setIsComment(false);
                                }
                            }}
                            control={control}
                            rules={{
                                required: true,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <MuiTextField
                            label={t('Comment')}
                            name="delete_comments"
                            multiline={true}
                            rows={3}
                            isRequired={isComment}
                            control={control}
                            rules={{
                                required: isComment,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} textAlign="right">
                        <MuiSubmitBtn variant="contained" text="Delete" />
                    </Grid>
                </Grid>
            </MuiDialog>
        </>
    )
}

export default SalesDeleteReasonModal

const deleteReason = [
    {
        id: 64,
        title: 'Duplicate',
    },
    // {
    //   id: 65,
    //   title: 'Can’t arrive on time',
    // },
    // {
    //   id: 66,
    //   title: 'Reschedule again',
    // },
    // {
    //   id: 67,
    //   title: 'Not satisfied with staff',
    // },
    // {
    //   id: 68,
    //   title: 'Not satisfied with service',
    // },
    // {
    //   id: 69,
    //   title: 'Not satisfied with clinic',
    // },
    // {
    //   id: 70,
    //   title: 'Sickness',
    // },
    {
        id: 71,
        title: 'Others',
    },
];