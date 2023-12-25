import React from 'react';
import { useState } from 'react';
import { Box, Grid, IconButton } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import VitalSigns from './components/VitalSigns';
import AllergiesAndImmunization from './components/AllergiesAndImmunization';
import PresentingComplaint from './components/PresentingComplaint';
import HistoryAndExamination from './components/HistoryAndExamination';
import AddUpdateInventigation from './components/AddUpdateInventigation';
import PrescriptionMedicine from './components/PrescriptionMedicine';
import FinalDiagnosis from './components/FinalDiagnosis';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { useForm } from 'react-hook-form';
import { handleTreatmentNote, handleVitalSigns } from '../../config/ClinicalSlice';
import { CreateAptNotes, GetTreatmentNotes } from '../../config/ClinicalApi';
import ClinicalTreatmentForm from './components/clinical-forms/ClinicalTreatmentForm';
import InPatientDrawer from './InPatientDrawer';
import InpatientSideList from './InpatientSideList';
import SoapForms from './components/SoapForms';

const InPatientTreatment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const {
    vital_sign,
    vitalSignsList,
    allergies,
    medicalHistory,
    soapNoteObj,
    chief_complaints,
    body_sites,
    hpi_remarks,
    present_illness,
    provisional_diagnosis,
    final_diagnosis,
    selectedServicesPackages,
    SingleAptClinicObj,
    singleTreatmentNoteObj,
    treatmentNotesList,
    singleNoteId,
  } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    clinical_vital_signs_module,
    clinical_allergies_module,
    clinical_medical_history_module,
    clinical_cchpi_module,
    clinical_investigation_module,
    clinical_prescription_medicine_module,
    clinical_final_diagnosis_module,
    clinical_treatment_forms_module,
  } = roleHasPermissionList;
  // console.log(roleHasPermissionList)

  const { watch, setValue, control, reset } = useForm({
    defaultValues: {
      search_template: '',
    },
  });

  const [active, setActive] = useState('vital-signs');
  const [show, setShow] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [prevNote, setPrevNote] = useState(null);
  const [tempObj, setTempObj] = useState(null);
  const [isDraft, setIsDraft] = useState(false);
  // console.log({ singleTreatmentNoteObj, selectedTemplate });

  useEffect(() => {
    setActive(hash?.split('#')[1] || 'vital-signs');
    navigate(`/clinical/patient-view/${aptId}/${patientId}#${hash?.split('#')[1] || 'vital-signs'}`);

    if (singleNoteId) {
      setSelectedTemplate(singleTreatmentNoteObj?.content?.sections);
    }
  }, [singleNoteId]);

  const handleClick = (to) => {
    navigate(`/clinical/patient-view/${aptId}/${patientId}#${to}`);
    setActive(to);
  };

  const handleSave = (status) => {
    var vitalArr = [];

    const isEmpty = Object.values(vital_sign).some((x) => x !== null && x !== '');
    if (isEmpty) {
      vitalArr = [...vitalSignsList, vital_sign];
    } else {
      vitalArr = vitalSignsList;
    }

    const index = treatmentNotesList?.findIndex((item) => item?.id === singleTreatmentNoteObj?.id);
    // let tempArr = [...treatmentNotesList];
    let tempArr = [];
    if (selectedTemplate) {
      // if (index !== -1) {
      //   tempArr[index] = {
      //     id: singleTreatmentNoteObj?.id,
      //     appointment_id: singleTreatmentNoteObj?.appointment_id || '',
      //     version_code: singleTreatmentNoteObj?.version_code || '',
      //     version_date: singleTreatmentNoteObj?.updated_at || '',
      //     patient_id: patientId || '',
      //     template_id: singleTreatmentNoteObj?.template_note_id || '',
      //     content: {
      //       sections: selectedTemplate || [],
      //     },
      //   };
      // } else {
      //   if (status !== 'Finalize') {
      //     tempArr.push({
      //       id: '',
      //       appointment_id: singleTreatmentNoteObj?.appointment_id || '',
      //       version_code: singleTreatmentNoteObj?.version_code || '',
      //       version_date: singleTreatmentNoteObj?.updated_at || '',
      //       patient_id: patientId || '',
      //       template_id: singleTreatmentNoteObj?.template_note_id || '',
      //       content: {
      //         sections: selectedTemplate || [],
      //       },
      //     });
      //   }
      // }

      tempArr.push({
        id: index !== -1 ? singleTreatmentNoteObj?.id : '',
        appointment_id: singleTreatmentNoteObj?.appointment_id || '',
        version_code: singleTreatmentNoteObj?.version_code || '',
        version_date: singleTreatmentNoteObj?.updated_at || '',
        patient_id: patientId || '',
        template_id: singleTreatmentNoteObj?.template_note_id || '',
        content: {
          sections: selectedTemplate || [],
        },
      });
    }

    console.log({ tempArr, singleTreatmentNoteObj, treatmentNotesList, selectedTemplate });

    const past_medical_history =
      medicalHistory?.past_medical_history !== null
        ? {
            title: medicalHistory?.past_medical_history,
          }
        : null;
    const past_surgical_history =
      medicalHistory?.past_surgical_history !== null
        ? {
            title: medicalHistory?.past_surgical_history,
          }
        : null;
    const birth_history =
      medicalHistory?.birth_history !== null
        ? {
            title: medicalHistory?.birth_history,
          }
        : null;
    const vaccination_history =
      medicalHistory?.vaccination_history !== null
        ? {
            title: medicalHistory?.vaccination_history,
          }
        : null;
    const past_dental_history =
      medicalHistory?.past_dental_history !== null
        ? {
            title: medicalHistory?.past_dental_history,
          }
        : null;

    const subjective_soap =
      soapNoteObj?.subjective_soap !== null
        ? {
            title: soapNoteObj?.subjective_soap,
          }
        : null;
    const objective_soap =
      soapNoteObj?.objective_soap !== null
        ? {
            title: soapNoteObj?.objective_soap,
          }
        : null;
    const assessment_soap =
      soapNoteObj?.assessment_soap !== null
        ? {
            title: soapNoteObj?.assessment_soap,
          }
        : null;
    const plan_soap =
      soapNoteObj?.plan_soap !== null
        ? {
            title: soapNoteObj?.plan_soap,
          }
        : null;

    const body = {
      appointment_id: aptId,
      patient_id: patientId,
      patient_type: SingleAptClinicObj?.patient_type,
      staff_id: SingleAptClinicObj?.staff_id,
      sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
      patient_mrn: SingleAptClinicObj?.patient_mrn,
      status: status,
      vital_sign: vitalArr,
      allergies,
      past_medical_history,
      past_surgical_history,
      birth_history,
      vaccination_history,
      past_dental_history,
      subjective_soap,
      objective_soap,
      assessment_soap,
      plan_soap,
      presenting_complaint: chief_complaints,
      body_sites,
      hpi_remarks: hpi_remarks?.title !== '' ? hpi_remarks : null,
      present_illness,
      provisional_diagnosis,
      final_diagnosis,
      cash_billing: selectedServicesPackages,
      template_note: tempArr || [],
    };

    dispatch(CreateAptNotes(body)).then(() => {
      dispatch(
        handleVitalSigns({
          type: '',
        })
      );
      setValue('search_template', null);
      dispatch(GetTreatmentNotes(aptId));
      dispatch(handleTreatmentNote({ type: 'empty', singleObj: {} }));
      setSelectedTemplate(null);
      setTempObj(null);
      setPrevNote(null);
      reset();
    });
  };

  const patientTreatmentList = [
    {
      title: 'Vital Signs',
      to: 'vital-signs',
      role: clinical_vital_signs_module?.view,
    },
    {
      title: 'Allergies',
      to: 'allergies',
      role: clinical_allergies_module?.view,
    },
    {
      title: 'Medical History',
      to: 'history-and-examination',
      role: clinical_medical_history_module?.view,
    },
    {
      title: 'CCHPI',
      to: 'complaint',
      role: clinical_cchpi_module?.view,
    },
    {
      title: 'Investigation',
      to: 'invest-proced',
      role: clinical_investigation_module?.view,
    },
    {
      title: 'Prescription Medicine',
      to: 'presc-medic',
      role: clinical_prescription_medicine_module?.view,
    },
    {
      title: 'Final Diagnosis',
      to: 'diagnosis',
      role: clinical_final_diagnosis_module?.view,
    },
    {
      title: 'Treatment Forms',
      to: 'treatment-forms',
      role: clinical_treatment_forms_module?.view,
    },
    {
      title: 'Soap Notes',
      to: 'soap-notes',
      role: clinical_treatment_forms_module?.view,
    },
  ];

  return (
    <>
      <Grid container spacing={1} marginTop={0}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/clinical" />
              {t('Treatment details')}
              <Box
                sx={{
                  display: { xs: 'block', lg: 'none' },
                }}
              >
                <InPatientDrawer patientTreatmentList={patientTreatmentList}>
                  <InpatientSideList active={active} handleClick={handleClick} />
                </InPatientDrawer>
              </Box>
            </HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text="Save as draft"
                // disabled={!isDraft}
                width="7rem"
                height="2rem"
                onClick={() => handleSave('Save')}
              />
              <MuiSubmitBtn
                text="Save as finalize"
                // disabled={isDraft}
                width="8rem"
                height="2rem"
                onClick={() => handleSave('Finalize')}
              />
              <IconButton onClick={(event) => setShow(event.currentTarget)}>
                <MoreVertIcon />
              </IconButton>
              <DropDown ddlist={list} control={show} setcontrol={setShow} />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid
          item
          xs={12}
          md={3}
          lg={2}
          xl={2}
          sx={{
            display: { xs: 'none', lg: 'block' },
          }}
        >
          <Box sx={ListWrapper}>
            <InpatientSideList active={active} handleClick={handleClick} />
          </Box>
        </Grid>
        <Grid item xs={12} lg={10} xl={10}>
          <Box sx={ListDisplay}>
            {active === 'vital-signs' && clinical_vital_signs_module?.view && <VitalSigns setIsDraft={setIsDraft} />}
            {active === 'allergies' && <AllergiesAndImmunization setIsDraft={setIsDraft} />}
            {active === 'history-and-examination' && <HistoryAndExamination setIsDraft={setIsDraft} />}
            {active === 'complaint' && <PresentingComplaint setIsDraft={setIsDraft} />}
            {active === 'invest-proced' && <AddUpdateInventigation setIsDraft={setIsDraft} />}
            {active === 'presc-medic' && <PrescriptionMedicine setIsDraft={setIsDraft} />}
            {active === 'diagnosis' && <FinalDiagnosis setIsDraft={setIsDraft} />}
            {active === 'treatment-forms' && (
              <ClinicalTreatmentForm
                watch={watch}
                control={control}
                reset={reset}
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={setSelectedTemplate}
                prevNote={prevNote}
                setPrevNote={setPrevNote}
                tempObj={tempObj}
                setTempObj={setTempObj}
                setIsDraft={setIsDraft}
              />
            )}
            {active === 'soap-notes' && <SoapForms setIsDraft={setIsDraft} />}
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default InPatientTreatment;

const list = [
  {
    id: 1,
    title: 'visit summary',
    to: '#',
  },
  {
    id: 2,
    title: 'view appointment',
    to: '#',
  },
  {
    id: 2,
    title: 'add image',
    to: '#',
  },
];

const ListWrapper = {
  height: { xs: 'auto', md: '80vh' },
  overflow: 'scroll',
  width: '100%',
  borderRadius: '5px',
  bgcolor: '#fff !important',
  margin: 'auto',
  boxShadow:
    'rgba(95, 116, 141, 0.03) 0px 2px 1px -1px, rgba(95, 116, 141, 0.04) 0px 1px 1px 0px, rgba(95, 116, 141, 0.08) 0px 1px 3px 0px',
  '& .MuiListItemText-root': {
    margin: '0 !important',
  },
};

const ListDisplay = {
  width: '100%',
  borderRadius: '5px',
  bgcolor: '#fff !important',
  margin: 'auto',
  padding: '12px',
  boxShadow:
    'rgba(95, 116, 141, 0.03) 0px 2px 1px -1px, rgba(95, 116, 141, 0.04) 0px 1px 1px 0px, rgba(95, 116, 141, 0.08) 0px 1px 3px 0px',
  height: { xs: 'auto', md: '80vh' },
  overflow: 'scroll',
};

{
  /* {active === 'history' && <History />} */
}
{
  /* {active === 'medication' && <CurrentMedication />} */
}
{
  /* {active === 'exam-form' && <ExaminationForm />} */
}
{
  /* {active === 'nurse-activity-report' && <NurseActivityReport />} */
}
{
  /* {active === 'treatment-plan' && <TreatmentPlan />} */
}
{
  /* {active === 'drug-administ' && <DrugAdministration />} */
}
{
  /* {active === 'htc-hiv' && <HtcAndHiv />} */
}
{
  /* {active === 'doctor-notes' && <DoctorNotes />} */
}
{
  /* {active === 'discharge-summary' && <DisChargeSummary />} */
}
{
  /* {active === 'nurse-note' && <NursingNote />} */
}

// {
//   title: "Current Medication",
//   to: "medication",
// },

// {
//   title: "History",
//   to: "history",
// },
// {
//   title: "Examination Form",
//   to: "exam-form",
// },
// {
//   title: "Nurse Activity Report",
//   to: "nurse-activity-report",
// },
// {
//   title: "Treatment Plan",
//   to: "treatment-plan",
// },
// {
//   title: "Drug Administration",
//   to: "drug-administ",
// },
// {
//   title: "HTC and HIV",
//   to: "htc-hiv",
// },
// {
//   title: "Doctor Notes",
//   to: "doctor-notes",
// },
// {
//   title: "Discharge Summary",
//   to: "discharge-summary",
// },
// {
//   title: "Nurse Note",
//   to: "nurse-note",
// },
// {
//   title: "Shift History",
//   to: "shift-history",
// },
// {
//   title: "Nurse Assessment",
//   to: "nurse-asst",
// },
// {
//   title: "Refer to Outside Hostipal",
//   to: "refer-outside-hsptl",
// },
// {
//   title: "Medical Certificate",
//   to: "med-cerfic",
// },
// {
//   title: "Death Details",
//   to: "death-details",
// },
// {
//   title: "Refer to in network Hospital",
//   to: "refer-network-hsptl",
// },
// {
//   title: "Referel FeedBack",
//   to: "referal-feedback",
// },
