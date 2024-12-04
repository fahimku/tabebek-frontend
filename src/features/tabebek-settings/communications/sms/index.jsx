import React from 'react';
import { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
// import AppointmentStatusMain from './notifications';
// import ServiceTypeMain from './service-type';
// import AppointmentTypeMain from './appointment-type';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import { t } from 'i18next';
import AppointmentSMSlSettingsMain from './appointment/AppointmentSMSlSettingsMain';
import WelcomeSmsSettingsMain from './welcome/WelcomeSmsSettingsMain';
import WhatsappSmsSettingsMain from './whatsapp/WhatsappSmsSettingsMain';
import InvoiceSmsSettingsMain from './Invoice/InvoiceSmsSettingsMain';
import ServiceOrderSmsSettingsMain from './Service Order/ServiceOrderSmsSettingsMain';
import PaymentsSmsSettingsMain from './Payments/PaymentsSmsSettingsMain';
import PatientsSmsSettingsMain from './patients/PatientsSmsSettingsMain';

const SMSSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: 'Appointment',
      content: <AppointmentSMSlSettingsMain />,
      isDisabled: false,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Patients',
      isDisabled: false,
      content: <PatientsSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },

    {
      isDisabled: false,
      label: 'Welcome',
      content: <WelcomeSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: 'WhatsApp',
      content: <WhatsappSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: 'Invoice',
      content: <InvoiceSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: 'Service Order',
      content: <ServiceOrderSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: 'Payments',
      content: <PaymentsSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },

  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" />
          {t('SMS')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default SMSSettingsMain;
