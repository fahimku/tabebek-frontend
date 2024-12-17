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
import {
  CreateApptConfirmationTemplate,
  UpdateApptConfirmationTemplate,
} from '../../config/CommunicationsSmsSettingApi';
import i18n from 'src/i18n/i18n';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { handleWelcomeFormEdit, handleApptFormType, CleanSmsStatusClone } from '../../config/CommunicationsSmsSettingSlice';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import { GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { toast } from 'react-toastify';
import PreviewCommunicationsDetails from '../../../components/PreviewCommunicationsDetails';
import AddUpdateHeaderTitle from '../../../components/AddUpdateHeaderTitle';
import { CleanApptStatus } from '../../../emails/config/CommunicationsEmailSettingSlice';

const AddUpdateInvoiceConfirmationSetting = ({ fetchList }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { control, watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      temp_name: '',
      section: 'Customer',
      invoice_status: "Paid",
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
  const { singleWelcomeFormData, smsClone } = useSelector((state) => state.CommunicationsSmsSettingSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);

  const [branchList, setBranchList] = useState([]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');
  console.log(smsClone);

  const [showPreview, setShowPreview] = useState(false);

  const toggleShowPreviewHandler = () => {
    setShowPreview(!showPreview)
  }

  useEffect(() => {
    dispatch(GetApptStatus('Appointment Listing in Patient'));

    if (singleWelcomeFormData?.id || smsClone?.id) {
      setValue('temp_name', singleWelcomeFormData?.name || smsClone?.name);
      setValue("section", singleWelcomeFormData?.user_type || smsClone?.user_type)
      setValue('invoice_status', singleWelcomeFormData?.status || smsClone?.status);
      setQuillEmailContent(singleWelcomeFormData?.message || smsClone?.message);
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
            if (singleWelcomeFormData?.id || smsClone?.id) {
              let branchArr = [];
              if (singleWelcomeFormData?.business_unit_id.includes(',') || smsClone?.business_unit_id.includes(',')) {
                const ids = singleWelcomeFormData?.business_unit_id.split(',') || smsClone?.business_unit_id.split(',');
                branchArr = ids.map((id, i) => {
                  return data?.data?.find((value) => {
                    return Number(id) === Number(value?.id);
                  });
                });
              } else {
                branchArr = [
                  data?.data?.find((value) => {
                    return Number(singleWelcomeFormData?.business_unit_id || smsClone?.business_unit_id) === Number(value?.id);
                  }),
                ];
              }
              setSelectedBranches(branchArr);
            }
          }
        });
    }
  }, []);

  const handleContentChange = (newValue, type) => {
    if (type === 'Patient') {
      setContentString(` <span>{{ $Pa-${newValue} }}</span> `);
    } else if (type === 'Practitioner') {
      setContentString(` <span>{{ $Pr-${newValue} }}</span> `);
    } else {
      setContentString(` <span>{{ $${newValue} }}</span> `);
    }
  };

  const handleEmailContent = (html) => {
    setQuillEmailContent(html);
  };

  const handleConfirmationTemplate = (data) => {
    if (!watch('section')) {
      return toast.warn('status is required');
    }
    if (!selectedBranches || selectedBranches.length === 0) {
      return toast.warn('Please select branch');
    }
    if (!quillEmailContent.replace(/<[^>]*>/g, '').trim()) {
      return toast.warn('Please fill SMS Content');
    }

    var arr2 = [];
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      id: singleWelcomeFormData?.id,
      obj: {
        name: watch('temp_name'),
        user_type: watch("section"),
        status: watch('invoice_status'),
        subject: '',
        message: quillEmailContent,
        type: 'SMS',
        template_type: 'Invoice',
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
    setQuillEmailContent('');
    setSelectedBranches([]);
    setValue('section', '');
    dispatch(handleWelcomeFormEdit(null));
    dispatch(CleanSmsStatusClone())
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
            onSubmit={handleSubmit((data) => handleConfirmationTemplate(data))}
          >
            <AddUpdateHeaderTitle isSMS title="Invoice" handleReset={handleReset} toggleShowPreviewHandler={toggleShowPreviewHandler} singleWelcomeFormData={singleWelcomeFormData} />

            <Grid item xs={12}>
              <MuiTextField
                name="temp_name"
                label={t('template_name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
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
                renderInput={(params) => <TextField focused {...params} label={t('branch')} placeholder={t('choose')} />}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiSelect
                name="section"
                label={t('section')}
                control={control}
                rules={{
                  required: false,
                }}
              >
                {["Customer", "Patient"].map((item) => (
                  <MenuItem value={item}>{item}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiSelect
                name="invoice_status"
                label={t('status')}
                control={control}
                rules={{
                  required: false,
                }}
              >
                {invoiceStatus.map((item) => (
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
                {t('sms_content')}
              </Typography>
            </Grid>
            {watch("section") === "Customer" && (
              <Grid item xs={12} md={3}>
                <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Appointment')}>
                  <MenuItem value="">Customer</MenuItem>
                  {userContentList.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
            )}
            {watch("section") === "Patient" && (
              <Grid item xs={12} md={3}>
                <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Appointment')}>
                  <MenuItem value="">Patient</MenuItem>
                  {patientSbjList.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
            )}
            {/* <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Patient')}>
                <MenuItem value="">Patient</MenuItem>
                {patientContentList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid> */}
            {/* <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'Practitioner')}>
                <MenuItem value="">Practitioner</MenuItem>
                {practitionerContentList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid> */}
            <Grid item xs={12} md={3}>
              <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'PatientForm')}>
                <MenuItem value="">Invoice</MenuItem>
                {invoiceList.map((item) => (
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
            <Grid item xs={12}>
              <TextSelectionQuillEditor
                value={quillEmailContent}
                onChange={handleEmailContent}
                customString={contentString}
              />
            </Grid>

            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn variant="contained" text={t('save')} />
            </Grid>
          </Grid>
        </Grid >
        <PreviewCommunicationsDetails quillEmailContent={quillEmailContent} isEmail={false} setShowPreview={setShowPreview} showPreview={showPreview} />

      </Grid >
    </>
  );
};

export default AddUpdateInvoiceConfirmationSetting;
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

const invoiceStatus = [
  "Paid",
  "Unpaid",
  "Partially Paid",
  "Cancelled",
  "Approved",
  "Deleted"
]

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
  'Type',
  'CancellationLink',
  'TelehealthLink',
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
  'MobileNumber',
  'Email',
  'Address',
  'Country',
  'DateOfBirth',
  'CurrentAge',
  'Sex',
  'EmergencyContact',
  'ReferredBy',
  'FirstAppointmentDate',
  'FirstAppointmentTime',
  'FirstAppointmentTime24h',
  'MostRecentAppointmentDate',
  'MostRecentAppointmentTime',
  'MostRecentAppointmentTime24h',
  'NextAppointmentDate',
  'NextAppointmentTime',
  'NextAppointmentTime24h',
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

const practitionerContentList = ['FullName', 'Title', 'FirstName', 'LastName', 'Designation', 'Email', 'MobileNumber'];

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
const invoiceList = ['ReferenceNumber', 'Status', "IssueDate", "SubTotal", "Total", "TaxAmount", "OutStandingBalance"]

const userContentList = ['FullName',
  'Title',
  'FirstName',
  'MiddleName',
  'FamilyName',];

const businessContentList = ['Name', 'Full Address'];