import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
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
} from '../../config/CommunicationsEmailSettingApi';
import i18n from 'src/i18n/i18n';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import {
  CleanApptStatus,
  handleApptConfirmFormEdit,
  handleApptFormType,
} from '../../config/CommunicationsEmailSettingSlice';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import { GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { toast } from 'react-toastify';
import PreviewCommunicationsDetails from '../../../components/PreviewCommunicationsDetails';
import AddUpdateHeaderTitle from '../../../components/AddUpdateHeaderTitle';

const AddUpdateEmailConfirmationSetting = ({ fetchList }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const [showPreview, setShowPreview] = useState(false);
  const toggleShowPreviewHandler = () => {
    setShowPreview(!showPreview);
  };
  const { control, watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      temp_name: '',
      appointment_status: '',
      reminder_time: '',
      skip_weekends: false,
      apt_subject: '',
      subject: '',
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
  const { singleFormData, isClone } = useSelector((state) => state.CommunicationsEmailSettingSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  console.log(singleFormData);

  const [branchList, setBranchList] = useState([]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [quillEmailSubject, setQuillEmailSubject] = useState('');
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [subjectString, setSubjectString] = useState('');
  const [contentString, setContentString] = useState('');
  const subject = watch('subject');
  useEffect(() => {
    dispatch(GetApptStatus('Appointment Listing in Patient'));
    if (singleFormData?.id || isClone?.id) {
      setValue('temp_name', singleFormData?.name || isClone?.name);
      setValue('section', singleFormData?.user_type || isClone?.user_type);
      setValue('appointment_status', singleFormData?.status || isClone?.status);
      setValue('subject', singleFormData?.subject || isClone?.subject);
      setQuillEmailContent(singleFormData?.message || isClone?.message);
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

            if (singleFormData?.id || isClone?.id) {
              let branchArr = [];
              if (singleFormData?.business_unit_id.includes(',') || isClone?.business_unit_id.includes(',')) {
                const ids = singleFormData?.business_unit_id.split(',') || isClone?.business_unit_id.split(',');
                branchArr = ids.map((id, i) => {
                  return data?.data?.find((value) => {
                    return Number(id) === Number(value?.id);
                  });
                });
              } else {
                branchArr = [
                  data?.data?.find((value) => {
                    return Number(singleFormData?.business_unit_id || isClone?.business_unit_id) === Number(value?.id);
                  }),
                ];
              }
              setSelectedBranches(branchArr);
            }
          }
        });
    }
  }, []);

  const handleSubChange = (newValue, type) => {
    setSubjectString(` <span>{{ $${newValue} }}</span> `);
  };

  const handleContentChange = (newValue, type) => {
    setContentString(` <span>{{ $${newValue} }}</span> `);
  };

  // const handleEmailSubject = (html) => {
  //   setQuillEmailSubject(html);
  // };

  const handleEmailContent = (html) => {
    setQuillEmailContent(html);
  };

  const handleConfirmationTemplate = () => {
    if (!selectedBranches || selectedBranches.length === 0) {
      return toast.warn('Please select branch');
    }
    if (!subject.trim()) {
      return toast.warn('Please fill email subject');
    }
    if (!quillEmailContent.replace(/<[^>]*>/g, '').trim()) {
      return toast.warn('Please fill email content');
    }
    var arr2 = [];
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      id: singleFormData?.id,
      obj: {
        name: watch('temp_name'),
        status: watch('appointment_status'),
        subject,
        message: quillEmailContent,
        type: 'Email',
        template_type: 'Appointment',
        business_unit_id: arr2?.toString(),
        user_type: 'Patient',
      },
    };
    if (singleFormData?.id) {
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
    setValue('subject', '');
    setQuillEmailContent('');
    setSelectedBranches([]);
    setValue('appointment_status', '');
    dispatch(handleApptConfirmFormEdit(null));
    dispatch(CleanApptStatus());
  };

  return (
    <>
      <Grid container spacing={2} marginTop={0} columnSpacing={{ xl: 3, lg: 2, md: 1, xs: 0 }}>
        <Grid item xs={12} xl={8}>
          <Grid
            container
            spacing={2}
            component={'form'}
            noValidate
            onSubmit={handleSubmit((data) => handleConfirmationTemplate())}
          >
            <AddUpdateHeaderTitle
              title="Appointment"
              handleReset={handleReset}
              singleWelcomeFormData={singleFormData}
              toggleShowPreviewHandler={toggleShowPreviewHandler}
            />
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
                renderInput={(params) => <TextField  required  focused {...params} label={t('Branch')} placeholder="Choose.." />}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                name="appointment_status"
                label={t('Appointment Status')}
                control={control}
                rules={{
                  required: false,
                }}
              >
                <MenuItem value="">All</MenuItem>
                {apptStatusList.map((item) => (
                  <MenuItem value={item?.id}>{item?.name}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>

            {/* <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleSubChange(newValue, 'Appointment')}>
                <MenuItem value="">Appointment</MenuItem>
                {apptSbjList?.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid> */}
            {/* <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleSubChange(newValue, 'Patient')}>
                <MenuItem value="">Patient</MenuItem>
                {patientSbjList?.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleSubChange(newValue, 'Practitioner')}>
                <MenuItem value="">Practitioner</MenuItem>
                {practitionerSbjList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleSubChange(newValue, 'Business')}>
                <MenuItem value="">Business</MenuItem>
                {businessSbjList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid> */}

            {/* <Grid item xs={12}>
              <TextSelectionQuillEditor
                value={quillEmailSubject}
                onChange={handleEmailSubject}
                customString={subjectString}
              /> */}
            <Grid item xs={12}>
              <MuiTextField
                label="Email Subject"
                type="text"
                name="subject"
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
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
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Appointment')}>
                <MenuItem value="">Appointment</MenuItem>
                {apptContentList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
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
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Practitioner')}>
                <MenuItem value="">Practitioner</MenuItem>
                {practitionerContentList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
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
            {/* <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'PatientForm')}>
                <MenuItem value="">Patient Form</MenuItem>
                {[1, 2, 3, 4, 5].map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid> */}
            <Grid item xs={12} aria-multiline>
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
        <PreviewCommunicationsDetails
          isEmail
          showPreview={showPreview}
          setShowPreview={setShowPreview}
          quillEmailSubject={subject}
          quillEmailContent={quillEmailContent}
        />
      </Grid>
    </>
  );
};

export default AddUpdateEmailConfirmationSetting;
export const appointmentStatusList = [
  'Scheduled',
  'Confirmed',
  'Arrived',
  'Visited',
  'Cancelled',
  'No Show',
  'Walk In',
];

const reminderPeriodList = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show', 'Walk In'];
const apptSbjList = [
  'Date',
  'StartTime',
  'StartTime24h',
  'EndTime',
  'EndTime24h',
  'Type',
  // 'DateShort',
  // 'StartTimeWithZone',
  // 'StartTime24hWithZone',
  // 'EndTimeWithZone',
  // 'EndTime24hWithZone',
];
const patientSbjList = [
  'FullName',
  'Title',
  'FirstName',
  'MiddleName',
  'FamilyName',
  'DateOfBirth',

  // 'PreferredFullName',
  // 'PreferredFirstName',
  // 'LastName',
  // 'Pronoun',
  // 'they',
  // 'them',
  // 'their',
  // 'theirs',
  // 'themselves',
  // 'Occupation',
];
const practitionerSbjList = ['FullName', 'Title', 'FirstName', 'LastName', 'Designation'];
// const practitionerSbjList = ['FullName', 'FullNameWithTitle', 'Title', 'FirstName', 'LastName', 'Designation'];
const businessSbjList = ['Name', 'Address1', 'Address2', 'City', 'State', 'PostCode', 'Country'];
// const businessSbjList = ['Name', 'Address1', 'Address2', 'City', 'State', 'PostCode', 'Country'];
const apptContentList = [
  'Date',
  'StartTime',
  'StartTime24h',
  'EndTime',
  'EndTime24h',
  // 'Type',
  // 'CancellationLink',
  // 'TelehealthLink',
];
// const apptContentList = [
//   'Date',
//   'DateShort',
//   'StartTime',
//   'StartTimeWithZone',
//   'StartTime24h',
//   'StartTime24hWithZone',
//   'EndTime',
//   'EndTimeWithZone',
//   'EndTime24h',
//   'EndTime24hWithZone',
//   'Type',
//   'CancellationLink',
//   'TelehealthLink',
// ];
const patientContentList = [
  'FullName',
  'Title',
  'FirstName',
  'MiddleName',
  'FamilyName',
  // 'MobileNumber',
  // 'Email',
  // 'Address',
  // 'Country',
  // 'DateOfBirth',
  // 'CurrentAge',
  // 'Sex',
  // 'EmergencyContact',
  // 'ReferredBy',
  // 'FirstAppointmentDate',
  // 'FirstAppointmentTime',
  // 'FirstAppointmentTime24h',
  // 'MostRecentAppointmentDate',
  // 'MostRecentAppointmentTime',
  // 'MostRecentAppointmentTime24h',
  // 'NextAppointmentDate',
  // 'NextAppointmentTime',
  // 'NextAppointmentTime24h',
];
// const patientContentList = [
//   'FullName',
//   'PreferredFullName',
//   'Title',
//   'FirstName',
//   'PreferredFirstName',
//   'LastName',
//   'MobileNumber',
//   'FaxNumber',
//   'OtherNumber',
//   'Email',
//   'Address1',
//   'Address2',
//   'Address3',
//   'City',
//   'PostCode',
//   'State',
//   'Country',
//   'DateOfBirth',
//   'CurrentAge',
//   'Sex',
//   'GenderIdentity',
//   'Pronoun',
//   'they',
//   'them',
//   'their',
//   'theirs',
//   'themselves',
//   'Occupation',
//   'EmergencyContact',
//   'ReferralType',
//   'ReferredBy',
//   'ReferralExtraInfo',
//   'Notes',
//   'FirstAppointmentDate',
//   'FirstAppointmentTime',
//   'FirstAppointmentTimeWithZone',
//   'FirstAppointmentTime24h',
//   'FirstAppointmentTime24hWithZone',
//   'MostRecentAppointmentDate',
//   'MostRecentAppointmentTime',
//   'MostRecentAppointmentTimeWithZone',
//   'MostRecentAppointmentTime24h',
//   'MostRecentAppointmentTime24hWithZone',
//   'NextAppointmentDate',
//   'NextAppointmentTime',
//   'NextAppointmentTimeWithZone',
//   'NextAppointmentTime24h',
//   'NextAppointmentTime24hWithZone',
// ];

const practitionerContentList = [
  'FullName',
  'Designation',
  // 'Title'
  // , 'FirstName', 'LastName',
  // , 'Email', 'MobileNumber'
];

// const practitionerContentList = [
//   'FullName',
//   'FullNameWithTitle',
//   'Title',
//   'FirstName',
//   'LastName',
//   'Designation',
//   'Description',
//   'Email',
//   'MobileNumber',
//   'HomeNumber',
//   'WorkNumber',
//   'FaxNumber',
//   'OtherNumber',
// ];
const businessContentList = [
  'Name',
  'FullAddress',
  // 'Address1',
  // 'Address2',
  // 'City',
  // 'State',
  // 'PostCode',
  // 'Country',
  // 'RegistrationName',
  // 'RegistrationValue',
  // 'WebsiteAddress',
  // 'ContactInformation',
  // 'AdditionalInformation',
];

// const businessContentList = [
//   'Name',
//   'FullAddress',
//   'Address1',
//   'Address2',
//   'City',
//   'State',
//   'PostCode',
//   'Country',
//   'RegistrationName',
//   'RegistrationValue',
//   'WebsiteAddress',
//   'ContactInformation',
//   'AdditionalInformation',
// ];

{
  /* <Typography
            variant="h6"
            component="div"
            sx={{
              color: (t) => t.palette.primary.main,
            }}
          >
            Send reminder 1 day(s) before appointment
          </Typography> */
}
// const listStyle = {
//   '.MuiAutocomplete-endAdornment': {
//     display: 'none',
//   },

//   '& .MuiAutocomplete-tag': {
//     height: '100%',
//     fontSize: '12px !important',
//     '& .MuiChip-deleteIcon': {
//       fontSize: '15px !important',
//     },
//     '.MuiChip-deleteIcon': {
//       display: 'none',
//     },
//     '.MuiAutocomplete-noOptions': {
//       display: 'none',
//     },
//   },
// };
