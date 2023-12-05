import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { GetServicesClinicNotes } from "../config/ClinicalApi";
import AllergyAndHabits from "../utils/nursingUtils/AllergyAndHabits";
import MedicalHistory from "../utils/nursingUtils/MedicalHistory";
import VitalSign from "../utils/nursingUtils/VitalSign";

const Nursing = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const patientId = pathname?.split("/")[3];
  // const aptId = pathname?.split("/")[4];
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { aptNursingNotesList } = useSelector(
    (state) => state.ClinicalSlice
  );
  // console.log(aptNursingNotesList)
  
  useEffect(() => {
    dispatch(GetServicesClinicNotes(patientId));
  }, []);

  return (
    <>
      <VitalSign />
      <AllergyAndHabits />
      <MedicalHistory />
    </>
  );
};

export default Nursing;
