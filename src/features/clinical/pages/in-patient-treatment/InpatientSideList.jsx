import { List, ListItem, ListItemIcon, ListItemText, IconButton, MenuItem,Menu } from '@mui/material';
import React, { useState } from 'react';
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
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AddPrevoiusSoapNote from './components/AddPrevoiusSoapNote';
import AddPrevoiusVitalSigns from './components/AddPrevoiusVitalSigns';
import AddPrevoiusAllergies from './components/AddPrevoiusAllergies';
import AddPrevoiusMedicalHistory from './components/AddPrevoiusMedicalHistory';
import AddPrevoiusDocument from './components/AddPrevoiusDocument';
import AddPrevoiusComments from './components/AddPrevoiusComments';
import AddPrevoiusOtherNote from './components/AddPrevoiusOtherNote';
import AddPrevoiusDiagnosis from './components/AddPrevoiusDiagnosis';
import AddPrevoiusTemplates from './components/AddPrevoiusTemplates';

const InpatientSideList = ({ active, handleClick, isSideBar }) => {
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const [show, setShow] = useState({ anchorEl: null, to: null });
  const [previousModal, setPreviousModal] = useState(false);
  const [selectedDropdownItem, setSelectedDropdownItem] = useState(null);
  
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
    clinical_referral,
    clinical_prescription_medicine_module,
  } = roleHasPermissionList;

  const patientTreatmentList = [
    {
      title: 'Bill Items',
      to: 'invest-proced',
      icon: <Icon icon="carbon:cloud-services" />,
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
      title: 'Attendance Forms',
      to: 'attendance-form',
      role: clinical_treatment_forms_module?.view,
      icon: <Icon icon="fa6-brands:wpforms" />,
      // print: <></>,
    },
    {
      title: 'Policy  Forms',
      to: 'policy-form',
      role: clinical_treatment_forms_module?.view,
      icon: <Icon icon="fa6-brands:wpforms" />,
      // print: <></>,
    },
    {
      title: 'Consent Forms',
      to: 'consent-forms',
      icon: <Icon icon="fa6-brands:wpforms" />,
      // icon: <Icon icon="mdi:comment-outline" />,
      role: clinical_consent_forms?.view, // change the permission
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
      title: 'Other Notes',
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
      role: clinical_referral?.view, // change the permission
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
      title: 'Logs',
      to: 'logs',
      icon: <Icon icon="mdi:math-log" />,
      role: clinical_comments?.view, // change the permission
      // print:  ,
    },
    
  ];

  const handleClose = () => {
    setPreviousModal(false)
    setSelectedDropdownItem(null);
  };  
  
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
                  <ListSideBarStyle selected={to === active} onClick={() => handleClick(to)}
                  sx={{
                    paddingTop: "1px !important",
                    paddingBottom: "1px !important"
                  }}
                  >
                    <ListItemIcon>{icon}</ListItemIcon>
                    <ListItemText primary={title} />
                    <IconButton
                      onClick={(event) => {
                        event.stopPropagation();
                        setShow({ anchorEl: event.currentTarget, to });
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                        anchorEl={show.anchorEl}
                        open={Boolean(show.anchorEl)}
                        onClose={() => setShow({ anchorEl: null, to: null })}
                        PaperProps={{
                          elevation: 0,
                          sx: {
                            boxShadow: '0 0 1px 0 rgba(145, 158, 171, 0.24)',
                            border: 'none',
                            backgroundColor: 'white',
                          },
                        }}
                      >
                      <MenuItem
                        onClick={(event) => {
                          event.stopPropagation();
                          setPreviousModal(true);
                          setSelectedDropdownItem(show.to);
                          setShow({ anchorEl: null, to: null });
                        }}
                        sx={{
                          padding: "0 15px"
                        }}
                      >
                        View Previous
                      </MenuItem>
                      </Menu>
                  </ListSideBarStyle>
                ) : (
                  <ListSideBarStyle selected={to === active} onClick={() => handleClick(to)}
                  sx={{
                    paddingTop: "1px !important",
                    paddingBottom: "1px !important"
                  }}
                  >
                    <ListItemIcon>{icon}</ListItemIcon>
                    <ListItemText primary={title} />
                    <IconButton
                      onClick={(event) => {
                        event.stopPropagation();
                        setShow({ anchorEl: event.currentTarget, to });
                      }}
                      style={{
                        visibility: to === "logs" ? "hidden": "visible"
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                   
                    <Menu
                        anchorEl={show.anchorEl}
                        open={Boolean(show.anchorEl)}
                        onClose={() => setShow({ anchorEl: null, to: null })}
                        PaperProps={{
                          elevation: 0,
                          sx: {
                            boxShadow: '0 0 1px 0 rgba(145, 158, 171, 0.24)',
                            border: 'none',
                            backgroundColor: 'white',
                          },
                        }}
                      >
                      <MenuItem
                        onClick={(event) => {
                          event.stopPropagation();
                          setPreviousModal(true);
                          setSelectedDropdownItem(show.to);
                          setShow({ anchorEl: null, to: null });
                        }}
                        sx={{
                          padding: "0 15px"
                        }}
                      >
                        View Previous
                      </MenuItem>
                    </Menu>
                  </ListSideBarStyle>
                )}
              </ListItem>
            </PermissionsGate>
          </span>
        ))}
      </List>
      {previousModal && <MuiSideModal
        open={previousModal}
        title="Previous History"
        close={handleClose}
      >
        {selectedDropdownItem === 'vital-signs' && (
          <AddPrevoiusVitalSigns
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'allergies' && (
          <AddPrevoiusAllergies
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'history-and-examination' && (
          <AddPrevoiusMedicalHistory
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'diagnosis' && (
          <AddPrevoiusDiagnosis
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'treatment-forms' && (
          <AddPrevoiusTemplates
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
            template="assessment-forms"
          />
        )}

        {selectedDropdownItem === 'treatment-plan' && (
          <AddPrevoiusTemplates
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
            template="treatment-plan"
          />
        )}

        {selectedDropdownItem === 'soap-notes' && (
          <AddPrevoiusSoapNote
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'notes' && (
          <AddPrevoiusOtherNote
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'documents' && (
          <AddPrevoiusDocument
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'comments' && (
          <AddPrevoiusComments
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
          />
        )}

        {selectedDropdownItem === 'consent-forms' && (
          <AddPrevoiusTemplates
            show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
            viewSidebar={true}
            template="consent-forms"
          />
        )}
  
      </MuiSideModal>
      }
    </>
  );
};

export default InpatientSideList;
