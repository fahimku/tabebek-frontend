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
      label: t('appointment'),
      content: <AppointmentSMSlSettingsMain />,
      isDisabled: false,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('patients'),
      isDisabled: false,
      content: <PatientsSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },

    {
      isDisabled: false,
      label: t('welcome'),
      content: <WelcomeSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('whatsApp'),
      content: <WhatsappSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('invoices'),
      content: <InvoiceSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('service_order'),
      content: <ServiceOrderSmsSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('payments'),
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
          {t('sms_settings')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default SMSSettingsMain;
