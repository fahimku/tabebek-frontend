import React, { useEffect, useState } from 'react';
import { FormControlLabel, Grid, MenuItem, Radio } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import MuiRadioBtn from '../../../../../components/form/MuiRadioBtn';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import {
  AddInsuranceCompany,
  GetBUPaymentTerms,
  GetSearchCustomer,
  GetTpa,
  UpdateInsuranceCompany,
  ViewInsuranceCompany,
} from '../config/InsuranceApi';
import { GetSingleCustomer, handleViewSingleInsurance } from '../config/InsuranceSlice';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import GoBack from '../../../../../components/ui/GoBack';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import MuiSelect from '../../../../../components/form/MuiSelect';

const InsuranceCompanyDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      paid_by_cash: false,
      patient_share: null,
      maximum_payable: null,
      expiry_limit: null,
      ins_provider_id: '',
    },
  });
  const { viewSingleInsuranceCompany, searchCustomerList, tpaList, buPaymentTermsList } = useSelector(
    (state) => state.InsuranceSlice
  );
  // console.log(tpaList);

  const [companyOption, setCompanyOption] = useState(watch('Insurance'));
  const [customer, setCustomer] = useState('');

  useEffect(() => {
    dispatch(GetSearchCustomer());
    dispatch(GetTpa());
    dispatch(GetBUPaymentTerms());
    if (id || viewSingleInsuranceCompany?.id) {
      dispatch(ViewInsuranceCompany(id || viewSingleInsuranceCompany?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data);
          setCustomer(data?.customer_id?.name);
          setCompanyOption(data?.company_type);
          dispatch(GetSingleCustomer(data?.customer_id));
          setValue('code', data?.code);
          setValue('customer_id', data?.customer_id);
          setValue('company_type', data?.company_type);
          setValue('provider_id', data?.provider_id);
          setValue('payer_id', data?.payer_id);
          setValue('credit_limit', data?.credit_limit);
          setValue('pharmacy_discount', data?.pharmacy_discount);
          setValue('free_folowup_days', data?.free_folowup_days);
          setValue('contract_terms', data?.contract_terms);
          setValue('tpa_id', data?.tpa_id);
          setValue('payment_term_id', data?.payment_term_id);
          setValue('paid_by_cash', data?.paid_by_cash);
          setValue('patient_share', data?.patient_share);
          setValue('maximum_payable', data?.maximum_payable);
          setValue('expiry_limit', data?.expiry_limit);
          setValue('ins_provider_id', data?.ins_provider_id);
        });
    } else {
      // console.log("ppppppppppppppp");
      dispatch(RandomGeneratedCode('insurance'))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data?.code);
          setValue('code', data?.code);
        });
    }
  }, []);

  const handleCreateInsuranceCompany = (data) => {
    const body = {
      id: id || viewSingleInsuranceCompany?.id,
      insuranceObj: {
        code: data?.code || '',
        customer_id: data?.customer_id || '',
        company_type: data?.company_type || companyOption,
        provider_id: data?.provider_id || '',
        payer_id: data?.payer_id || '',
        credit_limit: data?.credit_limit || '',
        free_folowup_days: data?.free_folowup_days || '',
        pharmacy_discount: data?.pharmacy_discount || '',
        contract_terms: data?.contract_terms || {},
        customer_id: data?.customer_id || {},
        tpa_id: data?.tpa_id || {},
        payment_term_id: data?.payment_term_id || {},
        paid_by_cash: data?.paid_by_cash,
        patient_share: data.patient_share,
        maximum_payable: data.maximum_payable,
        expiry_limit: data.expiry_limit,
        ins_provider_id: data?.ins_provider_id,
      },
    };
    if (id || viewSingleInsuranceCompany?.id) {
      dispatch(UpdateInsuranceCompany(body)).then(() => {
        dispatch(handleViewSingleInsurance({}));
      });
    } else {
      dispatch(AddInsuranceCompany(body.insuranceObj));
      // .then(() => {
      //   dispatch(handleViewSingleInsurance({}));
      // });
    }
  };

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCreateInsuranceCompany)}>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/insurance" />
            {t('company_details')}
          </HeadTitle>
        </TitleWrapper>
      </Grid>
      {!(id || viewSingleInsuranceCompany?.id) && (
        <Grid item xs={12}>
          <MuiRadioBtn
            name="Insurance"
            defaultSelected="Insurance"
            radioDir="row"
            option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel value="Insurance" control={<Radio size="small" />} label={t('insurance_company')} />
            <FormControlLabel value="TPA" control={<Radio size="small" />} label={t('tpa')} />
            <FormControlLabel value="Creditor" control={<Radio size="small" />} label={t('creditor')} />
          </MuiRadioBtn>
        </Grid>
      )}
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="code"
          label={t('code')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          name="customer_id"
          label={t('select_customer')}
          defaultValue={customer}
          list={searchCustomerList}
          getOptionLabel={(option) => option.name || customer}
          inputValue={customer}
          onInputChange={(newValue) => setCustomer(newValue)}
          changehandler={(data) => dispatch(GetSingleCustomer(data))}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {(companyOption === 'Insurance' || companyOption === 'TPA') && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="provider_id"
            label={t('provider_code')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {(companyOption === 'Insurance' || companyOption === 'TPA') && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="payer_id"
            label={t('payer_id')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {companyOption === 'Insurance' && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="ins_provider_id"
            label={t('Provider Id')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
      )}
      {(companyOption === 'Insurance' || companyOption === 'TPA') && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="free_folowup_days"
            label={t('free_followup')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {companyOption === 'Creditor' && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="credit_limit"
            label={t('credit_limit')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="pharmacy_discount"
          label={t('pharmacy_discount')}
          type="number"
          changehandler={(newValue) => setValue('pharmacy_discount', newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {companyOption === 'Insurance' && (
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="tpa_id"
            label={t('select_tpa')}
            list={tpaList}
            getOptionLabel={(option) => option.name || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          name="payment_term_id"
          label={t('payment_terms')}
          list={buPaymentTermsList}
          getOptionLabel={(option) => option.payment_term || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {companyOption === 'Creditor' && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_share"
            label={t('patient share')}
            type="number"
            // changehandler={(newValue) =>
            //   setValue("pharmacy_discount", newValue)
            // }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {companyOption === 'Creditor' && (
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="maximum_payable"
            label={t('maximum payable')}
            type="number"
            // changehandler={(newValue) =>
            //   setValue("pharmacy_discount", newValue)
            // }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {companyOption === 'Creditor' && (
        <Grid item xs={12} md={6}>
          <MuiSelect
            name="expiry_limit"
            label={t('expiry limit')}
            // value={status}
            // changeHandler={(newValue) => setStatus(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          >
            {expiryLimitList?.map((item) => (
              <MenuItem value={item?.value}>{item?.name}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
      )}
      {companyOption === 'Creditor' && (
        <Grid item xs={12} md={6}>
          <MuiCheckBox
            name="paid_by_cash"
            label="Is appear in Paid by on Cash Invoice."
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      <Grid item xs={12} align="right">
        <MuiSubmitBtn text={id || viewSingleInsuranceCompany?.id ? t('update') : t('create')} />
      </Grid>
    </Grid>
  );
};

export default InsuranceCompanyDetails;

const expiryLimitList = [
  {
    name: '3 Month',
    value: 90,
  },
  {
    name: '6 Month',
    value: 180,
  },
  {
    name: '9 Month',
    value: 270,
  },
  {
    name: '1 Year',
    value: 3600,
  },
];
