import React from 'react';
import { useState } from 'react';
import { Box, Divider, Grid, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import VitalSignView from '../../../medical-records/view-blocks/VitalSignView.jsx';
import AllergyView from '../../../medical-records/view-blocks/AllergyView';
import CheifComplaintView from '../../../medical-records/view-blocks/CheifComplaintView';
import MedicalHistoryView from '../../../medical-records/view-blocks/MedicalHistoryView';
import InvestigationView from '../../../medical-records/view-blocks/InvestigationView';
import FinalDiagnososView from '../../../medical-records/view-blocks/FinalDiagnososView';
import { useSelector } from 'react-redux';
import TreatmentForms from '../../../medical-records/view-blocks/TreatmentForms';
import SoapFormsView from '../../../medical-records/view-blocks/SoapFormsView';
import NoteFormView from '../../../medical-records/view-blocks/NoteFormView.jsx';
import DocumentView from '../../../medical-records/view-blocks/DocumentView.jsx';
import InvoiceToolbar from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/InvoiceToolbar.js';
import VitalSignsPrint from '../../invoices/InvoiceVitalSigns.jsx';
import {
  GetClinicalAllergiesViewPrint,
  GetClinicalAppointmentNotesViewPrint,
  GetClinicalFinalDiagosisViewPrint,
  GetClinicalMedicalhistoryViewPrint,
  GetClinicalPresentComplaintPrintView,
  GetClinicalSoapNoteHistoryPrintView,
  GetSingleServiceOrderAppointmentViewPrint,
  SingleAptClinicVitalSignsViewPrint,
  getDoctorClinicComment,
  getDoctorClinicCommentPrint,
} from 'src/features/clinical/config/ClinicalApi.js';
import { useDispatch } from 'react-redux';
import InvoiceAllergies from '../../invoices/InvoiceAllergies.jsx';
import InvoiceMedicalHistory from '../../invoices/InvoiceMedicalHistory.jsx';
import InvoiceSoapNotes from '../../invoices/InvoiceSoapNotes.jsx';
import InvoiceNotes from '../../invoices/InvoiceNotes.jsx';
import InvoiceDiagnosis from '../../invoices/InvoiceDiagnosis.jsx';
import InvoiceInvestigation from '../../invoices/InvoiceInvestigation.jsx';
import InvoiceCCHPI from '../../invoices/InvoiceCCHPI.jsx';
import RefreelView from '../../../medical-records/view-blocks/ReferralView.jsx';
import ReferralView from '../../../medical-records/view-blocks/ReferralView.jsx';
import CommentTableView from '../../../medical-records/view-blocks/CommentTableView.jsx';
import InvoiceComments from '../../invoices/InvoiceComments.jsx';
import InvoiceNewToolbar from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/InvoiceNewToolbar.js';

const SummaryView = ({ apptId, item }) => {
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const dispatch = useDispatch();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);  

  const {
    vital_sign,
    // vitalSignsList,
    allergiesViewPrint,
    vitalSignsListViewPrint,
    body_sites_view_print,
    hpi_remarks_view_print,
    present_illness_view_print,
    provisional_diagnosis_view_print,
    chief_complaints_view_print,
    medicalHistoryViewPrint,
    clinic_comment_view_print,
    doctor_clinic_comments_print,
    soapNoteObjPrintView,
    final_diagnosis,
    SingleAptClinicObj,
    selectedServicesAndPackagesViewPrint,
  } = useSelector((state) => state.ClinicalSlice);
  const {
    clinical_vital_signs_module,
    clinical_allergies_module,
    clinical_medical_history_module,
    clinical_cchpi_module,
    clinical_investigation_module,
    clinical_prescription_medicine_module,
    clinical_final_diagnosis_module,
    clinical_treatment_forms_module,
    clinical_soap_notes,
    clinical_notes,
    clinical_medicines,
    clinical_documents,
    clinical_comments,
    clinical_consent_forms
  } = roleHasPermissionList;

  const [active, setActive] = useState();
  const [vitalSignsList, setVitalSignsList] = useState();

  useEffect(() => {
    setActive(hash?.split('#')[1] || 'vital-signs');
    navigate(`/clinical/patient-view/${aptId}/${patientId}#${hash?.split('#')[1] || 'vital-signs'}`);
  }, []);

  const handleClick = (to) => {
    navigate(`/clinical/patient-view/${aptId}/${patientId}#${to}`);
    setActive(to);
  };

  const patientTreatmentList = [
    {
      title: 'Vital Signs',
      to: 'vital-signs',
      hasAccess: clinical_vital_signs_module?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(SingleAptClinicVitalSignsViewPrint(apptId));
          }}
        >
          <VitalSignsPrint
            invoice={SingleAptClinicObj}
            tableData={vitalSignsListViewPrint}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Allergies',
      to: 'allergies',
      hasAccess: clinical_allergies_module?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(GetClinicalAllergiesViewPrint(apptId));
          }}
        >
          <InvoiceAllergies invoice={SingleAptClinicObj} tableData={allergiesViewPrint} printedName={userData?.name} />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Medical History',
      to: 'history-and-examination',
      hasAccess: clinical_medical_history_module?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(GetClinicalMedicalhistoryViewPrint(apptId));
          }}
        >
          <InvoiceMedicalHistory
            invoice={SingleAptClinicObj}
            data={medicalHistoryViewPrint}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },

    {
      title: 'CCHPI',
      to: 'complaint',
      hasAccess: clinical_cchpi_module?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(GetClinicalPresentComplaintPrintView(apptId));
          }}
        >
          <InvoiceCCHPI
            invoice={SingleAptClinicObj}
            {...{
              body_sites: body_sites_view_print,
              hpi_remarks: hpi_remarks_view_print,
              present_illness: present_illness_view_print,
              provisional_diagnosis: provisional_diagnosis_view_print,
              chief_complaints: chief_complaints_view_print,
            }}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },

    // {
    //   title: "History",
    //   to: "history",
    // },
    // {
    //   title: "Examination Form",
    //   to: "exam-form",
    // },Procedure
    {
      title: 'Investigation',
      to: 'invest-proced',
      hasAccess: clinical_investigation_module?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(
              GetSingleServiceOrderAppointmentViewPrint({
                appointment_id: apptId,
                business_unit_id: logedinBusinessunitList[0]?.id,
                bill_type: SingleAptClinicObj?.patient_type,
                practitioner_id: SingleAptClinicObj?.staff_id,
                patient_id: SingleAptClinicObj?.id,
                gender: SingleAptClinicObj?.gender,
                type: SingleAptClinicObj?.class_relation_id ? 'Service Order' : 'Appointment',
              })
            );
          }}
        >
          <InvoiceInvestigation
            invoice={SingleAptClinicObj}
            tableData={selectedServicesAndPackagesViewPrint}
            SingleAptClinicObj={SingleAptClinicObj}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    // {
    //   title: 'Prescription Medicine',
    //   to: 'presc-medic',
    //   hasAccess: clinical_prescription_medicine_module?.view,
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
    {
      title: 'Final Diagnosis',
      to: 'diagnosis',
      hasAccess: clinical_final_diagnosis_module?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(GetClinicalFinalDiagosisViewPrint(apptId));
          }}
        >
          <InvoiceDiagnosis invoice={SingleAptClinicObj} tableData={final_diagnosis} printedName={userData?.name} />
        </InvoiceNewToolbar>
      ),
    },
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
    {
      title: 'Assessment Forms',
      to: 'treatment-forms',
      hasAccess: clinical_treatment_forms_module?.view,
    },
    {
      title: 'SOAP Notes',
      to: 'soap-notes',
      hasAccess: clinical_soap_notes?.view,
      print: (
        <InvoiceNewToolbar
          handleOpen={() => {
            dispatch(GetClinicalSoapNoteHistoryPrintView(apptId));
          }}
        >
          <InvoiceSoapNotes
            invoice={SingleAptClinicObj}
            data={soapNoteObjPrintView}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Other Notes',
      to: 'notes',
      hasAccess: clinical_notes?.view,
      print: (
        <InvoiceToolbar
          handleOpen={() => {
            dispatch(GetClinicalAppointmentNotesViewPrint(apptId));
          }}
        >
          <InvoiceNotes invoice={SingleAptClinicObj} data={clinic_comment_view_print} printedName={userData?.name} />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Referral',
      to: 'referral',
      hasAccess: clinical_treatment_forms_module?.view,
      print: <></>,
    },
    {
      title: 'Documents',
      to: 'documents',
      hasAccess: clinical_documents?.view,
    },
    {
      title: 'Comments',
      to: 'comments',
      hasAccess: clinical_comments?.view, // change the permission
      print: (
        <InvoiceToolbar
          handleOpen={() => {
            dispatch(getDoctorClinicCommentPrint(apptId));
          }}
        >
          <InvoiceComments
            invoice={SingleAptClinicObj}
            data={doctor_clinic_comments_print}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
  ];

  return (
    <>
      <Grid container spacing={0} marginTop={0}>
        <Grid item xs={12} md={3} xl={2}>
          <Box sx={ListWrapper}>
            <List>
              {patientTreatmentList?.map(({ title, to, hasAccess, print }, index) =>
                hasAccess ? (
                  <span key={index + 2}>
                    <ListItem disablePadding>
                      <ListItemButton
                        selected={to === active ? true : false}
                        sx={{
                          padding: '5px 10px',
                        }}
                        onClick={() => handleClick(to)}
                      >
                        <ListItemText primary={title} />
                        {print}
                      </ListItemButton>
                    </ListItem>
                    <Divider
                      sx={{
                        borderColor: 'rgb(184 184 184 / 12%)',
                      }}
                    />
                  </span>
                ) : (
                  <></>
                )
              )}
            </List>
          </Box>
        </Grid>
        <Grid item xs={12} md={9} xl={10}>
          {clinical_vital_signs_module?.view && active === 'vital-signs' && (
            <Box sx={ListDisplay}>
              <VitalSignView apptId={apptId} />
            </Box>
          )}
          {clinical_allergies_module?.view && active === 'allergies' && (
            <Box sx={ListDisplay}>
              <AllergyView apptId={apptId} />
            </Box>
          )}
          {clinical_medical_history_module?.view && active === 'history-and-examination' && (
            <Box sx={ListDisplay}>
              <MedicalHistoryView apptId={apptId} />
            </Box>
          )}
          {clinical_cchpi_module?.view && active === 'complaint' && (
            <Box sx={ListDisplay}>
              <CheifComplaintView apptId={apptId} />
            </Box>
          )}
          {clinical_investigation_module?.view && active === 'invest-proced' && (
            <Box sx={ListDisplay}>
              <InvestigationView apptId={apptId} />
            </Box>
          )}
          {clinical_final_diagnosis_module?.view && active === 'diagnosis' && (
            <Box sx={ListDisplay}>
              <FinalDiagnososView apptId={apptId} />
            </Box>
          )}
          {clinical_treatment_forms_module?.view && active === 'treatment-forms' && (
            <Box sx={ListDisplay}>
              <TreatmentForms apptId={apptId} item={item}/>
            </Box>
          )}
          {clinical_soap_notes?.view && active === 'soap-notes' && (
            <Box sx={ListDisplay}>
              <SoapFormsView apptId={apptId} />
            </Box>
          )}
          {clinical_notes?.view && active === 'notes' && (
            <Box sx={ListDisplay}>
              <NoteFormView apptId={apptId} />
            </Box>
          )}
          {clinical_documents?.view && active === 'documents' && (
            <Box sx={ListDisplay}>
              <DocumentView apptId={apptId} />
            </Box>
          )}
          {clinical_treatment_forms_module?.view && active === 'referral' && (
            <Box sx={ListDisplay}>
              <ReferralView apptId={apptId} />
            </Box>
          )}
          {clinical_comments?.view && active === 'comments' && (
            <Box sx={ListDisplay}>
              <CommentTableView apptId={apptId} />
            </Box>
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default SummaryView;

const ListWrapper = {
  bgcolor: 'background.paper',
  boxShadow: '0px 0 1px #d8d8d8',
  height: '100%',
  '& .MuiListItemText-root': {
    margin: '0 !important',
  },
};

const ListDisplay = {
  bgcolor: 'background.paper',
  // boxShadow: '0px 0 1px #d8d8d8',
  padding: '10px',
};
