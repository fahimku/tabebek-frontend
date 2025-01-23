
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { toast } from 'react-toastify';
import { CancelStatusPurchaseOrder, CloseOnHoldStatusPurchaseOrder, ViewPurchaseOrder } from '../config/PurchaseOrderApi';



const PurchaseOrderCloseHoldModal = ({ show, close, row,status, setStatus }) => {
    const dispatch = useDispatch();
    const { handleSubmit, control, setValue } = useForm({
        defaultValues: {
            comment: '',
        },
    });



    const handleCloseHold = (data) => {
        const closeHoldBody = {
            id: row?.id,
            ...(status !=="" && {status}),
            comment: data?.comment,

        };
        dispatch(status !== "" ? CloseOnHoldStatusPurchaseOrder(closeHoldBody) : CancelStatusPurchaseOrder(closeHoldBody)).unwrap().then(({ data }) => {
            if (data?.success) {
                close();
                status !== "" && setStatus("");
                setValue("comment", ""),
                toast.success(data?.message);
                dispatch(ViewPurchaseOrder(row?.id))
            }
        })
    };

    return (
        <MuiDialog close={close} open={show} title={status === "On Hold" ? t("On Hold Reason") : status === "Closed" ? t("On Closed Reason") : t("On Cancelled Reason")} size="xs">
            <Grid
                container
                spacing={2}
                component="form"
                marginTop
                noValidate
                onSubmit={handleSubmit((data) => handleCloseHold(data))}
            >
                <Grid item xs={12}>
                    <MuiTextField
                        label={t('Comment')}
                        name="comment"
                        multiline={true}
                        isRequired={true}
                        rows={3}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} textAlign="right">
                    <MuiSubmitBtn variant="outlined" text="save" />
                </Grid>
            </Grid>
        </MuiDialog>
    );
};

export default PurchaseOrderCloseHoldModal;
const deleteReason = [
    {
        id: 64,
        title: 'On Hold',
    },
    {
        id: 65,
        title: 'Closed',
    },
];

// const body2 = {
//   appointment_id: aptid,
//   start_point: 0,
//   limit: 10,
// };
// dispatch(GetSingleBillingAppointment(body2));
