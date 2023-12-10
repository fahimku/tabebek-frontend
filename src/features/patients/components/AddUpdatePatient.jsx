import { Tab, Tabs, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PatientDocuments from './PatientDocuments';
import PatientFinancialInfo from './PatientFinancialInfo';
import PatientInsuranceInfo from './PatientInsuranceInfo';
import PatientPackages from './PatientPackages';
import PatientProfile from './PatientProfile';
import { useParams } from 'react-router-dom';
import NoData from 'src/components/ui/NoData';
import PatientTreatmentNotes from './PatientTreatmentNotes';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SinglePatientView from './SinglePatientView';
import { toast } from 'react-toastify';
import { handlePatientTreatmentForm } from '../config/PatientSlice';
import PatientAppointments from './patient-appointments/PatientAppointments';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const AddUpdatePatient = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { isCash, singlePatientView } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    patient_basic_Information,
    patient_financial_Information,
    patient_insurance_Information,
    patient_document_Information,
  } = roleHasPermissionList;

  const [value, setValue] = useState(1);

  // useEffect(() => {
  //   setValue(singlePatientView?.id || id ? 0 : 1);
  // }, []);

  const handleChange = (_, newValue) => {
    dispatch(
      handlePatientTreatmentForm({
        type: 'edit',
        singleObj: {},
        id: null,
      })
    );
    if (newValue === 6 && isCash === 'Cash') {
      toast.warn('plase change bill type');
    } else {
      setValue(newValue);
    }
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to={`/patient`} />
          {id ? t('update patient') : t('add patient')}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('summary')} {...a11yProps(0)} />
            <Tab label={t('basic_info')} {...a11yProps(1)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Financials')} {...a11yProps(2)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('documents')} {...a11yProps(3)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('packages')} {...a11yProps(4)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Treatment Notes')} {...a11yProps(5)} />
            <Tab
              disabled={singlePatientView?.id || id ? false : true}
              label={isCash === 'Credit' ? t('credit info') : t('insurance_info')}
              {...a11yProps(6)}
            />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Appointments')} {...a11yProps(7)} />
          </Tabs>
        </Box>

        {patient_basic_Information?.view && (
          <TabPanel value={value} index={1}>
            <Box sx={patientWrapper}>
              <PatientProfile />
            </Box>
          </TabPanel>
        )}
        {singlePatientView?.id || id ? (
          <>
            {patient_basic_Information?.view && (
              <TabPanel value={value} index={0}>
                <Box sx={patientWrapper}>
                  <SinglePatientView />
                </Box>
              </TabPanel>
            )}
            {patient_financial_Information?.view && (
              <TabPanel value={value} index={2}>
                <Box sx={patientWrapper}>
                  <PatientFinancialInfo />
                </Box>
              </TabPanel>
            )}
            {patient_document_Information?.view && (
              <TabPanel value={value} index={3}>
                <Box sx={patientWrapper}>
                  <PatientDocuments />
                </Box>
              </TabPanel>
            )}
            {patient_document_Information?.view && (
              <TabPanel value={value} index={4}>
                <Box sx={patientWrapper}>
                  <PatientPackages />
                </Box>
              </TabPanel>
            )}
            {/* {patient_document_Information?.view && ( */}
            <TabPanel value={value} index={5}>
              <Box sx={patientWrapper}>
                <PatientTreatmentNotes />
              </Box>
            </TabPanel>
            {/* )} */}
            {isCash !== 'Cash' && patient_insurance_Information?.view && (
              <TabPanel value={value} index={6}>
                <Box sx={patientWrapper}>
                  <PatientInsuranceInfo />
                </Box>
              </TabPanel>
            )}
            {/* {patient_insurance_Information?.view && ( */}
            <TabPanel value={value} index={7}>
              <Box sx={patientWrapper}>
                <PatientAppointments />
              </Box>
            </TabPanel>
            {/* )} */}
          </>
        ) : (
          <NoData value="first create patient" />
        )}
      </Box>
    </>
  );
};

export default AddUpdatePatient;

const patientWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
};

// import { Tab, Tabs } from '@mui/material';
// import { Box } from '@mui/system';
// import { t } from 'i18next';
// import React, { useState } from 'react';
// import { useSelector } from 'react-redux';
// import { a11yProps, TabPanel } from '../../../components/ui/TabPanel';
// import PatientDocuments from './PatientDocuments';
// import PatientFinancialInfo from './PatientFinancialInfo';
// import PatientInsuranceInfo from './PatientInsuranceInfo';
// import PatientPackages from './PatientPackages';
// import PatientProfile from './PatientProfile';
// import { useParams } from 'react-router-dom';

// const AddUpdatePatient = () => {
//   const { id } = useParams();
//   const { isCash, singlePatientView } = useSelector((state) => state.PatientSlice);
//   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
//   const {
//     patient_basic_Information,
//     patient_financial_Information,
//     patient_insurance_Information,
//     patient_document_Information,
//   } = roleHasPermissionList;

