import { List, ListItem, ListItemText } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { ListSideBarStyle, ListSimpleStyle } from 'src/features/tabebek-settings/styles';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';

const InpatientSideList = ({ active, handleClick, isSideBar }) => {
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
    // {
    //   title: 'Prescription Medicine',
    //   to: 'presc-medic',
    //   role: clinical_prescription_medicine_module?.view,
    // },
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
      <List>
        {patientTreatmentList?.map(({ title, to, role }, index) => (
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
                    {/* <ListItemIcon>{item?.icon}</ListItemIcon> */}
                    <ListItemText primary={title} />
                  </ListSideBarStyle>
                ) : (
                  <ListSimpleStyle selected={to === active} onClick={() => handleClick(to)}>
                    {/* <ListItemIcon>{item?.icon}</ListItemIcon> */}
                    <ListItemText primary={title} />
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

export default InpatientSideList;
