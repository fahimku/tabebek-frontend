import { Grid, MenuItem } from '@mui/material';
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
import GeneralDocuments from '../../../../../components/ui/GeneralDocuments';
import GoBack from '../../../../../components/ui/GoBack';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { country_list } from '../../../../../services/shared/SharedObjects';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { AddCustomer, GetPTs, UpdateCustomer, ViewCustomer } from '../config/CustomerApi';

const UserDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { customerPTList, singleCustomer } = useSelector((state) => state.CustomerSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      shipping_country_id: {},
      status: 'Active',
      address: '',
    },
  });

  const [isDraft, setIsDraft] = useState(false);
  // console.log(customerPTList);

  useEffect(() => {
    dispatch(GetPTs());

    if (id || singleCustomer?.id) {
      dispatch(ViewCustomer(id || singleCustomer?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data);
          setValue('customer_code', data?.customer_code);
          setValue('customer_name', data?.name);
          setValue('status', data?.status);
          setValue('primary_contact_number', data?.primary_contact_number);
          setValue('secondary_contact_number', data?.secondary_contact_number);
          setValue('primary_email_id', data?.primary_email_id);
          setValue('secondary_email_id', data?.secondary_email_id);
          setValue('organization_name', data?.organization_name);
          setValue('website', data?.website);
          setValue('tax_number', data?.tax_number);
          setValue('pos_customer', data?.pos_customer);
          setValue('credit_limit', data?.credit_limit);
          setValue('shipping_street_name', data?.shipping_street_name);
          setValue('shipping_city', data?.shipping_city);
          setValue('shipping_state', data?.shipping_state);
          setValue('shipping_postal_code', data?.shipping_postal_code);
          setValue('bank_account_title', data?.bank_account_title);
          setValue('bank_account_number', data?.bank_account_number);
          setValue('bank_account_iban', data?.bank_account_iban);
          setValue('bank_account_swift', data?.bank_account_swift);
          setValue('shipping_country_id', data?.shipping_country_id);
          setValue('payment_terms', data?.payment_terms);
          setValue('address', data?.address);
        });
    } else {
      dispatch(RandomGeneratedCode('customer_code'))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('customer_code', data?.code);
        });
    }
  }, []);

  const handleCustomer = (data) => {
    const body = {
      id,
      data: {
        customer_code: data?.customer_code || '1',
        name: data?.customer_name,
        primary_contact_number: data?.primary_contact_number,
        secondary_contact_number: data?.secondary_contact_number,
        primary_email_id: data?.primary_email_id,
        secondary_email_id: data?.secondary_email_id,
        organization_name: data?.organization_name,
        website: data?.website,
        tax_number: data?.tax_number,
        status: data?.status || '',
        pos_customer: data?.pos_customer | false,
        credit_limit: data?.credit_limit,
        shipping_street_name: data?.shipping_street_name,
        shipping_city: data?.shipping_city,
        shipping_state: data?.shipping_state,
        shipping_postal_code: data?.shipping_postal_code,
        billing_street_name: 'Street no. 3',
        billing_city: 'Chandigarh',
        billing_state: 'CHD',
        billing_postal_code: '160062',
        bank_account_title: data?.bank_account_title,
        bank_account_number: data?.bank_account_number,
        bank_account_iban: data?.bank_account_iban,
        bank_account_swift: data?.bank_account_swift,
        bank_account_format: 'xxx-xxx-xxx-xxx-xxx',
        shipping_country_id: data?.shipping_country_id || {
          value: 101,
          label: 'India',
        },
        billing_country_id: {
          value: 101,
          label: 'India',
        },
        payment_terms: data?.payment_terms || {},
        address: data?.address,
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
                    label={t('customer_code')}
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
                    label={t('customer_name')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="primary_contact_number"
                    label={t('primary_contact_number')}
                    type="number"
                    isRequired={true}
                    control={control}
                    changehandler={(value) => {
                      setValue('primary_contact_number', value);
                      setIsDraft(true);
                    }}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="secondary_contact_number"
                    label={t('secondary_contact_number')}
                    type="number"
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="primary_email_id"
                    label={t('primary email id')}
                    isRequired={true}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: true,
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email',
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="secondary_email_id"
                    label={t('secondary_email_id')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="organization_name"
                    label={t('organization_name')}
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
                    label={t('website')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="tax_number"
                    label={t('tax_number')}
                    changehandler={() => setIsDraft(true)}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiSelect
                    label={t('status')}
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
                    label={t('payment_terms')}
                    changehandler={() => setIsDraft(true)}
                    name="payment_terms"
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
                    label={t('credit_limit')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiCheckBox
                    label={t('pos_customer')}
                    name="pos_customer"
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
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
                    name="shipping_street_name"
                    label={t('street_name')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="shipping_city"
                    label={t('city')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="shipping_state"
                    label={t('state')}
                    changehandler={() => setIsDraft(true)}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="shipping_postal_code"
                    label={t('postal_code')}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="shipping_country_id"
                    changehandler={() => setIsDraft(true)}
                    label={t('select_a_country')}
                    list={country_list}
                    getOptionLabel={(option) => option.label || ''}
                    control={control}
                    rules={{
                      required: false,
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
                    name="bank_account_title"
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
                    name="bank_account_number"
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
                    name="bank_account_iban"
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
                    name="bank_account_swift"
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
            <Grid item xs={12} md={12}>
              <MuiTextField
                name="address"
                multiline={true}
                changehandler={() => setIsDraft(true)}
                rows={3}
                label={t('address')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn
                width="8.75rem !important"
                variant={'contained'}
                text={id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
              />
            </Grid>
            <Grid item xs={12} lg={6}></Grid>
          </Grid>
        </Grid>
        {id || singleCustomer?.id ? (
          <Grid item xs={12} lg={6}>
            <GeneralDocuments type="customer_document" idFromCom={id || singleCustomer?.id} />
          </Grid>
        ) : (
          ''
        )}
      </Grid>
    </>
  );
};

export default UserDetails;
