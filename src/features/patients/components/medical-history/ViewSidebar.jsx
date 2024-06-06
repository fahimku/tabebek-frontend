import { List, ListItem, ListItemText } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@mui/material';

import { ListSideBarStyle, ListSimpleStyle } from 'src/features/tabebek-settings/styles';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { InvoiceToolbar } from '../../utils/patient-treatmentnotes/treatmentnote-print';
import VitalSignsPrint from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceVitalSigns';
import InvoiceAllergies from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceAllergies';
import InvoiceMedicalHistory from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceMedicalHistory';
import InvoiceCCHPI from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceCCHPI';
import InvoiceDiagnosis from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceDiagnosis';
import InvoiceSoapNotes from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceSoapNotes';
import InvoiceNotes from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceNotes';

const ViewSidebar = ({ active, handleClick, isSideBar, SingleAptClinicObj }) => {
  const mq1200 = useMediaQuery('max-width:1200');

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
    // SingleAptClinicObj,
    singleTreatmentNoteObj,
    treatmentNotesList,
    clinic_comment,
    singleNoteId,
    selectedServicesAndPackages,
    treatmentSelectedServicesAndPackages,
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

  const patientTreatmentList = [
    {
      title: 'Vital Signs',
      to: 'vital-signs',
      role: clinical_vital_signs_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <VitalSignsPrint invoice={SingleAptClinicObj} tableData={vitalSignsList} />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Allergies',
      to: 'allergies',
      role: clinical_allergies_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceAllergies invoice={SingleAptClinicObj} tableData={allergies} />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Medical History',
      to: 'history-and-examination',
      role: clinical_medical_history_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceMedicalHistory invoice={SingleAptClinicObj} data={medicalHistory} />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'CCHPI',
      to: 'complaint',
      role: clinical_cchpi_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceCCHPI
            invoice={SingleAptClinicObj}
            {...{
              body_sites,
              hpi_remarks,
              present_illness,
              provisional_diagnosis,
              chief_complaints,
            }}
          />
        </InvoiceToolbar>
      ),
    },
    // {
    //   title: 'Bill Items',
    //   to: 'invest-proced',
    //   role: clinical_investigation_module?.view,
    //   // print: (
    //   //   <InvoiceToolbar handleOpen={() => {}}>
    //   //     <InvoiceInvestigation
    //   //       invoice={SingleAptClinicObj}
    //   //       tableData={selectedServicesAndPackages}
    //   //       SingleAptClinicObj={SingleAptClinicObj}
    //   //     />
    //   //   </InvoiceToolbar>
    //   // ),
    // },

    {
      title: 'Final Diagnosis',
      to: 'diagnosis',
      role: clinical_final_diagnosis_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceDiagnosis invoice={SingleAptClinicObj} tableData={final_diagnosis} />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Assessment Forms',
      to: 'treatment-forms',
      role: clinical_treatment_forms_module?.view,
      print: <></>,
    },
    {
      title: 'SOAP Notes',
      to: 'soap-notes',
      role: clinical_treatment_forms_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceSoapNotes invoice={SingleAptClinicObj} data={soapNoteObj} />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Notes',
      to: 'notes',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceNotes invoice={SingleAptClinicObj} data={clinic_comment} />
        </InvoiceToolbar>
      ),
    },

    {
      title: 'Referral',
      to: 'referral',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: <></>,
    },
    {
      title: 'Documents',
      to: 'documents',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: <></>,
    },
    {
      title: 'Comments',
      to: 'comments',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: <></>,
    },
  ];

  return (
    <>
      <List>
        {patientTreatmentList?.map(({ title, to, role, print }, index) => (
          <span key={index + to}>
            <PermissionsGate access={role}>
              <ListItem
                disablePadding
                sx={{
                  paddingBottom: '1px !important',
                }}
              >
                {isSideBar ? (
                  <ListSideBarStyle
                    sx={{ borderRadius: !mq1200 ? '1.875rem' : '', pl: 1 }}
                    selected={to === active}
                    onClick={() => handleClick(to)}
                  >
                    <ListItemText primary={title} />
                    {/* {print} */}
                  </ListSideBarStyle>
                ) : (
                  <ListSimpleStyle
                    selected={to === active}
                    sx={{ borderLeft: '0.125rem solid #4fb6bb !important' }}
                    onClick={() => handleClick(to)}
                  >
                    <ListItemText primary={title} />
                    {/* {print} */}
                  </ListSimpleStyle>
                )}
              </ListItem>
            </PermissionsGate>
          </span>
        ))}
      </List>
    </>
  );
};

export default ViewSidebar;
