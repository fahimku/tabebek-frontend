import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from '../../../../../services/shared/sharedStyle';

import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import VendorDetails from './Details';
import Tax from './Tax';
// import ContactAndAddress from './ContactAndAddress';
import AccountSettings from './AccountSettings';
import Settings from './Settings';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import SalesAndPurchase from './SalesAndPurchase';
import BankDetails from './BankDetails';

const AddupdateVendors = () => {
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      vendor_group_id: '',
      tax_id: '',
      company_number: '',
      phone: '',
      mobile: '',
      email: '',
      other_email: '',
      website: '',
      language: 'English',
      tag: '',
      street: '',
      city: '',
      neighborhood: '',
      state: '',
      zip: '',
      country: '',
      buliding_number: '',
      plot_identification: '',
      company_type: 'Company',
      vendor_status: 'Approved',
      sale_person: '',
      sale_payment_term: '',
      sale_price_list: '',
      buyer_person: '',
      buyer_payment_term: '',
      recipt_reminber: false,
      supplier_currency: '',
      account_setting: [],
      bank_detail: [
        {
          id: '',
          account_title: '',
          account_number: '',
          account_iban: '',
          account_swift_code: '',
          account_format: '',
        },
      ],
      comment: '',
    },
  });

  const [valueTab, setValueTab] = useState(0);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <VendorDetails {...{ handleSubmit, control, setValue, watch }} />,
    },

    {
      Tab: <Tab label="Sales and Purchase" value={1} />,
      TabPanel: <SalesAndPurchase {...{ handleSubmit, control, setValue, watch }} />,
    },
    {
      Tab: <Tab label="Account Settings" value={2} />,
      TabPanel: <AccountSettings {...{ handleSubmit, control, setValue, watch }} />,
    },
    {
      Tab: <Tab label="Bank Details" value={3} />,
      TabPanel: <BankDetails {...{ handleSubmit, control, setValue, watch }} />,
    },

    {
      Tab: <Tab label="Settings" {...{ handleSubmit, control, setValue, watch }} value={4} />,
      TabPanel: <Settings />,
    },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };
  const handleAddUpdate = () => {
    console.log('helo isrilg');
  };
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/vendors" />
          {id ? t('update_vendor') : t('add_vendor')}
        </HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper} component={'form'} noValidate onSubmit={handleSubmit(handleAddUpdate)}>
        <Box sx={tabBox}>
          <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs.length > 0 &&
              tabs.map((v, i) => (
                <TabPanel value={valueTab} index={i}>
                  {v.TabPanel}
                </TabPanel>
              ))}
          </Grid>
        </Grid>
        <Grid item xs={12} textAlign="right" mt={2}>
          <MuiSubmitBtn text={t(id ? 'update' : 'save')} variant="contained" />
        </Grid>
      </Box>
    </>
  );
};

export default AddupdateVendors;
