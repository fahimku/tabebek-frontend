import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import { handlePatientInsuranceObj } from '../config/PatientSlice';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import { GetPatientCreditors } from '../config/PatientApi';

const PatientCreditModal = ({ open, close, type }) => {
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
        id: selectedPatientCredit?.id,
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
      selectedCredit: {
        id: watch('selectedCredit')?.id || '',
        code: watch('selectedCredit')?.code || '',
        name: watch('selectedCredit')?.name || '',
        patient_share: watch('patient_share') || 0,
        maximum_payable: watch('maximum_payable') || '',
        expiry_date: moment(watch('expiry_date')).format('DD-MM-YYYY') || null,
      },
    };
    dispatch(
      handlePatientInsuranceObj({
        check: 'add',
        body,
      })
    );
    close();
  };

  return (
    <MuiDialog open={open} close={close} title={t(type)} size="md" height="20rem">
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
            type="number"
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
    </MuiDialog>
  );
};

export default PatientCreditModal;
