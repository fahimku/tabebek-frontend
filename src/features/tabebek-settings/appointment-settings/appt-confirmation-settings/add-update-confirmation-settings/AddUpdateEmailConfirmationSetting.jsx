import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { QuillEditor } from 'src/components/form/editor';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { HeadTitle, TitleWrapper, backIconStyle, insuranceStyle } from 'src/services/shared/sharedStyle';
import { CreateApptConfirmationTemplate } from '../../config/ApptSettingApi';
import i18n from 'src/i18n/i18n';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { handleApptFormType } from '../../config/ApptSettingSlice';
import CustomQuillEditor from './CustomQuill';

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

const AddUpdateEmailConfirmationSetting = () => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const reactQuillRef = useRef();
  const quillRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      temp_name: '',
      appointment_status: '',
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

  const [branchList, setBranchList] = useState([]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [list, setList] = useState(['Appointment Reminder']);
  const [quillText, setQuillText] = useState('');
  const [isProgrammaticInsert, setProgrammaticInsert] = useState(false);
  //   console.log(list);

  useEffect(() => {
    // console.log(typeof reactQuillRef.current.getEditor);
    if (typeof reactQuillRef?.current?.getEditor !== 'function') return;
    quillRef.current = reactQuillRef.current.getEditor();
    // console.log({
    //   quillRef,
    //   reactQuillRef,
    // });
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
          }
        });
    }
  }, []);

  const handleSubChange = (newValue, type) => {
    setList([...list, `${type}.${newValue}`]);
  };

  // const handleContentChange = (newValue, type) => {
  //   const emailMsgFormateId = document.getElementById('email-msg-area').children[0].children[0].children[0];
  //   // emailMsgFormateId.innerHTML += `<span
  //   //  style="
  //   //      color: #006b8a;
  //   //      display: inline-block;
  //   //      line-height: 1.375rem;
  //   //      text-decoration: inherit;
  //   //      position: relative;
  //   //      padding: 0 0.25rem;
  //   //       "
  //   //  class="node-variable" contenteditable="false">${type}.${newValue}</span> `;
  //   // console.log(emailMsgFormateId, document.getElementById('email-msg-area').children);

  //   // var newTag = document.createElement('span');
  //   // var text = document.createTextNode(`${type}.${newValue}`);
  //   // newTag.className = 'node-variable';
  //   // newTag.appendChild(text);

  //   var newText = `<span class='node-variable' style="color: #006b8a; background-color: #deeef3; padding-left: 1rem;"  contenteditable='false'>${type}.${newValue}</span>  `;

  //   var newone = (
  //     <span
  //       className="node-variable"
  //       style={{
  //         color: '#006b8a',
  //         display: 'inline-block',
  //         lineHeight: '1.375rem',
  //         textDecoration: 'inherit',
  //         position: 'relative',
  //         padding: '0 0.25rem',
  //       }}
  //     >{`${type}.${newValue}`}</span>
  //   );

  //   var range = quillRef?.current?.getSelection();
  //   let position = range ? range.index : 0;
  //   quillRef?.current.clipboard.dangerouslyPasteHTML(
  //     position,
  //     `<span class='node-variable' style="color: #006b8a; background-color: #deeef3; padding-left: 1rem;"  contenteditable='false'>${type}.${newValue} </span>`,
  //     'user'
  //   );
  //   quillRef?.current.focus();

  // };

  const handleContentChange = (newValue, type) => {
    // Save the current selection
    const range = quillRef?.current?.getSelection();
    let position = range ? range?.index : 0;

    // Get the current contents
    const currentContents = quillRef?.current?.getContents();

    // Create your custom HTML content (e.g., a span with custom styles)
    const customHtml = `<span class='node-variable' style="color: #006b8a; background-color: #deeef3;">${type}.${newValue}</span> `;

    // Insert the HTML content at the current cursor position
    quillRef?.current.clipboard.dangerouslyPasteHTML(position, customHtml, 'user');

    // Set a flag to indicate that this content is programmatically inserted
    setProgrammaticInsert(true);

    // If there was a range, reset it
    if (range) {
      quillRef?.current.setSelection(range);
    }

    // Focus the editor
    quillRef?.current.focus();
  };

  const handleQuillChange = (html, delta, source) => {
    if (source === 'user' && !isProgrammaticInsert) {
      const range = quillRef?.current.getSelection();
      let position = range ? range.index : 0;
      const length = delta.ops.reduce((len, op) => len + (op.insert ? op.insert.length || 1 : 0), 0);

      // Remove styles at the current cursor position
      quillRef.current.removeFormat(position, length);

      // Reset the flag
      setProgrammaticInsert(false);
      setQuillText(html);
    }
  };

  const handleReminderList = (e, newValue) => {
    setList(newValue);
  };

  const handleConfirmationTemplate = () => {
    var arr2 = [];
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      name: watch('temp_name'),
      status: watch('appointment_status'),
      subject: list?.toString(),
      message: quillText,
      type: 'Email',
      template_type: 'Appointment',
      business_unit_id: arr2?.toString(),
    };
    dispatch(CreateApptConfirmationTemplate(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleApptFormType(''));
          setList([]);
          setQuillText('');
        }
      });
  };

  return (
    <>
      <CustomQuillEditor />
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} xl={8}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>
                  <Typography
                    component="span"
                    sx={backIconStyle}
                    onClick={() => {
                      dispatch(handleApptFormType(''));
                    }}
                  >
                    {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                  </Typography>
                  New Email Template
                </HeadTitle>
              </TitleWrapper>
            </Grid>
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
                    ?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
                }
                renderOption={(props, option, { selected }) => (
                  <li {...props}>
                    <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                  </li>
                )}
                renderInput={(params) => <TextField focused {...params} label={t('Branch')} placeholder="Choose.." />}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                name="appointment_status"
                label="Appointment Status"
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
            {/* <Grid item xs={12}>
              <MuiCheckBox
                name="skip_weekends"
                label="Reminders due to be sent on the weekend will be sent Friday instead"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}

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
                reactQuillRef={reactQuillRef}
                //   dirClass=""
                value={quillText}
                onChange={handleQuillChange}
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
            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn variant="contained" text="Create" onClick={() => handleConfirmationTemplate()} />
            </Grid>
          </Grid>
        </Grid>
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

// const handleContentChange = (newValue, type) => {
//   const emailMsgFormateId = document.getElementById('email-msg-area').children[0].children[0].children[0];
//   emailMsgFormateId.innerHTML += `<span
//    style="
//        color: #006b8a;
//        display: inline-block;
//        line-height: 1.375rem;
//        text-decoration: inherit;
//        position: relative;
//        padding: 0 0.25rem;
//         "
//    class="node-variable" contenteditable="false">${type}.${newValue}</span> `;
//   console.log(emailMsgFormateId);

//   setQuillText(emailMsgFormateId);
// };
