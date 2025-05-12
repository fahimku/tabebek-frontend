import { useState } from "react"
import PatientTreatmentFormData from ".//PatientTreatmentFormData"
import PatientTreatmentFormList from "./PatientTreatmentFormList"

const PatientTreatmentForm = () => {
  const [isCreate, setIsCreate] = useState(false)
  return (
    <>
      {!isCreate ? (
        <PatientTreatmentFormList setIsCreate={setIsCreate} />
      ) : (
        <PatientTreatmentFormData setIsCreate={setIsCreate} />
      )}
    </>
  )
}

export default PatientTreatmentForm