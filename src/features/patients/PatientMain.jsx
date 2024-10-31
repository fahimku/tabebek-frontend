import { Grid, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from '../../components/form/MuiSubmitBtn';
import DropDown from '../../components/ui/DropDown';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, TitleWrapper, MoreIcon, Wrapper, boxWrapper } from '../../services/shared/sharedStyle';
import { handleSinglePatientView } from './config/PatientSlice';
import ImportModal from '../../components/ui/ImportModal';
import PermissionsGate from '../../routes/permissions/PermissionsGate';
import { TabPanel } from 'src/components/ui/TabPanel';
import PatientTempFiles from './utils/patients-list-components/patient-temp-files';
import PatientFiles from './utils/patients-list-components/patient-files';
import PatientDeletionFiles from './utils/patients-list-components/patient-Deletion-files';
import moment from 'moment';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientFileRequests from './utils/patients-list-components/patient-files-requests';
import {
  CashPatientsCard,
  CreditPatientsCard,
  InsurancePatientsCard,
  TotalPatientsCard,
  TotalSaudiPatientsCard,
} from './components/patient-cards';
import TotalNonSaudiPatientsCard from './components/patient-cards/TotalSaudiPatientsCard';

const PatientMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { patientsList } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { patient } = roleHasPermissionList;

  const [show, setShow] = useState(false);
  const [pFsearch, setPFsearch] = useState('');
  const [menu1, setMenu1] = useState(null);
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const downloadExcel = async () => {
    // set limit logic
    const totalRecords = patientsList?.total_patient_file;
    const batchSize = 500;

    const recordsArray = [];
    let currentBatch = [];

    for (let i = 1; i <= totalRecords; i++) {
      // Push the current record to the current batch
      currentBatch.push(i);

      // If the current batch size reaches 1000 or it's the last record
      if (currentBatch.length === batchSize || i === totalRecords) {
        // Push the current batch to the records array
        recordsArray.push(currentBatch);

        // Reset the current batch
        currentBatch = [];
      }
    }

    const fetchPromises = recordsArray.map((batch, index) => {
      const body = {
        start_point: index,
        limit: batchSize,
        type: 'patinetFile',
        search: pFsearch,
      };

      return dispatch(ExportPatients(body))
        .unwrap()
        .then(({ data }) => data?.data);
    });
    try {
      const fetchArr = await Promise.all(fetchPromises);

      const flattenedArray = fetchArr.reduce((result, rowData) => {
        if (Array.isArray(rowData)) {
          result.push(...rowData);
        }
        return result;
      }, []);

      const newArr =
        flattenedArray &&
        flattenedArray?.length > 0 &&
        flattenedArray?.reduce((result, row) => {
          // Add speciality to the result array
          result.push([
            `${row?.patient_mrn} - ${row?.name || ''}`,
            row?.first_name || '-',
            row?.family_name || '-',
            row?.iqama_id_no || '-',
            row?.gender || '-',
            row?.phone || '-',
            row?.nationality || '-',
            row?.email || '-',
            row?.date_of_birth || '-',
            row?.hijri_date_of_birth || '-',
            row?.patient_categorie || '-',
            row?.bill_type || '-',
            row?.branch || '-',
            row?.creditor_company || '-',
            row?.reference_mrn || '-',
            moment(row?.registration_date).format('DD-MM-YYYY') || '-',
            row?.referred_by || '-',
            row?.location || '-',
            row?.blood_group || '-',
            row?.religion || '-',
            row?.profession || '-',
            row?.language || '-',
            row?.marital_Status || '-',
          ]);

          return result;
        }, []);

      await handleDownloadXLSX(
        [
          [
            'Full Name',
            'First Name',
            'Last Name',
            'Iqama / ID',
            'Gender',
            'Phone',
            'Nationality',
            'Email',
            'Date of birth',
            'hijri date of birth',
            'Patient category',
            'Bill type',
            'Branch',
            'Creditor Company',
            'Reference MRN',
            'Registration Date',
            'Referred By',
            'Location',
            'Blood group',
            'Religion',
            'Profession',
            'Language',
            'Marital status',
          ],
          ...(newArr || []),
        ],

        'Patients'
      );
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4} lg={3} xl={2}>
          <TotalPatientsCard />
        </Grid>
        <Grid item xs={12} md={4} lg={3} xl={2}>
          <CashPatientsCard />
        </Grid>
        <Grid item xs={12} md={4} lg={3} xl={2}>
          <CreditPatientsCard />
        </Grid>
        <Grid item xs={12} md={4} lg={3} xl={2}>
          <InsurancePatientsCard />
        </Grid>
        <Grid item xs={12} md={4} lg={3} xl={2}>
          <TotalSaudiPatientsCard />
        </Grid>
        <Grid item xs={12} md={4} lg={3} xl={2}>
          <TotalNonSaudiPatientsCard />
        </Grid>
      </Grid>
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
            <IconButton>
              <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
            </IconButton>
            <DropDown ddlist={[]} ddWidth="8rem" control={menu1} setcontrol={setMenu1}>
              <MenuItem onClick={() => setShow(true)}>Import</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>

        <PermissionsGate access={patient?.view}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={value}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="scrollable auto tabs example"
            >
              <Tab label={`${t('patient_file')}(${patientsList?.total_patient_file || 0})`} value={0} />
              <Tab label={`${t('temporary_file')}(${patientsList?.total_temporary_file || 0})`} value={1} />
              <Tab label={`${t('File Requests')}(${patientsList?.total_file_request || 0})`} value={2} />
              <Tab label={`${t('deletion_request')}(${patientsList?.total_deletion_request || 0})`} value={3} />
            </Tabs>
          </Box>
          <Box marginTop={2}>
            <TabPanel value={value} index={0}>
              <PatientFiles search={pFsearch} setSearch={setPFsearch} />
            </TabPanel>
            <TabPanel value={value} index={1}>
              <PatientTempFiles />
            </TabPanel>
            <TabPanel value={value} index={2}>
              <PatientFileRequests />
            </TabPanel>
            <TabPanel value={value} index={3}>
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
