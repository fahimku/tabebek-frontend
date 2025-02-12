import React, { useState } from 'react'
import PatientAttendanceFormList from './patient-attendance-form/PatientAttendanceFormList'
import PatientAttendanceFormData from './patient-attendance-form/PatientAttendanceFormData'

const PatientAttendanceForm = () => {
    const [isCreate , setIsCreate] = useState(false)
  return (
      <>
          {!isCreate ? (
              <PatientAttendanceFormList setIsCreate={setIsCreate} />
          ) : (
              <PatientAttendanceFormData setIsCreate={setIsCreate} />
        )}
      </>
  )
}

export default PatientAttendanceForm