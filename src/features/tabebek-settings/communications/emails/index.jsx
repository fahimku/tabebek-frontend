import React from 'react';
import { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import { t } from 'i18next';
import AppointmentEmailSettingsMain from './appointment/AppointmentEmailSettingsMain';
import WelcomeEmailSettingsMain from './welcome/WelcomeEmailSettingsMain';
import WhatsAppEmailSettingsMain from './whatsapp/WhatsAppEmailSettingsMain';
import InvoiceEmailSettingsMain from './Invoice/InvoiceEmailSettingsMain';
import ServiceOrderEmailSettingsMain from './Service Order/ServiceOrderEmailSettingsMain';
import PaymentsEmailSettingsMain from './Payments/PaymentsEmailSettingsMain';
import PatientsEmailSettingsMain from './patients/PatientsEmailSettingsMain';
import AssesmentFormEmailSettingsMain from './assesment-form/AssesmentFormEmailSettingsMain';

const EmailSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: t('appointment'),
      content: <AppointmentEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
      isDisabled: false
    },
    {
      label: t('patients'),
      content: <PatientsEmailSettingsMain />,
      isDisabled: false,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('welcome'),
      isDisabled: false,
      content: <WelcomeEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('whatsApp'),
      isDisabled: false,
      content: <WhatsAppEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('invoices'),
      isDisabled: false,
      content: <InvoiceEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('service_order'),
      isDisabled: false,
      content: <ServiceOrderEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('payments'),
      isDisabled: false,
      content: <PaymentsEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: "Assesment Form",
      isDisabled: false,
      content: <AssesmentFormEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index)
      }
    }
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" />
          {t('email')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default EmailSettingsMain;
