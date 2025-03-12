import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { ListSideBarStyle, ListSimpleStyle } from 'src/features/tabebek-settings/styles';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import InvoiceMedicalHistory from './invoices/InvoiceMedicalHistory';
import InvoiceSoapNotes from './invoices/InvoiceSoapNotes';
import InvoiceAllergies from './invoices/InvoiceAllergies';
import InvoiceDiagnosis from './invoices/InvoiceDiagnosis';
import InvoiceCCHPI from './invoices/InvoiceCCHPI';
import VitalSignsPrint from './invoices/InvoiceVitalSigns';
import InvoiceInvestigation from './invoices/InvoiceInvestigation';
import InvoiceNotes from './invoices/InvoiceNotes';
import { Icon } from '@iconify/react';
import arrowIosForwardFill from '@iconify/icons-eva/arrow-ios-forward-fill';

const InpatientSideList = ({ active, handleClick, isSideBar }) => {
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const {
    vital_sign,
    vitalSignsList,
    allergies,
    medicalHistory,
    soapNoteObj,
    clinic_comment,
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
    selectedServicesAndPackages,
    treatmentSelectedServicesAndPackages,
  } = useSelector((state) => state.ClinicalSlice);
  const {
    clinical_bill_item,
    clinical_vital_signs_module,
    clinical_allergies_module,
    clinical_medical_history_module,
    clinical_cchpi_module,
    clinical_final_diagnosis_module,
    clinical_assessment_forms,
    clinical_treatment_forms_module,
    clinical_soap_notes,
    clinical_notes,
    clinical_medicines,
    clinical_documents,
    clinical_comments,
    clinical_consent_forms,

    clinical_investigation_module,
    clinical_prescription_medicine_module,
  } = roleHasPermissionList;  

  console.log(roleHasPermissionList,"roleHasPermissionList");
  
  

  const patientTreatmentList = [
    {
      title: 'Bill Items',
      to: 'invest-proced',
      icon: <Icon icon="carbon:cloud-services" />,
      // role: clinical_investigation_module?.view,
      role: clinical_bill_item?.view,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceInvestigation
      //       invoice={SingleAptClinicObj}
      //       tableData={selectedServicesAndPackages}
      //       SingleAptClinicObj={SingleAptClinicObj}
      //     />
      //   </InvoiceToolbar>
      // ),
    },
    {
      title: 'Vital Signs',
      to: 'vital-signs',
      icon: <Icon icon="material-symbols-light:vital-signs-sharp" />,
      role: clinical_vital_signs_module?.view,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <VitalSignsPrint invoice={SingleAptClinicObj} tableData={vitalSignsList} />
      //   </InvoiceToolbar>
      // ),
    },
    {
      title: 'Allergies',
      to: 'allergies',
      role: clinical_allergies_module?.view,
      icon: <Icon icon="healthicons:allergies-outline" />,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceAllergies invoice={SingleAptClinicObj} tableData={allergies} />
      //   </InvoiceToolbar>
      // ),
    },
    {
      title: 'Medical History',
      to: 'history-and-examination',
      role: clinical_medical_history_module?.view,
      icon: <Icon icon="streamline:medical-files-report-history" />,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceMedicalHistory invoice={SingleAptClinicObj} data={medicalHistory} />
      //   </InvoiceToolbar>
      // ),
    },
    {
      title: 'CCHPI',
      to: 'complaint',
      role: clinical_cchpi_module?.view,
      icon: <Icon icon="hugeicons:complaint" />,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceCCHPI
      //       invoice={SingleAptClinicObj}
      //       {...{
      //         body_sites,
      //         hpi_remarks,
      //         present_illness,
      //         provisional_diagnosis,
      //         chief_complaints,
      //       }}
      //     />
      //   </InvoiceToolbar>
      // ),
    },
    // {
    //   title: 'Prescription Medicine',
    //   to: 'presc-medic',
    //   role: clinical_prescription_medicine_module?.view,
    // },
    {
      title: 'Final Diagnosis',
      to: 'diagnosis',
      role: clinical_final_diagnosis_module?.view,
      icon: <Icon icon="material-symbols-light:diagnosis-outline" />,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceDiagnosis invoice={SingleAptClinicObj} tableData={final_diagnosis} />
      //   </InvoiceToolbar>
      // ),
    },
    {
      title: 'Assessment Forms',
      to: 'treatment-forms',
      role: clinical_assessment_forms?.view,
      icon: <Icon icon="fa6-brands:wpforms" />,
      // print: <></>,
    },
    {
      title: 'Treatment Plans',
      to: 'treatment-plan',
      role: clinical_treatment_forms_module?.view,
      icon: <Icon icon="fa6-brands:wpforms" />,
      // print: <></>,
    },
    {
      title: 'SOAP Notes',
      to: 'soap-notes',
      // role: clinical_soap_notes?.view,
      role: clinical_soap_notes?.view,
      icon: <Icon icon="material-symbols-light:add-notes-outline" />,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceSoapNotes invoice={SingleAptClinicObj} data={soapNoteObj} />
      //   </InvoiceToolbar>
      // ),
    },
    {
      title: 'Notes',
      to: 'notes',
      role: clinical_notes?.view, // change the permission
      icon: <Icon icon="uil:notes" />,
      // print: (
      //   <InvoiceToolbar handleOpen={() => {}}>
      //     <InvoiceNotes invoice={SingleAptClinicObj} data={clinic_comment} />
      //   </InvoiceToolbar>
      // ),
    },

    {
      title: 'Referral',
      to: 'referral',
      icon: <Icon icon="healthicons:referral-outline" />,
      role: userData?.user_settings?.allow_referral ? true : false, // change the permission
      // print: <></>,
    },
    {
      title: 'Medicines',
      to: 'medicines',
      icon: <Icon icon="healthicons:medicines" />,
      role: clinical_medicines?.view, // change the permission
      // print: <></>,
    },
    {
      title: 'Documents',
      to: 'documents',
      icon: <Icon icon="mdi:file-document-edit-outline" />,
      role: clinical_documents?.view, // change the permission
      // print: <></>,
    },
    {
      title: 'Comments',
      to: 'comments',
      icon: <Icon icon="mdi:comment-outline" />,
      role: clinical_comments?.view, // change the permission
      // print:  ,
    },
    {
      title: 'Consent Forms',
      to: 'consent-forms',
      icon: <Icon icon="mdi:comment-outline" />,
      role: clinical_consent_forms?.view, // change the permission
      // print: <></>,
    },
  ];

  return (
    <>
      <List>
        {patientTreatmentList?.map(({ title, to, role, icon, print }, index) => (
          <span key={index + to}>
            <PermissionsGate access={role}>
              <ListItem
                disablePadding
                sx={{
                  paddingBottom: '1px !important',
                }}
              >
                {isSideBar ? (
                  <ListSideBarStyle selected={to === active} onClick={() => handleClick(to)}>
                    <ListItemIcon>{icon}</ListItemIcon>
                    <ListItemText primary={title} />
                  </ListSideBarStyle>
                ) : (
                  <ListSideBarStyle selected={to === active} onClick={() => handleClick(to)}>
                    <ListItemIcon>{icon}</ListItemIcon>
                    <ListItemText primary={title} />
                  </ListSideBarStyle>
                )}
              </ListItem>
            </PermissionsGate>
          </span>
        ))}
      </List>
    </>
  );
};

export default InpatientSideList;
