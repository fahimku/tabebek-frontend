import { Autocomplete, Chip, FormControlLabel, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useRef } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import { QuillEditor } from 'src/components/form/editor';
import { doctorList } from 'src/features/schedules/styles';

const Tags = (tagValue, getTagProps) =>
  tagValue?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={option} />
        {/* {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null} */}
      </>
    );
  });

const InputField = (params) => <TextField focused {...params} label="" placeholder="" />;

const AddUpdateEmailSettings = () => {
  const qRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      temp_name: '',
      reminder_period: '',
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

  const [list, setList] = useState(['Appointment Reminder']);
  const [quillText, setQuillText] = useState('');

  const handleSubChange = (newValue, type) => {
    setList([...list, `${type}.${newValue}`]);
  };

  const handleContentChange = (newValue, type) => {
    const emailMsgFormateId = document.getElementById('email-msg-area').children[0].children[0].children[0];
    emailMsgFormateId.innerHTML += `<span
     style="
         color: #006b8a;
         display: inline-block;
         line-height: 1.375rem;
         text-decoration: inherit;
         position: relative;
         padding: 0 0.25rem;
          "
     class="node-variable" contenteditable="false">${type}.${newValue}</span> `;
    console.log(emailMsgFormateId);

    setQuillText(emailMsgFormateId);
  };

  const handleReminderList = (e, newValue) => {
    setList(newValue);
  };

  const handleQuillChange = (html) => {
    setQuillText(html);
  };

  return (
    <>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} xl={8}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <MuiTextField
                name="temp_name"
                label={t('Template Name')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                name="reminder_period"
                label="Reminder Period"
                control={control}
                rules={{
                  required: false,
                }}
              >
                {reminderPeriodList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="reminder_time"
                label={t('Reminder Time')}
                type="time"
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiCheckBox
                name="skip_weekends"
                label="Reminders due to be sent on the weekend will be sent Friday instead"
                control={control}
                rules={{
                  required: false,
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
                Email Subject
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleSubChange(newValue, 'Appointment')}>
                <MenuItem value="">Appointment</MenuItem>
                {apptSbjList?.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={3}>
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
            </Grid>

            <Grid item xs={12}>
              <Autocomplete
                multiple
                sx={listStyle}
                size="small"
                options={[]}
                open={false}
                disablePortal={true}
                value={list}
                onChange={(e, newValue) => handleReminderList(e, newValue)}
                renderTags={Tags}
                getOptionLabel={(option) => option || ''}
                renderInput={InputField}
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
              {/* <LabelStyle>Arabic Content</LabelStyle> */}
              <QuillEditor
                id="email-msg-formate"
                quillId="email-msg-area"
                reactQuillRef={qRef}
                //   dirClass=""
                value={quillText}
                onChange={(html) => handleQuillChange(html)}
                // error={error}
              />
            </Grid>
            {/* <Grid item xs={12}>
              <MuiTextField
                name="apt_reminder"
                label={t('Appointment Reminder')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateEmailSettings;

const reminderPeriodList = [1, 2, 3, 4, 5];
const apptSbjList = [
  'Date',
  'DateShort',
  'StartTime',
  'StartTimeWithZone',
  'StartTime24h',
  'StartTime24hWithZone',
  'EndTime',
  'EndTimeWithZone',
  'EndTime24h',
  'EndTime24hWithZone',
  'Type',
];
const patientSbjList = [
  'FullName',
  'PreferredFullName',
  'Title',
  'FirstName',
  'PreferredFirstName',
  'LastName',
  'DateOfBirth',
  'Pronoun',
  'they',
  'them',
  'their',
  'theirs',
  'themselves',
  'Occupation',
];
const practitionerSbjList = ['FullName', 'FullNameWithTitle', 'Title', 'FirstName', 'LastName', 'Designation'];
const businessSbjList = ['Name', 'Address1', 'Address2', 'City', 'State', 'PostCode', 'Country'];
const apptContentList = [
  'Date',
  'DateShort',
  'StartTime',
  'StartTimeWithZone',
  'StartTime24h',
  'StartTime24hWithZone',
  'EndTime',
  'EndTimeWithZone',
  'EndTime24h',
  'EndTime24hWithZone',
  'Type',
  'CancellationLink',
  'TelehealthLink',
];
const patientContentList = [
  'FullName',
  'PreferredFullName',
  'Title',
  'FirstName',
  'PreferredFirstName',
  'LastName',
  'MobileNumber',
  'FaxNumber',
  'OtherNumber',
  'Email',
  'Address1',
  'Address2',
  'Address3',
  'City',
  'PostCode',
  'State',
  'Country',
  'DateOfBirth',
  'CurrentAge',
  'Sex',
  'GenderIdentity',
  'Pronoun',
  'they',
  'them',
  'their',
  'theirs',
  'themselves',
  'Occupation',
  'EmergencyContact',
  'ReferralType',
  'ReferredBy',
  'ReferralExtraInfo',
  'Notes',
  'FirstAppointmentDate',
  'FirstAppointmentTime',
  'FirstAppointmentTimeWithZone',
  'FirstAppointmentTime24h',
  'FirstAppointmentTime24hWithZone',
  'MostRecentAppointmentDate',
  'MostRecentAppointmentTime',
  'MostRecentAppointmentTimeWithZone',
  'MostRecentAppointmentTime24h',
  'MostRecentAppointmentTime24hWithZone',
  'NextAppointmentDate',
  'NextAppointmentTime',
  'NextAppointmentTimeWithZone',
  'NextAppointmentTime24h',
  'NextAppointmentTime24hWithZone',
];
const practitionerContentList = [
  'FullName',
  'FullNameWithTitle',
  'Title',
  'FirstName',
  'LastName',
  'Designation',
  'Description',
  'Email',
  'MobileNumber',
  'HomeNumber',
  'WorkNumber',
  'FaxNumber',
  'OtherNumber',
];
const businessContentList = [
  'Name',
  'FullAddress',
  'Address1',
  'Address2',
  'City',
  'State',
  'PostCode',
  'Country',
  'RegistrationName',
  'RegistrationValue',
  'WebsiteAddress',
  'ContactInformation',
  'AdditionalInformation',
];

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
const listStyle = {
  '.MuiAutocomplete-endAdornment': {
    display: 'none',
  },

  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '12px !important',
    // maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
    '.MuiChip-deleteIcon': {
      display: 'none',
    },
    '.MuiAutocomplete-noOptions': {
      display: 'none',
    },
  },
};
