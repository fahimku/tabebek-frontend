import React, { useState } from 'react';
import { Box, Tab, Tabs, useMediaQuery } from '@mui/material';
import BusinessUnitProfile from './components/BusinessUnitProfile';
import GeneralSettings from './components/GeneralSettings';
import Classifications from './components/business-unit-classificaitons';
import Calender from './components/Calender';
import SocialMediaLinks from './components/SocialMediaLinks';
import CompanyIntegrations from './components/CompanyIntegrations';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useEffect } from 'react';
import { GetTaxApplied } from '../../comapny-profile/config/CompanyProfileApi';
import BUIncentives from './components/BUIncentives';
import { TabPanel } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import BusinessUnitSpecialities from './components/business-unit-speciality';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import BussinessUnitAttachment from './components/BussinessUnitAttachment';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import BUActivityLogs from './components/BUActivityLogs';

const UpdateBusinessUnit = () => {
  const MQ900 = useMediaQuery('(max-width:900px');
  const [tabIndex, setTabIndex] = useState(0);
  const dispatch = useDispatch();
  const { singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    business_unit_porfile,
    business_unit_general_settings,
    business_unit_classification,
    business_unit_speciality,
    business_unit_calendar,
    business_unit_integration,
    business_unit_social_media,
  } = roleHasPermissionList;
  // console.log(singleBusinessUnitData)

  const [value, setValue] = useState(0);

  // useEffect(() => {
  //   dispatch(
  //     GetTaxApplied({
  //       start_point: 0,
  //       limit: 100,
  //     })
  //   );
  // }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    business_unit_porfile?.edit && {
      isDisabled: false,
      label: t('profile'),
      content: <BusinessUnitProfile setvalue={setValue} />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    business_unit_general_settings?.edit && {
      isDisabled: !singleBusinessUnitData?.id,
      label: t('gen_settings'),
      content: (
        <Box>
          <GeneralSettings />
        </Box>
      ),
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    business_unit_classification?.edit && {
      isDisabled: !singleBusinessUnitData?.id,
      label: t('classification'),
      content: (
        <Box>
          <Classifications />
        </Box>
      ),
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    business_unit_speciality?.edit && {
      isDisabled: !singleBusinessUnitData?.id,
      label: t('speciality'),
      content: (
        <Box>
          <BusinessUnitSpecialities />
        </Box>
      ),
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    business_unit_calendar?.edit && {
      isDisabled: !singleBusinessUnitData?.id,
      label: t('calendar'),
      content: (
        <Box>
          <Calender />
        </Box>
      ),
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    business_unit_porfile?.edit && {
      isDisabled: !singleBusinessUnitData?.id,
      label: t('attachments'),
      content: <BussinessUnitAttachment />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    business_unit_porfile?.edit && {
      isDisabled: !singleBusinessUnitData?.id,
      label: t('Logs'),
      content: <BUActivityLogs />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ].filter(Boolean);

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/business-unit" />
          {t('profile')}

          <Box ml="auto">{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
      {/*<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {business_unit_porfile?.edit && <Tab label={`${t('profile')}`} value={0} />}
          {business_unit_general_settings?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('gen_settings')}`} value={1} />
          )}
          {business_unit_classification?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('classifications')}`} value={2} />
          )}
          {business_unit_speciality?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('speciality')}`} value={3} />
          )}
          {business_unit_calendar?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('calendar')}`} value={4} />
          )}
          {/* {business_unit_integration?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('integrations')}`} value={5} />
          )}
          {business_unit_social_media?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('social_media')}`} value={6} />
          )}
          {business_unit_calendar?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('incentives')}`} value={7} />
          )} 
        </Tabs>
      </Box>
      <Box marginTop={2}>
        <TabPanel value={value} index={0}>
          <BusinessUnitProfile setvalue={setValue} />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Box sx={boxWrapper}>
            <GeneralSettings />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={2}>
          <Box sx={boxWrapper}>
            <Classifications />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={3}>
          <Box sx={boxWrapper}>
            <BusinessUnitSpecialities />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={4}>
          <Box sx={boxWrapper}>
            <Calender />
          </Box>
        </TabPanel>
        {/* <TabPanel value={value} index={5}>
          <Box sx={boxWrapper}>
            <CompanyIntegrations />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={6}>
          <Box sx={boxWrapper}>
            <SocialMediaLinks />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={7}>
          <Box sx={boxWrapper}>
            <BUIncentives />
          </Box>
        </TabPanel> 
      </Box>*/}
    </>
  );
};

export default UpdateBusinessUnit;
