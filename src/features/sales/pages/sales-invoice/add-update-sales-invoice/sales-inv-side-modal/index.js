import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import ProformaInvTable from './ProformaInvTable';
import SalesGobalServices from './SalesGobalServices';
import SalesGlobalProducts from './SalesGlobalProducts';

const SalesInvSideModal = ({ open, close, watch }) => {
  const companyType = watch('customer_id')?.company_type;
  const patientInfo = watch('patient_id');
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('services'),
      TabPanel: (
        <SalesGobalServices companyType={companyType} patientInfo={patientInfo} customerArr={watch('customer_id')} />
      ),
      isShow: companyType === 'Cash',
    },
    {
      label: t('Items'),
      TabPanel: (
        <SalesGlobalProducts companyType={companyType} patientInfo={patientInfo} customerArr={watch('customer_id')} />
      ),
      isShow: companyType === 'Cash',
    },
    {
      label: t('Proforma Invoices'),
      TabPanel: (
        <ProformaInvTable
          customerID={watch('customer_id')?.id || ''}
          buID={watch('business_unit_id')?.id || ''}
          close={close}
        />
      ),
      isShow: companyType === 'Insurance',
    },
  ];

  return (
    <MuiSideModal open={open} close={close} title={t('Items')}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box sx={tabBox}>
            <Tabs value={value} onChange={handleChange} aria-label="s_p">
              {tabs
                ?.filter((j) => j?.isShow)
                ?.map((v, i) => (
                  <Tab label={v?.label} value={i} />
                ))}
            </Tabs>
          </Box>
        </Grid>
        <Grid item xs={12}>
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <TabPanel value={value} index={i}>
                {v?.TabPanel}
              </TabPanel>
            ))}
        </Grid>
      </Grid>
    </MuiSideModal>
  );
};

export default SalesInvSideModal;
