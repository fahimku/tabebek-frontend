import React from 'react';
import { useState } from 'react';
import { Box, Divider, Grid, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import VitalSignView from '../../../medical-records/view-blocks/VitalSignView';
import AllergyView from '../../../medical-records/view-blocks/AllergyView';
import CheifComplaintView from '../../../medical-records/view-blocks/CheifComplaintView';
import MedicalHistoryView from '../../../medical-records/view-blocks/MedicalHistoryView';
import InvestigationView from '../../../medical-records/view-blocks/InvestigationView';
import FinalDiagnososView from '../../../medical-records/view-blocks/FinalDiagnososView';

const SummaryView = ({ apptId }) => {
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];

  const [active, setActive] = useState();

  useEffect(() => {
    setActive(hash?.split('#')[1] || 'vital-signs');
    navigate(`/clinical/patient-view/${aptId}/${patientId}#${hash?.split('#')[1] || 'vital-signs'}`);
  }, []);

  const handleClick = (to) => {
    navigate(`/clinical/patient-view/${aptId}/${patientId}#${to}`);
    setActive(to);
  };

  return (
    <>
      <Grid container spacing={0} marginTop={0}>
        <Grid item xs={12} md={3} xl={2}>
          <Box sx={ListWrapper}>
            <List>
              {patientTreatmentList?.map(({ title, to }, index) => (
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
                    </ListItemButton>
                  </ListItem>
                  <Divider
                    sx={{
                      borderColor: 'rgb(184 184 184 / 12%)',
                    }}
                  />
                </span>
              ))}
            </List>
          </Box>
        </Grid>
        <Grid item xs={12} md={9} xl={10}>
          {active === 'vital-signs' && (
            <Box sx={ListDisplay}>
              <VitalSignView apptId={apptId} />
            </Box>
          )}
          {active === 'allergies' && (
            <Box sx={ListDisplay}>
              <AllergyView apptId={apptId} />
            </Box>
          )}
          {active === 'history-and-examination' && (
            <Box sx={ListDisplay}>
              <MedicalHistoryView apptId={apptId} />
            </Box>
          )}
          {active === 'complaint' && (
            <Box sx={ListDisplay}>
              <CheifComplaintView apptId={apptId} />
            </Box>
          )}
          {active === 'invest-proced' && (
            <Box sx={ListDisplay}>
              <InvestigationView apptId={apptId} />
            </Box>
          )}
          {active === 'diagnosis' && (
            <Box sx={ListDisplay}>
              <FinalDiagnososView apptId={apptId} />
            </Box>
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default SummaryView;

const patientTreatmentList = [
  {
    title: 'Vital Signs',
    to: 'vital-signs',
  },
  {
    title: 'Allergies',
    to: 'allergies',
  },
  {
    title: 'Medical History',
    to: 'history-and-examination',
  },
  // {
  //   title: "Current Medication",
  //   to: "medication",
  // },(presenting complaint)
  {
    title: 'CCHPI',
    to: 'complaint',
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
  },
  {
    title: 'Prescription Medicine',
    to: 'presc-medic',
  },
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
];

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
