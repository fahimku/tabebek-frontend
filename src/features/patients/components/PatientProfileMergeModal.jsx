import { Box, Button, DialogActions, Grid, TextField, Typography } from "@mui/material"
import MuiDialog from "../../../components/form/MuiDialog"
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn"
import MuiTextField from "../../../components/form/MuiTextField"
import { useForm } from "react-hook-form"
import FindPatientInput from "./transfer-balance-modal/FindPatientInput"
import { useState } from "react"
import { t } from "i18next"

const PatientProfileMergeModal = ({ open, close }) => {
    const [patient, setPatient] = useState(null);
    const { control, handleSubmit } = useForm({
        defaultValues: {
            delete: "",
            from_patient_id: "",
            to_patient_id: '',
            from_patient_name: "",
            to_patient_name: ""
        }
    })

    const handleSubmitMereg = data => {
        console.log(data)
    }

    return (
        <MuiDialog open={open} close={close} size="sm" title="Permanently Merge Patient File" >
            <Grid container marginTop component="form" spacing={2} noValidate onSubmit={() => handleSubmit(data => handleSubmitMereg(data))}  >
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="from_patient_id"
                        label={t('From')}
                        disabled={true}
                        inputValue={`Ahmed`}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <FindPatientInput name="to_patient_id" label="To" setPatient={setPatient} control={control} />

                </Grid>
                <Grid item xs={12}>
                    <Typography color="primary">
                        <span style={{ color: "#000" }}>You are about to permanently merge and all its contents.
                            You will not be able to recover this file.{' '}</span>
                        <strong >This operation can't be undone.</strong>
                    </Typography>
                </Grid>
                <Box sx={{ display: "flex", alignItems: "center", mt: 2, width: "100%" }}>
                    <Grid item xs={1} />
                    <Grid item xs={5} >

                        <Typography color="primary"><span style={{ color: "#000" }} >Type</span> <strong> "delete" </strong><span style={{ color: "#000" }} > to confirm</span></Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <MuiTextField
                            name="delete"
                            placeholder="delete"
                            control={control}
                            rules={{
                                required: true
                            }}
                        />
                    </Grid>
                </Box>
                <Grid item xs={12} textAlign={"right"}>
                    <Button variant="outlined" onClick={close}>Cancel</Button>
                    <MuiSubmitBtn text={"Merge"} variant={"contained"} />

                </Grid>
            </Grid>
        </MuiDialog>

    )
}

export default PatientProfileMergeModal