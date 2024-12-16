import { t } from "i18next"
import MuiSideModal from "src/components/ui/MuiSideModal"
import PatientTreatmentFormsModalTable from "./PatientTreatmentFormsModalTable"

const PatientTreatmentFormsModal = ({ open, close, tempType }) => {
    return (
        <>
            <MuiSideModal open={open} close={close} title={t("Treatment Form")} width={40}>
                <PatientTreatmentFormsModalTable tempType={tempType} close={close} />
            </MuiSideModal>
        </>
    )
}

export default PatientTreatmentFormsModal