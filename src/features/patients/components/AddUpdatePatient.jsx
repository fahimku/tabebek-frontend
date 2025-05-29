import { Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PatientFinancialInfo from './PatientFinancialInfo';
import PatientInsuranceInfo from './PatientInsuranceInfo';
import PatientProfile from './PatientProfile';
import { useParams } from 'react-router-dom';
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
import { CheckFileAccess, PatientCredit, SinglePatientInsurance } from '../config/PatientApi';
import PatientCreditInfo from './PatientCreditInfo';
import useFileAccess from 'src/hooks/useFileAccess';
import FileAccessPasswordModal from './FileAccessPasswordModal';
import PatientFinInfo from './patient-financial-info/PatientFinInfo';
import PatientMedicalHistory from './patient-medical-history/PatientMedicalHistory';

const AddUpdatePatient = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { isCash, singlePatientView, fileAccess } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { hasAccess, setHasAccess, showPasswordModal, checkAccess, closePasswordModal } = useFileAccess(
    fileAccess?.patient_file_credential_status,
    fileAccess?.user_patient_file_access
  );
  console.log(fileAccess?.patient_file_credential_status, fileAccess?.user_patient_file_access);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const tabDisabled = !id;
  const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const {
    patient_basic_Information,
    patient_financial_Information,
    patient_insurance_Information,
    patient_activity_logs,
    patient_document_Information,
    patient_settings,
    patient_packages,
    patient_appointments,
    patient_dependents,
    patient_medical_records,
    patient_notes,
    patient_medical_history,
  } = roleHasPermissionList;

  const [value, setValue] = useState(1);
  const [textVlu, setTextVlu] = useState({
    text: '',
    number: 1,
  });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) dispatch(CheckFileAccess(id));
  }, [id]);

  useEffect(() => {
    if (hasAccess) {
      if (textVlu?.text === 'Medical Records') {
        setValue(textVlu?.number);
        setHasAccess(false);
      } else if (textVlu?.text === 'Documents') {
        setValue(textVlu?.number);
        setHasAccess(false);
      }
    }
  }, [hasAccess]);

  const handleChange = (value, newValue) => {
    setTextVlu({
      text: value?.target?.innerText,
      number: newValue,
    });
    if (value?.target?.innerText === 'Medical Records' || value?.target?.innerText === 'Documents') {
      checkAccess();
    } else {
      setValue(newValue);
    }
    dispatch(
      handlePatientTreatmentForm({
        type: 'edit',
        singleObj: {},
        id: null,
      })
    );
    if (isCash === 'Insurance') {
      dispatch(SinglePatientInsurance(id));
    }
    if (isCash === 'Credit') {
      dispatch(PatientCredit(id));
    }
    // if (newValue === 6 && isCash === 'Cash') {
    //   toast.warn('plase change bill type');
    // } else {
    //   setValue(newValue);
    // }
  };

  const tabs = [
    {
      label: 'Dashboard',
      TabPanel: <SinglePatientView />,
      disabled: tabDisabled,
      isShow: patient_basic_Information?.view,
    },
    {
      label: 'Details',
      TabPanel: <PatientProfile />,
      isShow: patient_basic_Information?.view,
    },
    {
      label: 'Settings',
      disabled: tabDisabled,
      TabPanel: <PatientSettings />,
      isShow: patient_settings?.view,
    },
    {
      label: 'Financials',
      disabled: tabDisabled,
      TabPanel: <PatientFinInfo />,
      isShow: patient_financial_Information?.view,
    },
    {
      label: 'Documents',
      disabled: tabDisabled,
      TabPanel: <PatientDocuments />,
      isShow: patient_document_Information?.view,
    },
    {
      label: 'Packages',
      disabled: tabDisabled,

      TabPanel: <PatientPackages />,
      isShow: patient_packages?.view,
    },
    {
      label: isCash,
      disabled: tabDisabled,
      TabPanel: (
        <Box sx={pWrapper}>
          <PatientInsuranceInfo pId={id || singlePatientView?.id} />
        </Box>
      ),
      isShow: isCash === 'Insurance',
    },
    {
      label: isCash,
      disabled: tabDisabled,
      TabPanel: (
        <Box sx={pWrapper}>
          <PatientCreditInfo pId={id || singlePatientView?.id} />
        </Box>
      ),
      isShow: isCash === 'Credit',
    },
    {
      label: 'Appointments',
      disabled: tabDisabled,
      TabPanel: <PatientAppointments />,
      isShow: patient_appointments?.view,
    },
    {
      label: 'Dependents',
      disabled: tabDisabled,
      TabPanel: <PatientDependents />,
      isShow: patient_dependents?.view,
    },
    {
      label: 'Medical Records',
      disabled: tabDisabled,
      TabPanel: <ClinicalRecords />,
      isShow: patient_medical_records?.view,
    },
    {
      label: 'Medical History',
      disabled: tabDisabled,
      TabPanel: <PatientMedicalHistory />,
      isShow: patient_medical_history?.view,
    },
    {
      label: 'Notes',
      disabled: tabDisabled,
      TabPanel: <PatientComments />,
      isShow: patient_notes?.view,
    },
    {
      label: 'Logs',
      disabled: tabDisabled,
      TabPanel: <PatientActivityLogs />,
      isShow: patient_activity_logs?.view && id,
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
        <Tabs value={value} onChange={handleChange} aria-label="s_p" className={'overflowAutoClass'}>
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <Tab label={v?.label} disabled={v?.disabled} value={i} />
            ))}
        </Tabs>
      </Box>
      {tabs
        ?.filter((j) => j?.isShow)
        ?.map((v, i) => (
          <TabPanel value={value} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}

      <FileAccessPasswordModal
        pID={id}
        buID={buInfo?.id}
        setHasAccess={setHasAccess}
        showPasswordModal={showPasswordModal}
        closePasswordModal={closePasswordModal}
      />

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
