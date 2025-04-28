import React, { useEffect, useRef, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { currentTime } from 'src/constants/helper';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptBilling from 'src/features/schedules/add-update-appt/appt-billing';
import ApptMyPackages from 'src/features/schedules/add-update-appt/appt-my-packages';

const AddUpdateInventigation = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [select, setSelect] = useState(0);

  const handleChange = (value, newValue) => {
    const tabText = value?.target?.innerText;
    if (tabText === 'Billing') {
      // handleBillTab();
    } else if (tabText === 'My Packages') {
    }
    setSelect(newValue);
  };

  const apptRelatedObj = {
    apptID: aptId,
    pType: SingleAptClinicObj?.patient_type,
    staffId: SingleAptClinicObj?.staff_id,
    spID: SingleAptClinicObj?.speciality_id,
    subSpId: SingleAptClinicObj?.sub_specialty_id,
    pObj: {
      id: patientId,
      gender: SingleAptClinicObj?.gender,
      country_id: SingleAptClinicObj?.country_id,
      id_type: SingleAptClinicObj?.id_type,
    },
    apptDate: new Date(),
    apptTime: currentTime(),
    isSimpleSer: SingleAptClinicObj?.staff_information?.allow_service,
    isSimplePkg: SingleAptClinicObj?.staff_information?.allow_package,
    isAssignSer:
      SingleAptClinicObj?.patient_type === 'Cash' &&
      (SingleAptClinicObj?.staff_information?.allow_assign_service ||
        false ||
        SingleAptClinicObj?.staff_information?.allow_assign_package ||
        false),
    isAssignPkg:
      SingleAptClinicObj?.patient_type === 'Cash' &&
      (SingleAptClinicObj?.staff_information?.allow_assign_service ||
        false ||
        SingleAptClinicObj?.staff_information?.allow_assign_package ||
        false),
    referralInfo: SingleAptClinicObj?.patient_type === 'Cash' ? SingleAptClinicObj?.referred_by_information : null,
    pInsInfo: SingleAptClinicObj?.patient_insurance_information,
    pCreditInfo: SingleAptClinicObj?.patient_credit_information,
  };

  const tabs = [
    {
      label: t('billing'),
      TabPanel: SingleAptClinicObj && <ApptBilling apptRelatedObj={apptRelatedObj} viewOnly={disabledStatus} />,
      isShow: true,
    },
    {
      label: t('My Packages'),
      TabPanel: SingleAptClinicObj && <ApptMyPackages apptRelatedObj={apptRelatedObj} viewOnly={disabledStatus} />,
      isShow: true,
    },
  ];

  return (
    <>
      <Box sx={tabBox}>
        <Tabs value={select} onChange={handleChange} aria-label="simple appt">
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <Tab label={v?.label} value={i} />
            ))}
        </Tabs>
      </Box>
      {tabs
        ?.filter((j) => j?.isShow)
        ?.map((v, i) => (
          <TabPanel value={select} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
    </>
  );
};

export default AddUpdateInventigation;
