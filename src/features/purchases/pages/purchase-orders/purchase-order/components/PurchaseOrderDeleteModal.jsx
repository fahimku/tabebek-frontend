import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { DeletePurchaseOrder } from '../config/PurchaseOrderApi';
import { toast } from 'react-toastify';



const PurchaseOrderDeleteModal = ({ show,close  , row , fetchList , body}) => {
    const dispatch = useDispatch();
    const { handleSubmit, control, setValue } = useForm({
        defaultValues: {
            delete_reason: '',
            delete_comments: '',
        },
    });

    const [isComment, setIsComment] = useState(false);

    const handleDeleteWithReason = (data) => {
        const deleteBody = {
            id: row?.id,
            obj: {
                delete_reason: data?.delete_reason?.title,
                delete_comment: data?.delete_comments,
            },
        };
        dispatch(DeletePurchaseOrder(deleteBody)).unwrap().then(({ data }) => {
            if (data?.success) {
                fetchList(body)
                close();
                setValue("delete_comments", ""),
                setValue("delete_reason", "");
                toast.success(data?.message);
            }
        })
    };

    return (
        <MuiDialog close={close} open={show} title={t('Delete reason')} size="xs">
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
                        // disableClearable={true}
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
                        isRequired={isComment}
                        rows={3}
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
    );
};

export default PurchaseOrderDeleteModal;
const deleteReason = [
    {
        id: 64,
        title: 'Busy',
    },
    {
        id: 65,
        title: 'Can’t arrive on time',
    },
    {
        id: 66,
        title: 'Reschedule again',
    },
    {
        id: 67,
        title: 'Not satisfied with staff',
    },
    {
        id: 68,
        title: 'Not satisfied with service',
    },
    {
        id: 69,
        title: 'Not satisfied with clinic',
    },
    {
        id: 70,
        title: 'Sickness',
    },
    {
        id: 71,
        title: 'Others',
    },
];

// const body2 = {
//   appointment_id: aptid,
//   start_point: 0,
//   limit: 10,
// };
// dispatch(GetSingleBillingAppointment(body2));
