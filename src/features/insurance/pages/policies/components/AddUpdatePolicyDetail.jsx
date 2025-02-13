import React, { useEffect, useState } from 'react';
import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import { t } from 'i18next';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { AccordionStyle, HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import {
  AddPolicy,
  FindInsurance,
  GetCreditorCompanies,
  GetInsuranceCompanies,
  UpdatePolicy,
  ViewSinglePolicy,
} from '../config/PolicyApi';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import GoBack from '../../../../../components/ui/GoBack';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import PolicyLogsComponent from './PolicyLogsComponent';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getToday } from 'src/constants/helper';

let today = new Date().toLocaleDateString();
console.log(today)
const AddUpdatePolicyDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const [insuranceList, setInsuranceList] = useState([]);

  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      code: '',
      policy_holder_name: '',
      policy_number: '',
      start_date: getToday(),
      expiry_date: getToday(),
      // certificate_number: '',
      free_folowup_days: '',
      free_folowup_days_dental: '',
      // contact_persion: '',
      // credit_limit: '',
      // address: '',
      insurance_id: '',
      coinsurance_by_id: '',
      deductible_by_id: '',
      network_id: '',
      coverage_type: '',
      status: 'Active',
      comment: '',
    },
  });
  const { insuranceCompaniesList, creditorCompaniesList, singlePolicy } = useSelector((state) => state.PolicySlice);
  //   console.log(creditorCompaniesList);

  const [companyOption, setCompanyOption] = useState(watch('company_type'));

  useEffect(() => {
    dispatch(GetInsuranceCompanies());
    dispatch(GetCreditorCompanies());
    if (id || singlePolicy?.id) {
      dispatch(ViewSinglePolicy(id || singlePolicy?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('code', data?.code);
          setValue('policy_holder_name', data?.policy_holder_name);
          setValue('policy_number', data?.policy_number);
          setValue('start_date', data?.start_date);
          setValue('expiry_date', data?.expiry_date);
          setValue('free_folowup_days', data?.free_folowup_days);
          setValue('free_folowup_days_dental', data?.free_folowup_days_dental);
          // setValue('certificate_number', data?.certificate_number);
          // setValue('address', data?.address);
          // setValue('contact_persion', data?.contact_persion);
          // setValue('credit_limit', data?.credit_limit);
          setValue('coinsurance_by_id', data?.coinsurance_by_id);
          setValue('deductible_by_id', data?.deductible_by_id || '');
          setValue('network_id', data?.network_id || '');
          setValue('coverage_type', data?.coverage_type || '');
          setValue('insurance_id', data?.insurance_information || '');
        });
    }
    // else {
    //   // dispatch(RandomGeneratedCode('policy_code'))
    //   //   .unwrap()
    //   //   .then(({ data: { data } }) => {
    //   //     setValue('code', data?.code);
    //   //   });
    // }
  }, []);

  const handleCreateUpdatePolicy = ({ insurance_id, ...data }) => {
    // console.log(data);
    const body = {
      id: id || singlePolicy?.id,
      policyObj: {
        ...data,
        insurance_id: insurance_id?.id,
        deductible_by_id: '', // sending static blank for now
        business_unit_id: logedinBusinessunitList[0]?.id,
        created_by_id: userData?.id,
        approved_by_id: userData?.id,
        message: id ? 'Updated Successfully' : 'Create Successfully',
        activity_log: '',
      },
    };
    if (id || singlePolicy?.id) {
      dispatch(UpdatePolicy(body));
    } else {
      dispatch(AddPolicy(body.policyObj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            navigate(`/insurance/policy/update/${data?.id}`, { replace: true });
          }
        });
    }
  };

  useEffect(() => {
    if (logedinBusinessunitList[0]?.id) {
      dispatch(FindInsurance(logedinBusinessunitList[0]?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setInsuranceList(data?.data);
          }
        });
    }
  }, []);

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCreateUpdatePolicy)}>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          isRequired={true}
          name="insurance_id"
          disableClearable={true}
          disabled={id || singlePolicy?.id ? true : false}
          label={t('insurance_company')}
          // list={insuranceCompaniesList}
          list={insuranceList || []}
          getOptionLabel={(option) => `${option.code ? option?.code + ' - ' : ''} ${option?.name || ''}`}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      {id && (
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="code"
            label={t('code')}
            control={control}
            disabled={true}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={true}
          name="policy_holder_name"
          label={t('policy_holder_name')}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={true}
          name="policy_number"
          label={t('policy_number')}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={6} md={4}>
        {/* <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('expiry_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        /> */}

        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          isClearable={false}
          onChange={(date) => {
            setValue('start_date', date);
          }}
        />
      </Grid>
      <Grid item xs={6} md={4}>
        <CustomDatePicker
          label={t('expiry_date')}
          selected={watch('expiry_date')}
          onChange={(date) => {
            setValue('expiry_date', date);
          }}
          isClearable={false}
        />
        {/* <MuiDatePicker
          name="expiry_date"
          label={t('expiry_date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          isRequired={false}
          control={control}
          rules={{
            required: false,
          }}
        /> */}
      </Grid>
      {/* <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="certificate_number"
          label={t('certificate_number')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="free_folowup_days"
          label={t('free_followup_days')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="free_folowup_days_dental"
          label={t('free_followup_days_dental')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {/* <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="contact_persion"
          label={t('contact_person')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      {/* <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="credit_limit"
          label={t('credit_limit')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="network_id"
          label={t('Network Id')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          isRequired={true}
          name="coverage_type"
          label={t('Coverage Type')}
          list={['Extended Healthcare', 'Health Spending Account', 'Dental Care Policy', 'Disease Specific Policy']}
          getOptionLabel={(option) => option || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {/* <Grid item xs={12} md={4}>
        <MuiTextField
          isRequired={false}
          name="address"
          label={t('address')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="status"
          label={t('Status')}
          disableClearable={true}
          list={['Active', 'InActive']}
          getOptionLabel={(option) => option || ''}
          control={control}
          required={true}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="coinsurance_by_id"
          label={t('co_insurance_by')}
          list={creditorCompaniesList}
          getOptionLabel={(option) => option.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="deductible_by_id"
          disableClearable={true}
          label={t('deductable_by')}
          list={creditorCompaniesList}
          getOptionLabel={(option) => option.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} align="right">
        <MuiSubmitBtn variant="contained" text={id || singlePolicy?.id ? t('update') : t('Save')} />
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
            <PolicyLogsComponent logsArr={[]} />
          </AccordionDetails>
        </AccordionStyle>
      </Grid>
    </Grid>
  );
};

export default AddUpdatePolicyDetail;
