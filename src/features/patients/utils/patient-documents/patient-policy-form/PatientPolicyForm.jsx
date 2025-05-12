import { useState } from "react"
import PatientPolicyFormData from "./PatientPolicyFormData"
import PatientPolicyFormList from "./PatientPolicyFormList"

const PatientPolicyForm = () => {
  const [isCreate, setIsCreate] = useState(false)
  return (
    <>
      {!isCreate ? (
        <PatientPolicyFormList setIsCreate={setIsCreate} />
      ) : (
        <PatientPolicyFormData setIsCreate={setIsCreate} />
      )}
    </>
  )
}

export default PatientPolicyForm