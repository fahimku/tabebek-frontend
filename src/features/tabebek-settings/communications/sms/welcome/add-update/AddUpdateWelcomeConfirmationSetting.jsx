import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { HeadTitle, TitleWrapper, backIconStyle, insuranceStyle } from 'src/services/shared/sharedStyle';
import {
  CreateApptConfirmationTemplate,
  UpdateApptConfirmationTemplate,
} from '../../config/CommunicationsSmsSettingApi';
import i18n from 'src/i18n/i18n';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { handleWelcomeFormEdit, handleApptFormType } from '../../config/CommunicationsSmsSettingSlice';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';

const AddUpdateWelcomeConfirmationSetting = ({ fetchList }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { control, watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      temp_name: '',
      appointment_type: 'User',
      reminder_time: '',
      skip_weekends: false,
      apt_subject: '',
      patient_subject: '',
      practitioner_subject: '',
      business_subject: '',
      apt_reminder: 'Appointment Reminder',
      apt_content: '',
      patient_content: '',
      practitioner_content: '',
      business_content: '',
      patient_form: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleWelcomeFormData } = useSelector((state) => state.CommunicationsSmsSettingSlice);

  const [branchList, setBranchList] = useState([]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [quillEmailSubject, setQuillEmailSubject] = useState('');
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [subjectString, setSubjectString] = useState('');
  const [contentString, setContentString] = useState('');

  useEffect(() => {
    if (singleWelcomeFormData?.id) {
      setValue('temp_name', singleWelcomeFormData?.name);
      setSelectedBranches([
        {
          id: singleWelcomeFormData?.business_unit_id,
          name: singleWelcomeFormData?.businessUnit,
          status: 0,
          color: '',
        },
      ]);
      setValue('appointment_type', singleWelcomeFormData?.status);
      setQuillEmailSubject(singleWelcomeFormData?.subject);
      setQuillEmailContent(singleWelcomeFormData?.message);
    }
  }, []);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    if (userData?.id) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setBranchList(data?.data);
            if (singleWelcomeFormData?.id) {
              let branchArr = [];
              if (singleWelcomeFormData.business_unit_id.includes(',')) {
                const ids = singleWelcomeFormData.business_unit_id.split(',');
                const names = singleWelcomeFormData.businessUnit.split(',');
                branchArr = names.map((name, i) => {
                  return {
                    id: Number(ids[i]),
                    name: name,
                    status: 0,
                    slot_info: {},
                    setting: {},
                    color: '',
                  };
                });
              } else {
                branchArr = [
                  {
                    id: Number(singleWelcomeFormData.business_unit_id),
                    name: singleWelcomeFormData.businessUnit,
                    status: 0,
                    slot_info: {},
                    setting: {},
                    color: '',
                  },
                ];
              }
              setSelectedBranches(branchArr);
            }
          }
        });
    }
  }, []);

  const handleContentChange = (newValue, type) => {
    setContentString(` <span>{{ $${newValue} }}</span> `);
  };

  const handleEmailSubject = (html) => {
    setQuillEmailSubject(html);
  };

  const handleEmailContent = (html) => {
    setQuillEmailContent(html);
  };

  const handleConfirmationTemplate = () => {
    var arr2 = [];
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      id: singleWelcomeFormData?.id,
      obj: {
        name: watch('temp_name'),
        status: watch('appointment_type'),
        subject: quillEmailSubject,
        message: quillEmailContent,
        type: 'SMS',
        template_type: 'Welcome',
        business_unit_id: arr2?.toString(),
      },
    };
    if (singleWelcomeFormData?.id) {
      dispatch(UpdateApptConfirmationTemplate(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList();
            handleReset();
          }
        });
    } else {
      dispatch(CreateApptConfirmationTemplate(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList();
            handleReset();
          }
        });
    }
  };

  const handleReset = () => {
    dispatch(handleApptFormType(''));
    setQuillEmailSubject('');
    setQuillEmailContent('');
    setSelectedBranches([]);
    setValue('appointment_type', '');
    dispatch(handleWelcomeFormEdit(null));
  };

  return (
    <>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} xl={8}>
          <Grid
            container
            spacing={2}
            component={'form'}
            noValidate
            onSubmit={handleSubmit((data) => handleConfirmationTemplate())}
          >
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>
                  <Typography component="span" sx={backIconStyle} onClick={() => handleReset()}>
                    {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                  </Typography>
                  {singleWelcomeFormData?.id ? 'Update Welcome Template' : 'New Welcome Template'}
                </HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12}>
              <MuiTextField
                name="temp_name"
                label={t('Template Name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Autocomplete
                multiple
                sx={insuranceStyle}
                limitTags={1}
                size="small"
                options={branchList}
                disableCloseOnSelect={true}
                value={selectedBranches}
                onChange={(_, newValue) => setSelectedBranches(newValue)}
                getOptionLabel={(option) => option?.name || branchList[0]?.name}
                renderTags={(tagValue, getTagProps) =>
                  tagValue
                    ?.slice(0, 2)
                    ?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name || ''} />)
                }
                renderOption={(props, option, { selected }) => (
                  <li {...props}>
                    <FormControlLabel label={option?.name || ''} control={<Checkbox size="sm" checked={selected} />} />
                  </li>
                )}
                renderInput={(params) => <TextField focused {...params} label={t('Branch')} placeholder="Choose.." />}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                name="appointment_type"
                label={t('type')}
                control={control}
                changeHandler={() => {
                  handleEmailContent('');
                }}
                rules={{
                  required: false,
                }}
              >
                {/* <MenuItem value="">All</MenuItem> */}
                {['User', 'Patient'].map((item) => (
                  <MenuItem value={item}>{item}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>

            <Grid item xs={12}>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  color: (t) => t.palette.primary.main,
                }}
              >
                Email Subject
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <TextSelectionQuillEditor
                value={quillEmailSubject}
                onChange={handleEmailSubject}
                customString={subjectString}
              />
            </Grid>

            <Grid item xs={12}>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  color: (t) => t.palette.primary.main,
                }}
              >
                Email Content
              </Typography>
            </Grid>
            {watch('appointment_type') === 'Patient' && (
              <Grid item xs={12} md={3}>
                <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Patient')}>
                  <MenuItem value="">Patient</MenuItem>
                  {patientContentList.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
            )}
            {watch('appointment_type') === 'User' && (
              <Grid item xs={12} md={3}>
                <MuiSelect
                  label=""
                  value=""
                  changeHandler={(newValue) => handleContentChange(newValue, 'Practitioner')}
                >
                  <MenuItem value="">User</MenuItem>
                  {userContentList.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
            )}

            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Business')}>
                <MenuItem value="">Business</MenuItem>
                {businessContentList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'PatientForm')}>
                <MenuItem value="">Patient Form</MenuItem>
                {/* {[1, 2, 3, 4, 5].map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))} */}
              </MuiSelect>
            </Grid>
            <Grid item xs={12}>
              <TextSelectionQuillEditor
                value={quillEmailContent}
                onChange={handleEmailContent}
                customString={contentString}
              />
            </Grid>

            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn variant="contained" text="Save" />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateWelcomeConfirmationSetting;
export const appointmentStatusList = [
  'Scheduled',
  'Confirmed',
  'Arrived',
  'Visited',
  'Cancelled',
  'No Show',
  'Walk In',
];

const patientContentList = ['First Name', 'Middle Name', 'Last Name', 'Email', 'Password'];

const userContentList = ['FullName Email', 'Password'];

const businessContentList = ['Name', 'Full Address'];
