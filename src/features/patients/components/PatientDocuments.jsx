import React, { useState } from 'react';
import { Box, Grid, List, ListItem, ListItemIcon, ListItemText, useMediaQuery } from '@mui/material';
import { t } from 'i18next';
import { ListSideBarStyle, ListSimpleStyle } from 'src/features/tabebek-settings/styles';
import TabebekSettingSideDrawer from 'src/features/tabebek-settings/tabebek-setting-drawer/TabebekSettingSideDrawer';
import { useDispatch } from 'react-redux';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import DescriptionIcon from '@mui/icons-material/Description';
import HandshakeIcon from '@mui/icons-material/Handshake';
import NotesIcon from '@mui/icons-material/Notes';
import FilePresentIcon from '@mui/icons-material/FilePresent';
import GeneralDocuments from 'src/components/ui/GeneralDocuments';
import ClinicalNotes from '../utils/patient-documents/ClinicalNotes';
import RadiologyFiles from '../utils/patient-documents/RadiologyFiles';
import PatientTreatmentNotes from './PatientTreatmentNotes';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import PatientConsents from '../utils/patient-documents/patient-consents/PatientConsents';
import PatientDocumentMain from './patient-document/PatientDocumentMain';
import PatientAttendanceForm from './PatientAttendanceForm';
import PatientConsentsForm from '../utils/patient-documents/patient-consents/PatientConsents';
import PatientPolicyForm from '../utils/patient-documents/patient-policy-form/PatientPolicyForm';
import PatientTreatmentForm from '../utils/patient-documents/patient-treatment-form/PatientTreatmentForm';
import PatientDocumentRadiologyMain from './radiology-files/PatientDocumentRadiologyMain';

// const MQ900 = useMediaQuery('(max-width:900px)');


// return (
//   // <List
//   //   sx={
//   //     {
//   //       // minHeight: '50vh !important',
//   //     }
//   //   }
//   // >
//   //   {MenuList?.map((item) => (
//   //     <ListItem
//   //       disablePadding
//   //       key={item?.id}
//   //       sx={{
//   //         paddingBottom: '1px !important',
//   //       }}
//   //     >
//   //       {isSideBar ? (
//   //         <ListSideBarStyle selected={item?.id === active} onClick={() => handleClick(item?.id)}>
//   //           <ListItemIcon>{item?.icon}</ListItemIcon>
//   //           <ListItemText primary={item?.name} />
//   //         </ListSideBarStyle>
//   //       ) : (
//   //         <ListSimpleStyle selected={item?.id === active} onClick={() => handleClick(item?.id)}>
//   //           <ListItemIcon>{item?.icon}</ListItemIcon>
//   //           <ListItemText primary={item?.name} />
//   //         </ListSimpleStyle>
//   //       )}
//   //     </ListItem>
//   //   ))}
//   // </List>
// );


const PatientDocuments = () => {
  // const dispatch = useDispatch();

  // const [active, setActive] = useState('#genDoc');

  // const handleClick = (newValue) => {
  //   setActive(newValue);
  //   // dispatch(handleApptFormType(''));
  // };
  const [tabIndex, setTabIndex] = useState(0);
  const MQ900 = useMediaQuery('(max-width:900px)');
  const tabs = [
    {
      isDisabled: false,
      label: t('Gen. Docs.'),
      // icon: <FilePresentIcon />,
      content: <PatientDocumentMain type="patient_document" name={true} compType="Patient" />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t("Attendance Forms"),
      content: <PatientAttendanceForm />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('Assessment Forms'),
      // icon: <NotesIcon />,
      content: <PatientTreatmentNotes />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('Consent Forms'),
      // icon: <HandshakeIcon />,
      content: <PatientConsentsForm />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('Policy Forms'),
      // icon: <HandshakeIcon />,
      content: <PatientPolicyForm />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('Treatment Forms'),
      // icon: <HandshakeIcon />,
      content: <PatientTreatmentForm />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('Radiology Files'),
      // icon: <DescriptionIcon />,
      content: <PatientDocumentRadiologyMain type="patient_document" name={true} compType="Patient" />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];

  return (
    <>
      {/* <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} display={{ xs: 'block', lg: 'none' }}>
          <TabebekSettingSideDrawer>
            <ApptMenu active={active} handleClick={handleClick} isSideBar={true} />
          </TabebekSettingSideDrawer>
        </Grid>
        <Grid item xs={12} md={3} display={{ xs: 'none', lg: 'block' }}>
          <Box sx={reportTableWrapper}>
            <ApptMenu active={active} handleClick={handleClick} isSideBar={false} />
          </Box>
        </Grid>
        <Grid item xs={12} lg={9}>
          <Box sx={reportTableWrapper}>
            {MenuList?.map((item) => {
              if (item?.id === active) {
                return item?.menuComponent;
              }
            })}
          </Box>
        </Grid>
      </Grid> */}
      <>
        <TitleWrapper>
          <HeadTitle>
            <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
          </HeadTitle>
        </TitleWrapper>
        <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
      </>
    </>
  );
};

export default PatientDocuments;
