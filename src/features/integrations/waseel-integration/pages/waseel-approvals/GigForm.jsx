import { Box, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import GeneralDocuments from 'src/components/ui/GeneralDocuments';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getToday } from 'src/constants/helper';
import { country_code_list } from 'src/services/shared/SharedObjects';
import { toast } from 'react-toastify';
import InpatientCaseDesc from './utils/gig-utils/InpatientCaseDesc';
import OutpatientCaseDesc from './utils/gig-utils/OutpatientCaseDesc';
import DeliveryCaseDesc from './utils/gig-utils/DeliveryCaseDesc';
import DentalCaseDesc from './utils/gig-utils/DentalCaseDesc';

const Attachments = <GeneralDocuments />;

const GigForm = ({ approvalType }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      approval_type: '',
      transaction_type: 'New',
      patient_file_number: '',
      department_id: '',
      visit_type: '',
      identity_type: 2,
      iqma_id: '',
      member_id: '',
      policy_number: '',
      gender: '',
      age: '',
      nationality: '',
      phone_code: '',
      country_number: '',
      physician_id: '',
      physician_name: '',
      physician_category: '',
      delivery_type: '',
      lmp_date: '',
      duration: '',
      illness_type: 'Days',
      temperature: '',
      bp: '',
      pluse: '',
      resp_rate: '',
      weight: '',
      diagonsis_code: '',
      chronic: false,
      congenital: false,
      ambulance: false,
      dialysis: false,
      circumcision: false,
      maternity_complications: false,
      preexisting: false,
      psychiatry: false,
      pregnancy: false,
      cheif_complaint_and_symptoms: '',
      significant_signs: '',
      possible_line_treatment: '',
      admission_type: '',
      room_number: '',
      admission_date: getToday(),
      admission_time: '',
      estimated_len_of_stay: '',
      provider_additional_detail: '',
    },
  });
  const [isIqamaReq, setIsIqamaReq] = useState(true);
  const [isMemberIdReq, setIsMemberIdReq] = useState(false);

  const [isInPatient, setIsInPatient] = useState(false);
  const [isOutPatient, setIsOutPatient] = useState(false);
  const [isDelivery, setIsDelivery] = useState(false);
  const [isDental, setIsDental] = useState(false);
  const [isPharmacy, setIsPharmacy] = useState(false);

  useEffect(() => {
    if (watch('identity_type') === 2) {
      setIsMemberIdReq(true);
    }
  }, []);

  useEffect(() => {
    if (approvalType === 'Inpatient') {
      setIsInPatient(true);
      setIsOutPatient(false);
      setIsDelivery(false);
      setIsDental(false);
      setIsPharmacy(false);
    } else if (approvalType === 'Outpatient') {
      setIsInPatient(false);
      setIsOutPatient(true);
      setIsDelivery(false);
      setIsDental(false);
      setIsPharmacy(false);
    } else if (approvalType === 'Delivery') {
      setIsInPatient(false);
      setIsOutPatient(false);
      setIsDelivery(true);
      setIsDental(false);
      setIsPharmacy(false);
    } else if (approvalType === 'Dental') {
      setIsInPatient(false);
      setIsOutPatient(false);
      setIsDelivery(false);
      setIsDental(true);
      setIsPharmacy(false);
    } else if (approvalType === 'Pharmacy') {
      setIsInPatient(false);
      setIsOutPatient(false);
      setIsDelivery(false);
      setIsDental(false);
      setIsPharmacy(true);
    }
  }, [approvalType]);

  const handleIqama = (newValue) => {
    if (newValue?.length <= 10) {
      setValue('iqma_id', newValue);
    } else {
      toast.warn('please enter less than 10 digit.');
    }
  };

  const handleMemberID = (newValue) => {
    if (newValue?.length <= 15) {
      setValue('member_id', newValue);
    } else {
      toast.warn('please enter less than 15 digit.');
    }
  };

  const handlePolicyNumber = (newValue) => {
    if (newValue?.length <= 9) {
      setValue('policy_number', newValue);
    } else {
      toast.warn('please enter less than 9.');
    }
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        marginTop
        noValidate
        onSubmit={handleSubmit((data) => console.log(data))}
        // onReset={() => handleReset()}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('general information')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="approval_type"
            label={t('approval Type')}
            inputValue={approvalType}
            isRequired={true}
            disabled={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="transaction_type"
            label={t('transaction type')}
            isRequired={true}
            disabled={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="patient_file_number"
            label={t('patient file number')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="department_id"
            label={t('Department')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            {[1, 2]?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="visit_type"
            label={t('visit type')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          >
            {[1, 2]?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="identity_type"
            label={t('identity type')}
            list={identityTypeList}
            changeHandler={(newValue) => {
              if (newValue === 1) {
                setValue('member_id', '');
                setValue('policy_number', '');
                setIsIqamaReq(true);
                setIsMemberIdReq(false);
              } else {
                setValue('iqma_id', '');
                setIsIqamaReq(false);
                setIsMemberIdReq(true);
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {watch('identity_type') === 1 && (
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="iqma_id"
              type="number"
              isRequired={isIqamaReq}
              placeholder="1234567890"
              label={t('national id/iqama no.')}
              changehandler={(newValue) => handleIqama(newValue)}
              control={control}
              rules={{
                required: isIqamaReq,
                validate: (val) => {
                  if (watch('iqma_id')?.length < 10) {
                    return t('please enter 10 digit number');
                  }
                },
              }}
            />
          </Grid>
        )}
        {watch('identity_type') === 2 && (
          <>
            <Grid item xs={12} md={3}>
              <MuiTextField
                name="member_id"
                label={t('member id')}
                isRequired={isMemberIdReq}
                type="number"
                placeholder="123456789012345"
                changehandler={(newValue) => handleMemberID(newValue)}
                control={control}
                rules={{
                  required: isMemberIdReq,
                  validate: (val) => {
                    if (val?.length < 15) {
                      return t('please enter 15 digit number');
                    }
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiTextField
                name="policy_number"
                label={t('policy number')}
                isRequired={isMemberIdReq}
                type="number"
                placeholder="123456789"
                changehandler={(newValue) => handlePolicyNumber(newValue)}
                control={control}
                rules={{
                  required: isMemberIdReq,
                  validate: (val) => {
                    if (val?.length < 9) {
                      return t('please enter 9 digit number');
                    }
                  },
                }}
              />
            </Grid>
          </>
        )}
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="gender"
            label={t('gender')}
            disabled={isInPatient}
            isRequired={true}
            control={control}
            rules={{
              required: false,
            }}
          >
            {genderList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="age"
            label={t('age')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="nationality"
            label={t('nationality')}
            list={[]}
            getOptionLabel={(option) => option || ''}
            // inputValue={insuranceValue}
            // onInputChange={(newValue) => setInsuranceValue(newValue)}
            // changehandler={(newValue) => handleInsurance(newValue)}
            disabled={true}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          md={3}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              width: '40%',
              '& .MuiOutlinedInput-notchedOutline': {
                borderRightWidth: '0px !important',
                borderRadius: '5px 0 0 5px',
              },
            }}
          >
            <MuiAutoComplete
              name="phone_code"
              label={t('code')}
              list={country_code_list}
              getOptionLabel={(option) => option?.phonecode || ''}
              disableClearable={true}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Box>
          <Box
            sx={{
              width: '100%',
              '& .MuiOutlinedInput-notchedOutline': {
                borderLeftWidth: '0px !important',
                borderRadius: ' 0 5px 5px 0',
              },
            }}
          >
            <MuiTextField
              name="country_number"
              label={t('number')}
              type="number"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Box>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="physician_id"
            label={t('physician ID')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="physician_name"
            label={t('physician name')}
            getOptionLabel={(option) => option || ''}
            // inputValue={insuranceValue}
            // onInputChange={(newValue) => setInsuranceValue(newValue)}
            // changehandler={(newValue) => handleInsurance(newValue)}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="physician_category"
            label={t('physician category')}
            control={control}
            rules={{
              required: false,
            }}
          >
            {physicianCategoryList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        {isInPatient && <InpatientCaseDesc />}
        {isOutPatient && <OutpatientCaseDesc />}
        {isDelivery && <DeliveryCaseDesc />}
        {isDental && <DentalCaseDesc />}
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('services')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <MuiTable headlist={tableHead}>
            {[1, 2]?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item?.appointment_date}</TableCell>
                <TableCell align="center">
                  <IconButton>
                    <MoreVertIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </MuiTable>
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('comments')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="provider_additional_detail"
            label={t('Provider Additional Detailed Information')}
            rows={3}
            multiline={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          {Attachments}
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn variant="contained" width="10rem" height="3rem" text="Submit" />
        </Grid>
      </Grid>
    </>
  );
};

export default GigForm;

const tableHead = ['Diagonsis code', 'Diagonsis description', 'action'];

const identityTypeList = [
  {
    id: 1,
    title: 'National ID/Iqma No',
  },
  {
    id: 2,
    title: 'Member ID',
  },
];
const genderList = ['Male', 'Female'];
const physicianCategoryList = ['General Practice', 'Specialist', 'Consultant'];
const illnessTypeList = ['Days', 'Weeks', 'Months', 'Years'];
const selectTypeList = [
  {
    id: 1,
    title: 'Estimated cost (Medical admission)',
  },
  {
    id: 2,
    title: 'Service (Surgical admission)',
  },
];
const deliveryTypeList = ['Normal', 'Cesarean', 'Miscarriage or Legal-Abortion'];

const subText = {
  fontWeight: 'bold',
};
