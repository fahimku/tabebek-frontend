import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { redirect, useNavigate, useParams } from 'react-router-dom';
import { AccordionDetails, AccordionSummary, Box, Grid, Tab, Tabs } from '@mui/material';
import {
  AccordionStyle,
  HeadTitle,
  TitleWrapper,
  boxWrapper,
  tabBox,
} from '../../../../../services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import VendorDetails from './Details';
import AccountSettings from './AccountSettings';
import Settings from './Settings';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useFieldArray, useForm } from 'react-hook-form';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SalesAndPurchase from './SalesAndPurchase';
import BankDetails from './BankDetails';
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';
import { getAccountSettingType, getChartAccountsDropdown } from 'src/features/accounts/config/AccountsApi';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleVendorActivityLogs } from '../config/VendorSlice';
import LogsComponent from './LogsComponent';

const AddupdateVendors = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { accountSettingsTypes } = useSelector((state) => state.AccountsSlice);
  const { singleVendor, activityLogs } = useSelector((state) => state.VendorSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const navigate = useNavigate();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      vendor_group_id: '',
      tax_id: '',
      company_number: '',
      phone: '',
      mobile: '',
      zip: '',
      email: '',
      other_email: '',
      website: '',
      language: '',
      tag: [],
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
  const handleAddUpdate = (data) => {
    const body = {
      company_type: 'Company',
      vendor_status: 'Approved',
      vendor_group_id: data?.vendor_group_id?.id || '',
      name: data?.name || '',
      other_name: data?.other_name || '',
      tax_id: data?.tax_id || '',
      company_number: data?.company_number || '',
      phone: data?.phone || '',
      zip: data?.zip || '',
      mobile: data?.mobile || '',
      email: data?.email || '',
      other_email: data?.other_email || '',
      website: data?.website || '',
      language: data?.language || '',
      tag: (data?.tag && data?.tag.map((v) => v).toString()) || '',
      street: data?.street || '',
      city: data?.city || '',
      neighborhood: data?.neighborhood || '',
      state: data?.state || '',
      zip: data?.zip || '',
      country: data?.country?.value || '',
      buliding_number: data?.buliding_number || '',
      plot_identification: data?.plot_identification || '',
      sale_person: (data?.sale_person && data?.sale_person?.id) || '',
      sale_payment_term: (data?.sale_payment_term && data?.sale_payment_term?.id) || '',
      sale_price_list: data?.sale_price_list || '',
      buyer_person: (data?.buyer_person && data?.buyer_person?.id) || '', /// need to confirm
      buyer_payment_term: data?.buyer_payment_term || '',
      recipt_reminber: data?.recipt_reminber,
      supplier_currency: 'SAR',
      activity_log: id ? activityLogs : '',
      account_setting: data.account_setting.map((val) => {
        return {
          account_id: val?.account_id?.id,
          type_id: val?.type_id,
        };
      }),
      bank_detail: data?.bank_detail,
      comment: data?.comment || '',
    };

    dispatch(id ? UpdateVendors({ id, body }) : AddVendors(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          if (!id) {
            navigate('/vendors/update-vendor/' + data.id, { replace: true });
          }
          fetchSingleVendor(data.id);
        }
      });
  };
  const fetchSingleVendor = (id) => {
    dispatch(GetSingleVendor(id))
      .unwrap()
      .then(({ data: { data, success } }) => {
        if (success) {
          setValue('company_type', data?.company_type || '');
          setValue('vendor_status', data?.vendor_status || '');
          setValue('vendor_group_id', data?.vendor_group_information || '');
          setValue('name', data?.name || '');
          setValue('other_name', data?.other_name || '');
          setValue('tax_id', data?.tax_id || '');
          setValue('company_number', data?.company_number || '');
          setValue('phone', data?.phone || '');
          setValue('mobile', data?.mobile || '');
          setValue('email', data?.email || '');
          setValue('other_email', data?.other_email || '');
          setValue('website', data?.website || '');
          setValue('language', data?.language || '');
          setValue('tag', data?.tag ? data?.tag.split(',') : '');
          setValue('street', data?.street || '');
          setValue('city', data?.city || '');
          setValue('neighborhood', data?.neighborhood || '');
          setValue('state', data?.state || '');
          setValue('zip', data?.zip || '');
          setValue('country', { label: data?.country_information?.name, value: data?.country_information?.id } || '');
          setValue('buliding_number', data?.buliding_number || '');
          setValue('plot_identification', data?.plot_identification || '');
          setValue('sale_person', data?.sale_person || '');
          setValue('sale_payment_term', data?.sale_payment_term || '');
          setValue('sale_price_list', data?.sale_price_list || '');
          setValue('buyer_person', data?.buyer_person || '');
          setValue('buyer_payment_term', data?.buyer_payment_term_information || '');
          setValue('recipt_reminber', data?.recipt_reminber);
          setValue('supplier_currency', data?.supplier_currency || 'SAR');
          setValue('zip', data?.zip || '');
          setValue(
            'account_setting',
            (data?.account_setting &&
              data?.account_setting.map((val) => {
                return {
                  type_id: val?.id,
                  account_id: val?.account_information || '',
                };
              })) ||
              ''
          );
          setValue('bank_detail', data?.bank_detail || '');
        }
      });
  };
  useEffect(() => {
    if (id) {
      fetchSingleVendor(id);
    }
    if (accountSettingsTypes.length > 0) {
      return;
    }
    dispatch(getAccountSettingType({ type: 'Vendor', vendor_id: '' })); // need to confirm
    dispatch(getChartAccountsDropdown(''));
  }, []);

  const { fields, append, replace } = useFieldArray({
    control,
    name: 'account_setting',
  });

  useEffect(() => {
    if (!id) {
      if (watch('account_setting').length === 0) {
        if (accountSettingsTypes.length > 0) {
          const initialSettings = accountSettingsTypes.map((type) => ({
            type_id: type?.id,
            account_id: type?.account_information || '',
          }));
          replace(initialSettings); // Populate field array
        }
      }
    }
  }, [accountSettingsTypes, replace]);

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
        {id && (
          <Grid item xs={12} mt={2}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>{t('comments_and_logs')}</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  changehandler={(newValue) => {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Comment`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: '',
                      })
                    );
                  }}
                  multiline={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
                {singleVendor && singleVendor?.log && singleVendor?.log.length > 0 && (
                  <Box mt={1.5}>
                    <LogsComponent logsData={singleVendor?.log} />
                  </Box>
                )}
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        )}
      </Box>
    </>
  );
};

export default AddupdateVendors;
