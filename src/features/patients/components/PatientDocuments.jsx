import React, { useState } from 'react';
import { Box, Grid, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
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
import PatientConsents from '../utils/patient-documents/PatientConsents';
import PatientTreatmentNotes from './PatientTreatmentNotes';

const MenuList = [
  {
    id: '#genDoc',
    name: t('Gen. Docs.'),
    icon: <FilePresentIcon />,
    menuComponent: <GeneralDocuments type="patient_document" name={true} compType="Patient" />,
  },
  {
    id: '#consent',
    name: t('Consents'),
    icon: <HandshakeIcon />,
    menuComponent: <PatientConsents />,
  },
  {
    id: '#clinicalNotes',
    name: t('Treatment Notes'),
    icon: <NotesIcon />,
    menuComponent: <PatientTreatmentNotes />,
  },
  {
    id: '#radiologyFiles',
    name: t('Radiology Files'),
    icon: <DescriptionIcon />,
    menuComponent: <RadiologyFiles />,
  },
];

const ApptMenu = ({ active, handleClick, isSideBar }) => {
  return (
    <List
      sx={
        {
          // minHeight: '50vh !important',
        }
      }
    >
      {MenuList?.map((item) => (
        <ListItem
          disablePadding
          key={item?.id}
          sx={{
            paddingBottom: '1px !important',
          }}
        >
          {isSideBar ? (
            <ListSideBarStyle selected={item?.id === active} onClick={() => handleClick(item?.id)}>
              <ListItemIcon>{item?.icon}</ListItemIcon>
              <ListItemText primary={item?.name} />
            </ListSideBarStyle>
          ) : (
            <ListSimpleStyle selected={item?.id === active} onClick={() => handleClick(item?.id)}>
              <ListItemIcon>{item?.icon}</ListItemIcon>
              <ListItemText primary={item?.name} />
            </ListSimpleStyle>
          )}
        </ListItem>
      ))}
    </List>
  );
};

const PatientDocuments = () => {
  const dispatch = useDispatch();

  const [active, setActive] = useState('#genDoc');

  const handleClick = (newValue) => {
    setActive(newValue);
    // dispatch(handleApptFormType(''));
  };

  return (
    <>
      <Grid container spacing={2} marginTop={0}>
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
      </Grid>
    </>
  );
};

export default PatientDocuments;
