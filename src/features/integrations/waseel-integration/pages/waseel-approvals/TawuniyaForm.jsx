import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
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

const Attachments = <GeneralDocuments />;

const TawuniyaForm = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      approval_type: 'inpatient',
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
      physician_id: '',
      physician_name: '',
      physician_category: '',
      duration: '',
      illness_type: 'Days',
      temperature: '',
      bp: '',
      pluse: '',
      resp_rate: '',
      weight: '',
      height: '',
      diagonsis_code: '',
      chronic: false,
      congenital: false,
      rta: false,
      work_related: false,
      vaccination: false,
      check_up: false,
      psychiatric: false,
      infertility: false,
      pregnancy_indicate: false,
      emergency_resuscitation: false,
      emergency: false,
      urgent: false,
      less_urgent: false,
      not_urgent: false,
      cheif_complaint_and_symptoms: '',
      significant_signs: '',
      possible_line_treatment: '',
      other_conditions: '',
      provider_comments_treatment: '',
      provider_comments_estimated_cost: '',
      provider_comment_len_stay: '',
      select_type: null,
      estimated_cost: '',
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

  useEffect(() => {
    if (watch('identity_type') === 2) {
      setIsMemberIdReq(true);
    }
  }, []);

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
        // onSubmit={handleSubmit(handleProfileSave)}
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
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('case description')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiTextField
            name="duration"
            label={t('duration')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={8} md={4} xl={2}>
          <MuiSelect
            name="illness_type"
            label={t('illness type')}
            control={control}
            rules={{
              required: false,
            }}
          >
            {illnessTypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={4} md={3}>
          <MuiTextField
            name="temperature"
            label={t('temperature')}
            control={control}
            rules={{
              required: false,
            }}
          >
            <span
              style={{
                position: 'absolute',
                fontSize: '6px',
                top: '0',
                right: '1.3rem',
              }}
            >
              o
            </span>
            C
          </MuiTextField>
        </Grid>
        <Grid item xs={4} md={3}>
          <MuiTextField
            name="bp"
            label={t('BP')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={3}>
          <MuiTextField
            name="pluse"
            label={t('pluse')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={3}>
          <MuiTextField
            name="resp_rate"
            label={t('resp. rate')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={3}>
          <MuiTextField
            name="weight"
            label={t('weight')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            kg
          </MuiTextField>
        </Grid>
        <Grid item xs={4} md={3}>
          <MuiTextField
            name="height"
            label={t('height')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            cm
          </MuiTextField>
        </Grid>
        <Grid item xs={12}>
          <Typography sx={subText}>{t('Diagnosis')}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="diagonsis_code"
            placeholder="search..."
            label={t('diagonsis code & desc.')}
            list={[]}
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
          <Typography sx={subText}>{t('Illness Type')}</Typography>
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="chronic"
            label="Chronic"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="congenital"
            label="congenital"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="rta"
            label="rta"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="work_related"
            label="work related"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="vaccination"
            label="vaccination"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="check_up"
            label="check-up"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="psychiatric"
            label="psychiatric"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="infertility"
            label="infertility"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="emergency_resuscitation"
            label="emergency resuscitation"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="emergency"
            label="emergency"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="urgent"
            label="urgent"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="less_urgent"
            label="less urgent"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={4} md={2} xl={1}>
          <MuiCheckBox
            name="not_urgent"
            label="not urgent"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={4}>
          <MuiCheckBox
            name="pregnancy_indicate"
            label="pregnancy-indicate LMP Date"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="cheif_complaint_and_symptoms"
            label={t('cheif complaint and main symptoms')}
            rows={3}
            multiline={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="significant_signs"
            label={t('significant signs')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="possible_line_treatment"
            label={t('possible line of treatment')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_conditions"
            label={t('other conditions')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="provider_comments_treatment"
            label={t('provider comments on treatment')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="provider_comments_estimated_cost"
            label={t('provider comments on estimated cost')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="select_type"
            label={t('select type')}
            list={selectTypeList}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="estimated_cost"
            label={t('estimated cost(SAR)')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="admission_type"
            label={t('admission type')}
            list={selectTypeList}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="room_number"
            label={t('room number')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiDatePicker
            name="admission_date"
            label={t('admission date &')}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="admission_time"
            label={t('time')}
            type="time"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="estimated_len_of_stay"
            label={t('estimated length of stay')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            days
          </MuiTextField>
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="provider_comment_len_stay"
            label={t('provider comment on length of stays')}
            rows={3}
            multiline={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <Typography>{`Total Requested Cost (All Services) (SAR): `} 157.7</Typography>
        </Grid>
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

export default TawuniyaForm;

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

const subText = {
  fontWeight: 'bold',
};
