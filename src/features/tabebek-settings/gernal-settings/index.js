import React from 'react';
import { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import AppointmentCancelationSettingsMain from './cancelation-settings/Appointment';
import { t } from 'i18next';
import InvoiceCancelationSettingsMain from './cancelation-settings/invoice';
import ServiceOrderCancelationSettingsMain from './cancelation-settings/service-order';
import PaymentCancelationSettingsMain from './cancelation-settings/payment';

const GeneralSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: t('appointment'),
      content: <AppointmentCancelationSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('service_order'),
      content: <ServiceOrderCancelationSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('invoice'),
      content: <InvoiceCancelationSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('payment'),
      content: <PaymentCancelationSettingsMain />,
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
          {t('cancelation settings')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default GeneralSettingsMain;
