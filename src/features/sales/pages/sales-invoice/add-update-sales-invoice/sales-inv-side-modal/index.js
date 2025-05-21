import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import ProformaInvTable from './ProformaInvTable';

const SalesInvSideModal = ({ open, close, watch }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  console.log(watch('customer_id'),);

  const tabs = [
    {
      label: t('Proforma Invoices'),
      TabPanel: (
        <ProformaInvTable
          customerID={watch('customer_id')?.id || ''}
          buID={watch('business_unit_id')?.id || ''}
          close={close}
        />
      ),
      isShow: true,
    },
    // {
    //   label: t('assigned_packages'),
    //   TabPanel: <SOAssignedPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />,
    //   isShow: isAssignPkg,
    // },
    // {
    //   label: t('services'),
    //   TabPanel: <SOAllServices doctorList={doctorList} mainArrIndex={mainArrIndex} />,
    //   isShow: isSimpleSer,
    // },
    // {
    //   label: t('packages'),
    //   TabPanel: <SOAllPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />,
    //   isShow: isSimplePkg,
    // },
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
