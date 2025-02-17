import { useState } from "react"
import PatientConsentFormData from "./PatientConsentFormData"
import PatientConsentFormList from "./PatientConsentFormList"

const PatientConsentsForm = () => {
  const [isCreate, setIsCreate] = useState(false)
  return (
    <>
      {!isCreate ? (
        <PatientConsentFormList setIsCreate={setIsCreate} />
      ) : (
        <PatientConsentFormData setIsCreate={setIsCreate} />
      )}
    </>
  )
}

export default PatientConsentsForm