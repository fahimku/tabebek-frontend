import { IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from '../../components/form/MuiSubmitBtn';
import DropDown from '../../components/ui/DropDown';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, TitleWrapper, MoreIcon, Wrapper, boxWrapper } from '../../services/shared/sharedStyle';
import PatientFilterTable from './components/PatientFilterTable';
import { handleSinglePatientView } from './config/PatientSlice';
import ImportModal from '../../components/ui/ImportModal';
import { ExportFile } from '../../services/shared/SharedApi';
import PermissionsGate from '../../routes/permissions/PermissionsGate';
import { TabPanel } from 'src/components/ui/TabPanel';
import PatientTempFiles from './utils/patients-list-components/patient-temp-files';
import PatientFiles from './utils/patients-list-components/patient-files';
import PatientDeletionFiles from './utils/patients-list-components/patient-Deletion-files';

const PatientMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { patientsList } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { patient } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [openTableFilter, setOpenTableFilter] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    // dispatch(
    //   HandleTableFilter({
    //     check: 'table',
    //   })
    // );
  }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Patients')}</HeadTitle>
          <Wrapper>
            {patient?.add && (
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => {
                  dispatch(handleSinglePatientView());
                  navigate('/patient/create');
                }}
              />
            )}
            {/* <MuiSubmitBtn text={t('table_filter')} onClick={() => setOpenTableFilter(true)} /> */}
            <IconButton>
              <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
            </IconButton>
            <DropDown ddlist={[]} ddWidth="8rem" control={menu1} setcontrol={setMenu1}>
              <MenuItem onClick={() => setShow(true)}>Import</MenuItem>
              <MenuItem onClick={() => dispatch(ExportFile('patient'))}>Export</MenuItem>
            </DropDown>
          </Wrapper>
          <PatientFilterTable open={openTableFilter} close={() => setOpenTableFilter(false)} />
        </TitleWrapper>

        <PermissionsGate access={patient?.view}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
              <Tab label={`${t('patient_file')}(${patientsList?.total_patient_file || 0})`} value={0} />
              <Tab label={`${t('temporary_file')}(${patientsList?.total_temporary_file || 0})`} value={1} />
              <Tab label={`${t('deletion_request')}(${patientsList?.total_deletion_request || 0})`} value={2} />
            </Tabs>
          </Box>
          <Box marginTop={2}>
            <TabPanel value={value} index={0}>
              <PatientFiles />
            </TabPanel>
            <TabPanel value={value} index={1}>
              <PatientTempFiles />
            </TabPanel>
            <TabPanel value={value} index={2}>
              <PatientDeletionFiles />
            </TabPanel>
          </Box>
        </PermissionsGate>
      </Box>

      <ImportModal open={show} close={() => setShow(false)} name="patients" type="patient" />
    </>
  );
};

export default PatientMain;
