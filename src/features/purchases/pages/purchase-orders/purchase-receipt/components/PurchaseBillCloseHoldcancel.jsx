
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';



const PurchaseBillCloseHoldcancellModal = ({ show, close, row, status, setStatus }) => {
    const dispatch = useDispatch();
    const { handleSubmit, control, setValue } = useForm({
        defaultValues: {
            comment: '',
        },
    });



    const handleCloseHold = (data) => {
        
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

export default PurchaseBillCloseHoldcancellModal;



