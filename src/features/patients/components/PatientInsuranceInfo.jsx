import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import {
  AddUpdatePatientInsurance,
  GetPatientInsurances,
  PolicyWithInsuranceId,
  SinglePatientInsurance,
} from '../config/PatientApi';
import { handleSelectedClass } from '../config/PatientSlice';
import match from 'autosuggest-highlight/match';
import parse from 'autosuggest-highlight/parse';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import { renderOption } from 'src/utils/formateStrings';

const PatientInsuranceInfo = ({ pId }) => {
  const dispatch = useDispatch();
  const { selectedPolicyList, selectedClassList, patientInsuranceList, selectedPatientInsurance } = useSelector(
    (state) => state.PatientSlice
  );
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const { handleSubmit, control, setValue, watch, setError, clearErrors } = useForm({
    defaultValues: {
      selectedInsurance: '',
      selectedPolicy: '',
      selectedClass: '',
      policy_number: '',
      policy_start_date: '',
      policy_expiry_date: '',
      policy_deductable: '',
      co_insurance_percent: '',
      approval_limit: '',
      co_insurance_max: '',
      co_insurance_by: '',
      member_id: '',
    },
  });

  const [dataLoading, setDataLoading] = useState(false);

  useEffect(() => {
    if (selectedPatientInsurance?.insurance_id) {
      setDataLoading(true);
      setValue('member_id', selectedPatientInsurance?.member_id || '');
      dispatch(GetPatientInsurances(logedInBUObj?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const findIns = data?.data?.find((i) => i?.id === selectedPatientInsurance?.insurance_id);
            setValue('selectedInsurance', findIns);
          }
        });

      dispatch(PolicyWithInsuranceId(selectedPatientInsurance?.insurance_id))
        .unwrap()
        .then(({ data }) => {
          setDataLoading(false);
          if (data?.success) {
            const findPolicy = data?.data?.find((i) => i?.id === selectedPatientInsurance?.policy_id);
            const findClass = findPolicy?.class_list?.find((i) => i?.id === selectedPatientInsurance?.class_id);
            var sDate = findPolicy?.start_date ? moment(findPolicy?.start_date).format('DD-MM-YYYY') : '';
            var eDate = selectedPatientInsurance?.expiry_date
              ? moment(selectedPatientInsurance?.expiry_date).format('DD-MM-YYYY')
              : '';
            setValue('selectedPolicy', findPolicy);
            setValue('policy_number', findPolicy?.policy_number || '');
            setValue('policy_start_date', sDate || '');
            setValue('policy_expiry_date', eDate || '');
            setValue('policy_deductable', findPolicy?.deductible_by || '');

            setValue('selectedClass', findClass);
            setValue('approval_limit', findClass?.approval_limit || '');
            setValue('co_insurance_percent', findClass?.coinsurance || '');
            setValue('co_insurance_max', findClass?.coinsurance_maximum || '');
            setValue('co_insurance_by', findClass?.coinsurance_by || '');
            dispatch(handleSelectedClass(findPolicy?.class_list));
          }
        });
    } else {
      dispatch(SinglePatientInsurance(pId));
    }
  }, [selectedPatientInsurance]);

  const handleOpenInsurance = () => {
    if (patientInsuranceList?.length === 0) {
      dispatch(GetPatientInsurances(logedInBUObj?.id));
    }
  };

  const handleInsuranceCompany = (newValue) => {
    setValue('selectedPolicy', null);
    setValue('policy_number', '');
    setValue('policy_start_date', '');
    setValue('policy_expiry_date', '');
    setValue('policy_deductable', '');
    setValue('selectedClass', null);
    setValue('approval_limit', '');
    setValue('co_insurance_percent', '');
    setValue('co_insurance_max', '');
    setValue('co_insurance_by', '');
    dispatch(PolicyWithInsuranceId(newValue?.id));
  };

  const handlePolicy = (newValue) => {
    var sDate = newValue?.start_date ? moment(newValue?.start_date).format('DD-MM-YYYY') : '';
    var eDate = newValue?.expiry_date ? moment(newValue?.expiry_date).format('DD-MM-YYYY') : '';
    setValue('policy_number', newValue?.policy_number || '');
    setValue('policy_start_date', sDate);
    setValue('policy_expiry_date', eDate);
    setValue('policy_deductable', newValue?.deductible_by || '');
    setValue('selectedClass', null);
    setValue('approval_limit', '');
    setValue('co_insurance_percent', '');
    setValue('co_insurance_max', '');
    setValue('co_insurance_by', '');
    dispatch(handleSelectedClass(newValue?.class_list));
  };

  const handleClass = (newValue) => {
    setValue('approval_limit', newValue?.approval_limit || '');
    setValue('co_insurance_percent', newValue?.coinsurance || '');
    setValue('co_insurance_max', newValue?.coinsurance_maximum || '');
    setValue('co_insurance_by', newValue?.coinsurance_by || '');
  };

  const handlePInsurance = () => {
    if (!watch('member_id')) setError('member_id', true);
    else {
      const body = {
        business_unit_id: logedInBUObj?.id,
        patient_id: pId || '',
        type: 'Insurance',
        policy_number: watch('selectedPolicy')?.policy_number,
        approval_limit: watch('selectedClass')?.approval_limit,
        coinsurance: watch('selectedClass')?.coinsurance,
        coinsurance_maximum: watch('selectedClass')?.coinsurance_maximum,
        start_date: watch('selectedPolicy')?.start_date,
        expiry_date: watch('selectedPolicy')?.expiry_date,
        coinsurance_by: watch('selectedPolicy')?.coinsurance_by,
        deductible_by: watch('selectedPolicy')?.deductible_by,
        insurance_company_id: watch('selectedInsurance'),
        class_id: watch('selectedClass'),
        policy_id: watch('selectedPolicy'),
        member_id: watch('member_id') || '',
      };
      dispatch(AddUpdatePatientInsurance(body));
      clearErrors('member_id');
    }
  };

  return (
    <Grid
      container
      spacing={2}
      marginTop
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handlePInsurance(data))}
    >
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="selectedInsurance"
          label={t('Insurance Company')}
          isRequired={true}
          list={patientInsuranceList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => renderOption(option) || ''}
          changehandler={(newValue) => handleInsuranceCompany(newValue)}
          onOpen={() => handleOpenInsurance()}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="selectedPolicy"
          label={t('Policy Name')}
          isRequired={true}
          list={selectedPolicyList}
          isOptionEqualToValue={(option, value) =>
            `${option?.policy_holder_name}(${option?.policy_number})` ===
            `${value?.policy_holder_name}(${value?.policy_number})`
          }
          getOptionLabel={(option) =>
            option?.policy_holder_name ? `${option?.policy_holder_name}(${option?.policy_number})` : ''
          }
          renderOption={(props, option, { inputValue }) => {
            const matches = match(`${option?.policy_holder_name}(${option?.policy_number})`, inputValue, {
              insideWords: true,
            });
            const parts = parse(`${option?.policy_holder_name}(${option?.policy_number})`, matches);

            return (
              <li {...props} key={option?.id}>
                <div>
                  {parts.map((part, index) => (
                    <span
                      key={index}
                      style={{
                        fontWeight: part.highlight ? 700 : 400,
                      }}
                    >
                      {part.text}
                    </span>
                  ))}
                </div>
              </li>
            );
          }}
          changehandler={(newValue) => handlePolicy(newValue)}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="policy_number"
          label={t('Policy Number')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="selectedClass"
          label={t('Class')}
          isRequired={true}
          list={selectedClassList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.class || ''}
          changehandler={(newValue) => handleClass(newValue)}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="approval_limit"
          label={t('Approval Limit')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="co_insurance_percent"
          label={t('Co-insurance(%)')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="co_insurance_max"
          label={t('Co-insurance(max)')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="policy_start_date"
          label={t('Start Date')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="policy_expiry_date"
          label={t('Expiry Date')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="policy_deductable"
          label={t('Deductable')}
          disabled={true}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="co_insurance_by"
          label={t('Co-insurance')}
          disabled={true}
          inputValue={
            watch('selectedClass')?.coinsurance_by
              ? watch('selectedClass')?.coinsurance_by
              : watch('selectedPolicy')?.coinsurance_by
          }
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="member_id"
          label={t('Member ID')}
          isRequired={true}
          control={control}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} align="right">
        <MuiSubmitBtn variant="contained" disabled={dataLoading} text="Save" />
      </Grid>
    </Grid>
  );
};

export default PatientInsuranceInfo;
