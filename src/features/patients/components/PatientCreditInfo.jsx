import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import { getDateFormate, getToday } from '../../../constants/helper';
import { GetCreditorCompanies } from '../../insurance/pages/policies/config/PolicyApi';
import { AddUpdatePatientInsurance, PatientCreditCompany } from '../config/PatientApi';
import { handlePatientInsuranceObj } from '../config/PatientSlice';
import { useForm } from 'react-hook-form';
import { pWrapper } from './AddUpdatePatient';

const PatientCreditInfo = ({ open, close, type }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { creditorCompaniesList } = useSelector((state) => state.PolicySlice);
  const { selectedPolicyList, selectedClassList, patientCreditCompanyObj, isCash, patientInsuranceList } = useSelector(
    (state) => state.PatientSlice
  );
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  // console.log(patientCreditCompanyObj);

  const { control, setValue, watch, setError, clearErrors } = useForm({
    defaultValues: {
      selectedCredit: '',
      patient_share: '',
      maximum_payable: '',
      expiry_date: '',
    },
  });

  // useEffect(() => {
  //   if (id) {
  //     dispatch(SinglePatientInsurance(id))
  //       .unwrap()
  //       .then(({ data: { data } }) => {
  //         setSelectedCredit(data?.credit_company_id);
  //         setSelectedInsurance(data?.insurance_company_id);
  //         setSelectedPolicy(data?.policy_id);
  //         setSelectedClass(data?.class_id);
  //         setMemberId(data?.member_id);
  //         dispatch(
  //           PatientCreditCompany({
  //             patientId: id,
  //             crId: data?.credit_company_id?.id,
  //           })
  //         )
  //           .unwrap()
  //           .then(({ data: { data } }) => {
  //             setPatient_share(data?.patient_share);
  //             setMaximum_payable(data?.maximum_payable);
  //             setExpiry_date(data?.expiry_date);
  //           });
  //       });
  //   }
  // }, []);

  const handleOpenCredit = () => {
    // if (patientInsuranceList?.length === 0) {
    dispatch(GetCreditorCompanies(logedInBUObj?.id));
    // }
  };

  const handleCreditCompany = (newValue) => {
    dispatch(
      PatientCreditCompany({
        patientId: id,
        crId: newValue?.id,
      })
    )
      .unwrap()
      .then(({ data: { data } }) => {
        setValue('patient_share', data?.patient_share);
        setValue('maximum_payable', data?.maximum_payable);
        setValue('expiry_date', data?.expiry_date);
      });
  };

  const handlePatientShare = (newValue) => {
    if (newValue <= 100 && newValue >= 0) {
      setValue('patient_share', newValue);
    } else {
      toast.warn('please add correct %');
    }
  };

  const handleSave = () => {
    // const body = {
    //   credit_company_id: {
    //     id: watch('selectedCredit')?.id || '',
    //     code: watch('selectedCredit')?.code || '',
    //     name: watch('selectedCredit')?.name || '',
    //     patient_share: watch('patient_share') || 0,
    //     maximum_payable: watch('maximum_payable') || '',
    //     expiry_date: getDateFormate(watch('expiry_date')) || getDateFormate(getToday()),
    //   },
    //   type: 'Credit',
    //   patient_id: id || singlePatientView?.id,
    // };
    // if (expiry_date !== undefined) {
    //   dispatch(AddUpdatePatientInsurance(body));
    // }
  };

  return (
    <Box sx={pWrapper}>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="selectedCredit"
            label={t('Credit Company')}
            isRequired={false}
            list={creditorCompaniesList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleCreditCompany(newValue)}
            onOpen={() => handleOpenCredit()}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="patient_share"
            label={t('Patient Share(%)')}
            changehandler={(newValue) => handlePatientShare(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="maximum_payable"
            label={t('Max Payable')}
            type="number"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiDatePicker
            name="expiry_date"
            label={t('Expiry Date')}
            inputFormat="dd-MM-yyyy"
            ispast={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn type="button" variant="contained" text="Save" onClick={() => handleSave()} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientCreditInfo;
