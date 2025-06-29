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
import { PatientCards } from './components/patient-cards';
import { GetPatientExport } from './config/PatientApi';

const PatientMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { patientsList, patientInformationSummary } = useSelector((state) => state.PatientSlice);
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
    let allData = [];
    const totalRows = patientsList?.total_rows;
    const totalPages = Math.ceil(totalRows / 1000); // Ensure we fetch all pages

    const bodyTemplate = {
      type: 'patinetFile',
      search: '',
    };
    // Fetch all pages sequentially
    for (let i = 0; i < totalPages; i++) {
      const body = { ...bodyTemplate, start_point: i, limit: 1000 }; // Adjust start point for pagination

      try {
        const { data } = await dispatch(GetPatientExport(body)).unwrap();

        if (data?.success && data?.data?.length) {
          allData = allData.concat(data.data); // Collect data properly
        }
      } catch (error) {
        console.error(`Error fetching page ${i + 1}:`, error);
      }
    }

    // Process the collected data into an Excel file
    if (allData?.length >= totalRows) {
      // console.log(allData?.length); // Function to handle the XLSX processing
      processExcel(allData);
    }
  };

  const processExcel = async (allData) => {
    const flattenedArray =
      allData &&
      allData?.length > 0 &&
      allData?.reduce((result, row) => {
        // Add speciality to the result array
        result.push([
          `${row?.patient_mrn} - ${row?.full_name || ''}`,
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
        ...(flattenedArray || []),
      ],
      'Patients'
    );
  };

  return (
    <>
      <PatientCards />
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
              <Tab label={`${t('patient_file')}(${patientInformationSummary?.total_patient_file || 0})`} value={0} />
              <Tab
                label={`${t('temporary_file')}(${patientInformationSummary?.total_temporary_file || 0})`}
                value={1}
              />
              <Tab label={`${t('File Requests')}(${patientInformationSummary?.total_file_request || 0})`} value={2} />
              <Tab
                label={`${t('deletion_request')}(${patientInformationSummary?.total_deletion_request || 0})`}
                value={3}
              />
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