//   const [value, setValue] = useState(0);

//   const handleChange = (_, newValue) => {
//     console.log(newValue);
//     setValue(newValue);
//   };

//   return (
//     <>
//       <Box
//         sx={{
//           display: 'flex',
//           justifyContent: 'space-between',
//         }}
//       >
//         <Box
//           sx={{
//             width: {
//               xs: '100%',
//               // xl: "60%",
//             },
//             paddingLeft: '10px',
//           }}
//         >
//           <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//             <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
//               {patient_basic_Information?.view && <Tab label={t('basic_info')} {...a11yProps(0)} />}
//               {(singlePatientView?.id || id) && (
//                 <>
//                   {patient_financial_Information?.view && <Tab label={t('SOA')} {...a11yProps(1)} />}
//                   {patient_document_Information?.view && <Tab label={t('documents')} {...a11yProps(2)} />}
//                   {patient_document_Information?.view && <Tab label={t('packages')} {...a11yProps(3)} />}
//                   {isCash !== 'Cash' && patient_insurance_Information?.view && (
//                     <Tab label={isCash === 'Credit' ? t('credit info') : t('insurance_info')} {...a11yProps(4)} />
//                   )}
//                 </>
//               )}
//             </Tabs>
//           </Box>
//           {patient_basic_Information?.view && (
//             <TabPanel value={value} index={0}>
//               <PatientProfile />
//             </TabPanel>
//           )}
//           {(singlePatientView?.id || id) && (
//             <>
//               {patient_financial_Information?.view && (
//                 <TabPanel value={value} index={1}>
//                   <PatientFinancialInfo />
//                 </TabPanel>
//               )}
//               {patient_document_Information?.view && (
//                 <TabPanel value={value} index={2}>
//                   <PatientDocuments />
//                 </TabPanel>
//               )}
//               {patient_document_Information?.view && (
//                 <TabPanel value={value} index={3}>
//                   <PatientPackages />
//                 </TabPanel>
//               )}
//               {isCash !== 'Cash' && patient_insurance_Information?.view && (
//                 <TabPanel value={value} index={4}>
//                   <PatientInsuranceInfo />
//                 </TabPanel>
//               )}
//             </>
//           )}
//         </Box>
//       </Box>
//     </>
//   );
// };

// export default AddUpdatePatient;

{
  /* <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Box
          sx={{
            width: {
              xs: '100%',
            },
            paddingLeft: '10px',
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
              {((patient_basic_Information?.view && singlePatientView?.id) || id) && (
                <Tab label={t('summary')} {...a11yProps(0)} />
              )}
              {patient_basic_Information?.view && <Tab label={t('basic_info')} {...a11yProps(1)} />}
              {patient_financial_Information?.view && <Tab label={t('SOA')} {...a11yProps(2)} />}
              {patient_document_Information?.view && <Tab label={t('documents')} {...a11yProps(3)} />}
              {patient_document_Information?.view && <Tab label={t('packages')} {...a11yProps(4)} />}
              {patient_document_Information?.view && <Tab label={t('Treatment Notes')} {...a11yProps(5)} />}
              {isCash !== 'Cash' && patient_insurance_Information?.view && (
                <Tab label={isCash === 'Credit' ? t('credit info') : t('insurance_info')} {...a11yProps(6)} />
              )}
            </Tabs>
          </Box>
          <Box
            sx={{
              margin: '1rem 0',
            }}
          >
            {patient_basic_Information?.view && (
              <TabPanel value={value} index={1}>
                <PatientProfile />
              </TabPanel>
            )}
            {singlePatientView?.id || id ? (
              <>
                {patient_basic_Information?.view && (
                  <TabPanel value={value} index={0}>
                    <SinglePatientView />
                  </TabPanel>
                )}
                {patient_financial_Information?.view && (
                  <TabPanel value={value} index={2}>
                    <PatientFinancialInfo />
                  </TabPanel>
                )}
                {patient_document_Information?.view && (
                  <TabPanel value={value} index={3}>
                    <PatientDocuments />
                  </TabPanel>
                )}
                {patient_document_Information?.view && (
                  <TabPanel value={value} index={4}>
                    <PatientPackages />
                  </TabPanel>
                )}
                {patient_document_Information?.view && (
                  <TabPanel value={value} index={5}>
                    <PatientTreatmentNotes />
                  </TabPanel>
                )}
                {isCash !== 'Cash' && patient_insurance_Information?.view && (
                  <TabPanel value={value} index={6}>
                    <PatientInsuranceInfo />
                  </TabPanel>
                )}
              </>
            ) : (
              <NoData value="first create patient" />
            )}
          </Box>
        </Box>
      </Box> */
}
