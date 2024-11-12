import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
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
import { AccordionStyle, HeadTitle, StyledTimeLine } from 'src/services/shared/sharedStyle';
import { TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getDateFormate } from 'src/constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';

const PatientCreditModal = ({ open, close, type }) => {
  const dispatch = useDispatch();
  const { selectedPatientCredit, creditorCompanies } = useSelector((state) => state.PatientSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const { handleSubmit, control, setValue, watch } = useForm({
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
        customer_id: selectedPatientCredit?.customer_id,
      });
      setValue('patient_share', selectedPatientCredit?.patient_share || 0);
      setValue('maximum_payable', selectedPatientCredit?.maximum_payable || 0);
      setValue('expiry_date', selectedPatientCredit?.expiry_limit);
    }
  }, [selectedPatientCredit]);

  const handleOpenCredit = () => {
    if (creditorCompanies?.length === 0) {
      dispatch(GetPatientCreditors(logedInBUObj?.id));
    }
  };

  const handleCreditCompany = (newValue) => {
    const isPrev = selectedPatientCredit?.credit_history?.find(
      (i) => i?.credit_company_information?.id === newValue?.id
    );
    if (isPrev) {
      setValue('patient_share', isPrev?.patient_share || 0);
      setValue('maximum_payable', isPrev?.maximum_payable || 0);
      setValue('expiry_date', isPrev?.expiry_date || null);
    } else {
      setValue('patient_share', 0);
      setValue('maximum_payable', 0);
      setValue('expiry_date', null);
    }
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
        customer_id: watch('selectedCredit')?.customer_id,
        patient_share: watch('patient_share') || 0,
        maximum_payable: watch('maximum_payable') || '',
        expiry_date: moment(watch('expiry_date')).format('DD-MM-YYYY') || null,
      },
    };
    if (!watch('expiry_date')) toast.warn('Expiry date required.');
    else {
      dispatch(
        handlePatientInsuranceObj({
          check: 'add',
          body,
        })
      );
      close();
    }
  };

  return (
    <MuiDialog open={open} close={close} title={t(type)} size="md" height="20rem">
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleSave(data))}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="selectedCredit"
            label={t('Credit Company')}
            isRequired={true}
            list={creditorCompanies}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleCreditCompany(newValue)}
            onOpen={() => handleOpenCredit()}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="patient_share"
            label={t('Patient Share(%)')}
            isRequired={true}
            type="number"
            changehandler={(newValue) => handlePatientShare(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          >
            <ShowInfoIcon title="Maximum patient share" type="hover" />
          </MuiTextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="maximum_payable"
            label={t('Max Payable')}
            isRequired={true}
            type="number"
            control={control}
            rules={{
              required: true,
            }}
          >
            <ShowInfoIcon title="Maximum Creditor Payable" type="hover" />
          </MuiTextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <CustomDatePicker
            label={t('Expiry Date')}
            ispast={true}
            selected={watch('expiry_date')}
            onChange={(date) => setValue('expiry_date', date)}
          />
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn variant="contained" text="Save" />
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>History</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <StyledTimeLine>
                {selectedPatientCredit?.credit_history?.map((item) => {
                  var compName = `${item?.credit_company_information?.name}: `;
                  var pShare = `Patient Share: ${item?.patient_share || 0}(%), `;
                  var maxPayable = `Max. Payable: ${item?.maximum_payable || 0}(Amt.), `;
                  var expDate = `Expiry Date: ${item?.expiry_date ? getDateFormate(new Date(item?.expiry_date)) : ''}. `;
                  var logString = `${compName} ${pShare} ${maxPayable} ${expDate}`;

                  return (
                    <>
                      <TimelineItem key={item?.id}>
                        <TimelineSeparator>
                          <TimelineDot variant="outlined" color="primary" />
                          <TimelineConnector />
                        </TimelineSeparator>

                        <TimelineContent>{logString}</TimelineContent>
                      </TimelineItem>
                    </>
                  );
                })}
              </StyledTimeLine>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default PatientCreditModal;
