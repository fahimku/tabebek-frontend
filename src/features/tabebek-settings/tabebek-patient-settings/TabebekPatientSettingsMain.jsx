import { useMediaQuery, Box } from '@mui/material';
import { useState } from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import { t } from 'i18next';
import RequiredFieldsMain from './RequiredFieldsMain';
import PatientGeneralSettings from './patient-general-settings/PatientGeneralSettings';
import PatientCredentialSettings from './patient-credential-settings/PatientCredentialSettings';

const TabebekPatientSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');
  const [tabIndex, setTabIndex] = useState(0);
  const tabs = [
    {
      label: t('General Settings'),
      content: <PatientGeneralSettings />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('Required Fields'),
      content: <RequiredFieldsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('patient credentials'),
      content: <PatientCredentialSettings />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" /> {t('Tabebek Patient Settings')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default TabebekPatientSettingsMain;
