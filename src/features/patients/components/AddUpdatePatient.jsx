import { Tab, Tabs, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PatientFinancialInfo from './PatientFinancialInfo';
import PatientInsuranceInfo from './PatientInsuranceInfo';
import PatientProfile from './PatientProfile';
import { useParams } from 'react-router-dom';
import NoData from 'src/components/ui/NoData';
import PatientTreatmentNotes from './PatientTreatmentNotes';
import { HeadTitle, TitleWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SinglePatientView from './SinglePatientView';
import { toast } from 'react-toastify';
import { handlePatientTreatmentForm } from '../config/PatientSlice';
import PatientAppointments from './patient-appointments/PatientAppointments';
import PatientDocuments from './PatientDocuments';
import PatientSettings from './patient-settings';
import PatientActivityLogs from './patient-activity-logs';
import PatientDependents from './patient-dependents';
import PatientPackages from './patient-packages';
import ClinicalRecords from './medical-history/ClinicalRecords';
// import PatientComments from './patient-comments';
import PatientComments from './patient-comments';

import { TabPanel } from 'src/components/ui/TabPanel';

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
    setValue(newValue);
    // if (newValue === 5 && isCash === 'Cash') {
    //   toast.warn('plase change bill type');
    // } else {
    //   setValue(newValue);
    // }
  };

  const tabs = [
    {
      label: 'summary',
      TabPanel: <SinglePatientView />,
      isShow: patient_basic_Information?.view,
    },
    {
      label: 'Details',
      TabPanel: <PatientProfile />,
      isShow: patient_basic_Information?.view,
    },
    {
      label: 'Settings',
      TabPanel: <PatientSettings />,
      isShow: true,
    },
    {
      label: 'Financials',
      TabPanel: <PatientFinancialInfo />,
      isShow: patient_financial_Information?.view,
    },
    {
      label: 'documents',
      TabPanel: <PatientDocuments />,
      isShow: patient_document_Information?.view,
    },
    {
      label: 'packages',
      TabPanel: <PatientPackages />,
      isShow: patient_document_Information?.view,
    },
    // {
    //   label: 'credit info or insurance info',
    //   TabPanel: <CreditNotes />,
    //   isShow: billing_credit_notes?.view,
    // },
    {
      label: 'Appointments',
      TabPanel: <PatientAppointments />,
      isShow: true,
    },
    {
      label: 'Activity Logs',
      TabPanel: <PatientActivityLogs />,
      isShow: true,
    },
    {
      label: 'Dependents',
      TabPanel: <PatientDependents />,
      isShow: true,
    },
    {
      label: 'Medical Records',
      TabPanel: <ClinicalRecords />,
      isShow: true,
    },
    {
      label: 'Comments',
      TabPanel: <PatientComments />,
      isShow: true,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to={`/patient`} />
          {id ? t('update patient') : t('add patient')}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="basic-tabs-patient">
          {tabs?.map(
            (v, i) =>
              v?.isShow && <Tab disabled={singlePatientView?.id || id ? false : true} label={v?.label} value={i} />
          )}
        </Tabs>
      </Box>

      {tabs?.map(
        (v, i) =>
          v?.isShow && (
            <TabPanel value={value} index={i}>
              {v?.TabPanel}
            </TabPanel>
          )
      )}

      {/* <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('summary')} {...a11yProps(0)} />
            <Tab label={t('Detail')} {...a11yProps(1)} />
            <Tab label={t('Settings')} {...a11yProps(2)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Financials')} {...a11yProps(3)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('documents')} {...a11yProps(4)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('packages')} {...a11yProps(5)} />
            <Tab
              disabled={singlePatientView?.id || id ? false : true}
              label={isCash === 'Credit' ? t('credit info') : t('insurance_info')}
              {...a11yProps(6)}
            />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Appointments')} {...a11yProps(6)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Activity Logs')} {...a11yProps(7)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Dependents')} {...a11yProps(8)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Medical Records')} {...a11yProps(9)} />
            <Tab disabled={singlePatientView?.id || id ? false : true} label={t('Comments')} {...a11yProps(10)} />
          </Tabs>
        </Box>

        {patient_basic_Information?.view && (
          <TabPanel value={value} index={1}>
            <PatientProfile />
          </TabPanel>
        )}
        {singlePatientView?.id || id ? (
          <>
            {patient_basic_Information?.view && (
              <TabPanel value={value} index={0}>
                <Box sx={pWrapper}>
                  <SinglePatientView />
                </Box>
              </TabPanel>
            )}
            <TabPanel value={value} index={2}>
              <Box sx={pWrapper}>
                <PatientSettings />
              </Box>
            </TabPanel>
            {patient_financial_Information?.view && (
              <TabPanel value={value} index={3}>
                <Box sx={pWrapper}>
                  <PatientFinancialInfo />
                </Box>
              </TabPanel>
            )}
            {patient_document_Information?.view && (
              <TabPanel value={value} index={4}>
                <PatientDocuments />
              </TabPanel>
            )}
            {patient_document_Information?.view && (
              <TabPanel value={value} index={5}>
                <Box sx={pWrapper}>
                  <PatientPackages />
                </Box>
              </TabPanel>
            )}
            {isCash !== 'Cash' && patient_insurance_Information?.view && (
              <TabPanel value={value} index={6}>
                <Box sx={pWrapper}>
                  <PatientInsuranceInfo />
                </Box>
              </TabPanel>
            )}
            <TabPanel value={value} index={6}>
              <Box sx={pWrapper}>
                <PatientAppointments />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={7}>
              <Box sx={pWrapper}>
                <PatientActivityLogs />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={8}>
              <Box sx={pWrapper}>
                <PatientDependents />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={9}>
              <Box sx={pWrapper}>
                <ClinicalRecords />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={10}>
              <Box sx={pWrapper}>
                <PatientComments />
              </Box>
            </TabPanel>
          </>
        ) : (
          <NoData value="first create patient" />
        )}
      </Box> */}
    </>
  );
};

export default AddUpdatePatient;

export const pWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  marginTop: '16px',
  backgroundColor: '#fff',
};
