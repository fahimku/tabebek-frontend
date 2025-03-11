import { Box, Button, DialogActions, Grid, TextField, Typography } from "@mui/material"
import MuiDialog from "../../../components/form/MuiDialog"
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn"
import MuiTextField from "../../../components/form/MuiTextField"
import { useForm } from "react-hook-form"
import FindPatientInput from "./transfer-balance-modal/FindPatientInput"
import { useState } from "react"
import { t } from "i18next"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"
import { useDispatch } from "react-redux"
import { MergePatientFile } from "../config/PatientApi"

const PatientProfileMergeModal = ({ open, close, singlePatientView }) => {
    const { id } = useParams();
    const [patient, setPatient] = useState(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState(false);
    const { control, handleSubmit } = useForm({
        defaultValues: {
            delete: "",
            from_patient_id: "",
            to_patient_id: '',
            from_patient_name: "",
            to_patient_name: ""
        }
    })

    const handleSubmitMerge = data => {
        const body = {
            from_patient_id: id,
            to_patient_id: data?.to_patient_id?.id,
            from_patient_name: `${singlePatientView?.first_name || ''} ${singlePatientView?.family_name || ''
                }`,
            to_patient_name: `${data?.to_patient_id?.first_name || ''} ${data?.to_patient_id?.family_name || ''
                }`,

        }

        if (!data?.to_patient_id) {
            toast.warning("Please, choose the patient that need to merge");
            return;
        } else if (!data?.delete || data?.delete !== "delete") {
            setError(true);
            return;
        }
        dispatch(MergePatientFile(body)).unwrap().then(({ data }) => {
            if (data?.success) {
                setError(false);
                close();
                navigate("/patient")
            }
        })
    }

    return (
        <MuiDialog open={open} close={close} size="sm" title="Permanently Merge Patient File" >
            <Grid container marginTop component="form" spacing={2} noValidate onSubmit={handleSubmit(data => handleSubmitMerge(data))}  >
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="from_patient_id"
                        label={t('From')}
                        disabled={true}
                        inputValue={`${singlePatientView?.patient_mrn || ''} - ${singlePatientView?.first_name || ''} ${singlePatientView?.family_name || ''
                            }`}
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

                        <Typography color="primary"><span style={{ color: "#000", marginRight: "2px" }} >Type </span> <strong> "delete" </strong><span style={{ color: "#000", marginLeft: "2px" }} > to confirm</span></Typography>
                    </Grid>
                    <Grid item xs={6} sx={{ border: t => `2px solid ${error ? t.palette.error.light : "transaprent"}`, borderRadius: 1.25 }}>
                        <MuiTextField
                            name="delete"
                            placeholder="delete"
                            control={control}

                            rules={{
                                required: false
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