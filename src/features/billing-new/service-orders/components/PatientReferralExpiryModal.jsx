import {
    Button,
    Typography,
    Grid
} from '@mui/material';
import { t } from 'i18next';
import MuiDialog from "src/components/form/MuiDialog";
const PatientReferralExpiryModal = ({ open, onContinue, onCancel }) => {
    return (
        <MuiDialog
            open={open}
            size="xs"
        >
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Typography variant="subtitle1" color="secondary">
                        This Patient Referral is Expiry or Inactive ,
                        Do you need to continue ?
                    </Typography>
                </Grid>
                <Grid item xs={12} textAlign={"right"} >
                    <Button variant="outlined" sx={{ mr: 2 }} onClick={onCancel} >
                        cancel
                    </Button>
                    <Button variant="contained" onClick={onContinue} >
                        continue
                    </Button>
                </Grid>
            </Grid>

        </MuiDialog>
    );
};

// PatientReferralExpiryModal.propTypes = {
//     open: PropTypes.bool.isRequired,
//     onClose: PropTypes.func.isRequired,
//     onContinue: PropTypes.func.isRequired,
//     onCancel: PropTypes.func.isRequired
// };

export default PatientReferralExpiryModal;