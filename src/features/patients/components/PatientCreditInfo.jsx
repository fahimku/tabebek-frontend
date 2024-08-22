import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import { AddUpdatePatientInsurance, GetPatientCreditors } from '../config/PatientApi';
import { useForm } from 'react-hook-form';
import { pWrapper } from './AddUpdatePatient';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';
import moment from 'moment';

const PatientCreditInfo = ({ pId }) => {
  const dispatch = useDispatch();
  const { selectedPatientCredit, creditorCompanies } = useSelector((state) => state.PatientSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const { control, setValue, watch } = useForm({
    defaultValues: {
      selectedCredit: '',
      patient_share: '',
      maximum_payable: '',
      expiry_date: null,
    },
  });

  useEffect(() => {
    if (selectedPatientCredit?.id) {
      setValue('selectedCredit', {
        id: selectedPatientCredit?.credit_id,
        code: selectedPatientCredit?.credit_code,
        name: selectedPatientCredit?.credit_name,
      });
      setValue('patient_share', selectedPatientCredit?.patient_share || 0);
      setValue('maximum_payable', selectedPatientCredit?.maximum_payable || 0);
      setValue('expiry_date', moment(selectedPatientCredit?.expiry_limit, 'DD-MM-YYYY'));
    }
  }, [selectedPatientCredit]);

  const handleOpenCredit = () => {
    if (creditorCompanies?.length === 0) {
      dispatch(GetPatientCreditors(logedInBUObj?.id));
    }
  };

  const handleCreditCompany = (newValue) => {
    setValue('patient_share', 0);
    setValue('maximum_payable', 0);
    setValue('expiry_date', null);
  };

  const handlePatientShare = (newValue) => {
    if (newValue <= 100 && newValue >= 0) {
      setValue('patient_share', newValue);
    } else {
      toast.warn('Please add correct %');
    }
  };

  const handleSave = () => {
    const body = {
      credit_company_id: {
        id: watch('selectedCredit')?.id || '',
        code: watch('selectedCredit')?.code || '',
        name: watch('selectedCredit')?.name || '',
        patient_share: watch('patient_share') || 0,
        maximum_payable: watch('maximum_payable') || '',
        expiry_date: moment(watch('expiry_date')).format('DD-MM-YYYY') || null,
      },
      type: 'Credit',
      patient_id: pId,
    };
    if (!watch('expiry_date')) toast.warn('Expiry date required.');
    else {
      dispatch(AddUpdatePatientInsurance(body));
    }
  };

  return (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="selectedCredit"
          label={t('Credit Company')}
          isRequired={false}
          list={creditorCompanies}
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
        >
          <ShowInfoIcon title="Maximum patient share" type="hover" />
        </MuiTextField>
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="maximum_payable"
          label={t('Max Payable(Amt.)')}
          type="number"
          control={control}
          rules={{
            required: false,
          }}
        >
          <ShowInfoIcon title="Maximum Creditor Payable" type="hover" />
        </MuiTextField>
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
  );
};

export default PatientCreditInfo;
