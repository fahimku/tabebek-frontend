import {
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  MenuItem,
  TextField,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import MuiSelect from '../../../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { country_list } from '../../../../../services/shared/SharedObjects';
import { AccordionStyle, HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import {
  AddCustomer,
  GetPTs,
  InsuranceCustomer,
  SearchCustomerGroup,
  UpdateCustomer,
  ViewCustomer,
} from '../config/CustomerApi';
import { dropDownStyle } from 'src/features/clinical/pages/in-patient-treatment/components/clinical-forms/patient-progress-notes-history/PatientProgressNoteHistory';
import { toast } from 'react-toastify';
import ReactCountryFlag from 'react-country-flag';
import CustomerActivityLogs from './CustomerActivityLogs';
import { Height } from '@mui/icons-material';

const UserDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { customerPTList, singleCustomer } = useSelector((state) => state.CustomerSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [insuranceCustomers, setInsuranceCustomers] = useState([]);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      status: 'Active',
      comment: '',
    },
  });

  const [isDraft, setIsDraft] = useState(false);
  const [activityLogs, setActivityLogs] = useState([]);

  useEffect(() => {
    dispatch(GetPTs());
    dispatch(SearchCustomerGroup())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setCustomerGroups(data?.data);
        }
      });
    dispatch(InsuranceCustomer())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setInsuranceCustomers(data?.data);
        }
      });

    if (id) {
      dispatch(ViewCustomer(id || singleCustomer?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data);
          setValue('customer_code', data?.customer_code);
          setValue('customer_name', data?.name);
          setValue('other_name', data?.other_name);
          setValue('customer_group_id', data?.customer_group_information);
          setValue('status', data?.status);

          setValue('organization_name', data?.organization_name);
          setValue('website', data?.website);

          setValue('pos_customer', data?.pos_customer);
          setValue('credit_limit', data?.credit_limit);

          setValue('ship_street_name', data?.bill_address[0]?.ship_street_name);
          setValue('ship_city', data?.bill_address[0]?.ship_city);
          setValue('ship_state', data?.bill_address[0]?.ship_state);
          setValue('ship_country_id', getCountryObj(data?.bill_address[0]?.sihp_country_information?.id));
          setValue('bill_country_id', getCountryObj(data?.bill_address[0]?.bill_country_information?.id));

          setValue('ship_postal_code', data?.bill_address[0]?.ship_postal_code);
          setValue('bill_street_name', data?.bill_address[0]?.bill_street_name);
          setValue('bill_city', data?.bill_address[0]?.bill_city);
          setValue('bill_state', data?.bill_address[0]?.bill_state);
          setValue('bill_postal_code', data?.bill_address[0]?.bill_postal_code);

          setValue('title', data?.bank_details[0]?.title);
          setValue('account_number', data?.bank_details[0]?.account_number);
          setValue('iban', data?.bank_details[0]?.iban);
          setValue('swift_code', data?.bank_details[0]?.swift_code);
          setValue('payment_term_id', data?.payment_term_information);

          setValue('customer_type', data?.customer_type);
          setActivityLogs(data?.customer_log);
        });
    } else {
      dispatch(RandomGeneratedCode('customer_code'))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('customer_code', data?.code);
        });
    }
  }, []);

  function isValidURL(url) {
    const pattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
    return pattern.test(url);
  }
  const getCountryObj = (args) => {
    return country_list?.find((value) => {
      if (Number(args) === Number(value.value)) {
        return value;
      }
    });
  };

  const handleCustomer = (data) => {
    if (!isValidURL(data?.website)) {
      return toast.warn('Please enter valid Web URL');
    }
    const body = {
      id,
      data: {
        customer_code: data?.customer_code || '1',
        name: data?.customer_name,
        other_name: data?.other_name,
        customer_group_id: data?.customer_group_id?.id,
        organization_name: data?.organization_name,
        website: data?.website,
        status: data?.status || '',
        pos_customer: data?.pos_customer ? 1 : 0,
        credit_limit: data?.credit_limit,
        customer_type: data?.customer_type,
        activity_log: '',
        bill_address: {
          ship_street_name: data?.ship_street_name,
          ship_city: data?.ship_city,
          ship_country_id: data?.ship_country_id?.value,
          bill_country_id: data?.bill_country_id?.value,
          ship_state: data?.ship_state,
          ship_postal_code: data?.ship_postal_code,
          bill_street_name: data?.bill_street_name,
          bill_city: data?.bill_city,
          bill_state: data?.bill_state,
          bill_postal_code: data?.bill_postal_code,
        },
        bank_details: {
          title: data?.title,
          account_number: data?.account_number,
          iban: data?.iban,
          swift_code: data?.swift_code,
          account_format: 'xxx-xxx-xxx-xxx-xxx',
        },

        tpa_insurance:
          data?.customer_type !== 'TPA'
            ? []
            : data?.tpa_insurance.map((v) => {
                return {
                  ins_customer_id: v?.id,
                  credit_limit: v?.id,
                };
              }) || [],

        payment_term_id: data?.payment_term_id?.id || '',
        comment: data?.comment || '',
        // statics new prams are here
        territory_id: '',
        from_lead_id: '',
        from_opportunity_id: '',
        acc_manager_id: '',
        customer_status: 'Approved',
        created_by_id: userData?.id,
        approved_by_id: userData?.id,
        message: id ? 'Customer updated' : 'Customer created',
      },
    };

    if (id) {
      dispatch(UpdateCustomer(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success === true) {
            navigate('/customers');
            reset();
          }
        });
    } else {
      dispatch(AddCustomer(body.data))
        .unwrap()
        .then(({ data }) => {
          if (data?.success === true) {
            navigate('/customers');
            reset();
          }
        });
    }
  };

  const taxList = ['Active', 'InActive'];

  return (
    <>
      <Grid container>
        <Grid item xs={12}>
          <Grid
            container
            spacing={2}
            component="form"
            noValidate
            onSubmit={handleSubmit((data) => handleCustomer(data))}
          >
            <Grid item xs={12} lg={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle HeadTitle>{t('Customer Details')}</HeadTitle>
                  </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="customer_code"
                    label={t('Customer Code')}
                    disabled={true}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    isRequired={true}
                    name="customer_name"
                    label={t('Customer Name')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    isRequired={true}
                    name="other_name"
                    label={t('Other Name')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="organization_name"
                    label={t('Organization Name')}
                    isRequired={false}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="website"
                    label={t('Website')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiSelect
                    label={t('Status')}
                    changehandler={() => setIsDraft(true)}
                    name="status"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  >
                    {taxList?.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                    ))}
                  </MuiSelect>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    label={t('Payment Terms')}
                    changehandler={() => setIsDraft(true)}
                    name="payment_term_id"
                    list={customerPTList}
                    getOptionLabel={(option) => option.payment_term || ''}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="credit_limit"
                    label={t('Credit Limit')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    label={t('Customer Group')}
                    changehandler={() => setIsDraft(true)}
                    name="customer_group_id"
                    list={customerGroups || []}
                    getOptionLabel={(option) => option.name || ''}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    label={t('Customer Type')}
                    changehandler={() => setIsDraft(true)}
                    name="customer_type"
                    list={['TPA', 'Credit', 'Insurance', 'Company', 'Individual', 'Proprietorship', 'Partnership']}
                    getOptionLabel={(option) => option || ''}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                {watch('customer_type') === 'TPA' && (
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      sx={dropDownStyle}
                      limitTags={1}
                      size="small"
                      disableCloseOnSelect
                      options={insuranceCustomers || []}
                      value={watch('tpa_insurance')}
                      onChange={(_, newValue) => setValue('tpa_insurance', newValue)}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      getOptionLabel={(option) => `${option.customer_code} - ${option?.name}` || ''}
                      renderTags={(tagValue, getTagProps) =>
                        tagValue
                          ?.slice(0, 2)
                          ?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
                      }
                      renderOption={(props, option, { selected }) => (
                        <li {...props}>
                          <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                        </li>
                      )}
                      renderInput={(params) => (
                        <TextField focused {...params} label={t('TPA Insurance')} placeholder="Select multiple.." />
                      )}
                      // onOpen={() => {
                      //   if (buNotesList?.length === 0) {
                      //     dispatch(GetTreatmentNoteBUApi(userData?.id));
                      //   }
                      // }}
                    />
                  </Grid>
                )}
              </Grid>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle>{t('shipping_address')}</HeadTitle>
                  </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="ship_street_name"
                    label={t('Street Name')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="ship_city"
                    label={t('City')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="ship_state"
                    label={t('State')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="ship_postal_code"
                    label={t('Postal Code')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    label={t('Ship Country')}
                    name="ship_country_id"
                    isRequired={!watch('ship_country_id')?.label}
                    list={country_list}
                    isOptionEqualToValue={(option, value) => option?.value === value?.value}
                    getOptionLabel={(option) => option.label || ''}
                    renderOption={(props, option) => (
                      <li {...props}>
                        <Box component="span" mr={2}>
                          <ReactCountryFlag countryCode={option.code} svg />
                        </Box>
                        {option.label}
                      </li>
                    )}
                    endIcon={
                      watch('ship_country_id')?.code && (
                        <ReactCountryFlag countryCode={watch('ship_country_id')?.code || ''} svg />
                      )
                    }
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle>{t('bank_details')}</HeadTitle>
                  </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="title"
                    label={t('account_title')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="account_number"
                    label={t('account_number')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="iban"
                    label={t('iban')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="swift_code"
                    label={t('swift')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle>{t('Billing Address')}</HeadTitle>
                  </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <MuiTextField
                    name="bill_street_name"
                    label={t('Bill Street Name')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <MuiTextField
                    name="bill_city"
                    label={t('Bill City')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <MuiTextField
                    name="bill_state"
                    label={t('Bill State')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <MuiTextField
                    name="bill_postal_code"
                    label={t('Bill Postal Code')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <MuiAutoComplete
                    label={t('Bill Country')}
                    name="bill_country_id"
                    isRequired={!watch('bill_country_id')?.label}
                    list={country_list}
                    isOptionEqualToValue={(option, value) => option?.value === value?.value}
                    getOptionLabel={(option) => option.label || ''}
                    renderOption={(props, option) => (
                      <li {...props}>
                        <Box component="span" mr={2}>
                          <ReactCountryFlag countryCode={option.code} svg />
                        </Box>
                        {option.label}
                      </li>
                    )}
                    endIcon={
                      watch('bill_country_id')?.code && (
                        <ReactCountryFlag countryCode={watch('bill_country_id')?.code || ''} svg />
                      )
                    }
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} md={6}>
              <MuiCheckBox
                label={t('POS Customer')}
                name="pos_customer"
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <AccordionStyle>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                  <HeadTitle>Comments & Logs</HeadTitle>
                </AccordionSummary>
                <AccordionDetails>
                  <MuiTextField
                    name="comment"
                    label={t('Comment')}
                    rows={3}
                    multiline={true}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                  <CustomerActivityLogs customer_log={activityLogs} />
                </AccordionDetails>
              </AccordionStyle>
            </Grid>

            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn
                sx={{ height: '2.125rem !important' }}
                width="4rem !important"
                variant={'contained'}
                text={'Save'}
              />
            </Grid>
          </Grid>
        </Grid>
        {/* {id || singleCustomer?.id ? (
          <Grid item xs={12} lg={6}>
            <GeneralDocuments type="customer_document" idFromCom={id || singleCustomer?.id} />
          </Grid>
        ) : (
          ''
        )} */}
      </Grid>
    </>
  );
};

export default UserDetails;
