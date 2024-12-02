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
} from '../../config/CommunicationsEmailSettingApi';
import i18n from 'src/i18n/i18n';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { handleApptFormType, handleWhatsAppFormEdit } from '../../config/CommunicationsEmailSettingSlice';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import { toast } from 'react-toastify';

const AddUpdateInvoiceConfirmationSettings = ({ fetchList }) => {
    const dispatch = useDispatch();
    const dataFetchRef = useRef(false);
    const { control, watch, setValue, handleSubmit } = useForm({
        defaultValues: {
            temp_name: '',
            appointment_status: 'User',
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
    const { singleWhatsAppFormData } = useSelector((state) => state.CommunicationsEmailSettingSlice);

    const [branchList, setBranchList] = useState([]);
    const [selectedBranches, setSelectedBranches] = useState([]);
    const [quillEmailSubject, setQuillEmailSubject] = useState('');
    const [quillEmailContent, setQuillEmailContent] = useState('');
    const [subjectString, setSubjectString] = useState('');
    const [contentString, setContentString] = useState('');
    const [selectedPatient, setSelectedPatient] = useState('');
    const [selectedUser, setSelectedUser] = useState('');
    const [selectedInvoice, setSelectedInvoice] = useState('');
    const [selectedBusiness, setSelectedBusiness] = useState('');

    useEffect(() => {
        if (singleWhatsAppFormData?.id) {
            setValue('temp_name', singleWhatsAppFormData?.name);
            setValue('appointment_status', singleWhatsAppFormData?.status);
            setQuillEmailSubject(singleWhatsAppFormData?.subject);
            setQuillEmailContent(singleWhatsAppFormData?.message);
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

                        if (singleWhatsAppFormData?.id) {
                            let branchArr = [];
                            if (singleWhatsAppFormData.business_unit_id.includes(',')) {
                                const ids = singleWhatsAppFormData.business_unit_id.split(',');
                                branchArr = ids.map((id, i) => {
                                    return data?.data?.find((value) => {
                                        return Number(id) === Number(value?.id);
                                    });
                                });
                            } else {
                                branchArr = [
                                    data?.data?.find((value) => {
                                        return Number(singleWhatsAppFormData.business_unit_id) === Number(value?.id);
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
        setContentString(` <span>{{ $${newValue} }}</span> `);
        // console.log(newValue)
    };

    const handleEmailSubject = (html) => {
        setQuillEmailSubject(html);
    };

    const handleEmailContent = (html) => {
        setQuillEmailContent(html);
    };
    console.log('selectedBranches', selectedBranches);

    const handleConfirmationTemplate = () => {
        if (!selectedBranches || selectedBranches.length === 0) {
            return toast.warn('Please select branch');
        }
        if (!quillEmailContent.replace(/<[^>]*>/g, '').trim()) {
            return toast.warn('Please fill email subject');
        }
        if (!quillEmailSubject.replace(/<[^>]*>/g, '').trim()) {
            return toast.warn('Please fill email content');
        }
        var arr2 = [];
        selectedBranches?.map((item) => {
            arr2.push(item?.id);
        });
        const body = {
            id: singleWhatsAppFormData?.id,
            obj: {
                name: watch('temp_name'),
                status: watch('appointment_status'),
                subject: quillEmailSubject,
                message: quillEmailContent,
                type: 'Email',
                template_type: 'WhatsApp',
                business_unit_id: arr2?.toString(),
            },
        };
        if (singleWhatsAppFormData?.id) {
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
        setValue('appointment_status', '');
        dispatch(handleWhatsAppFormEdit(null));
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
                        <Grid item xs={12}>
                            <TitleWrapper>
                                <HeadTitle>
                                    <Typography component="span" sx={backIconStyle} onClick={() => handleReset()}>
                                        {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                                    </Typography>
                                    {singleWhatsAppFormData?.id ? 'Update Invoice Template' : 'New Invoice Template'}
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
                                options={branchList || []}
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
                                name="appointment_status"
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
                        {watch('appointment_status') === 'Patient' && (
                            <Grid item xs={12} md={3}>
                                <MuiSelect
                                    label=""
                                    value={selectedPatient}
                                    placeholder="Patient"
                                    changeHandler={(newValue) => {
                                        setSelectedPatient(newValue);
                                        handleContentChange(newValue, 'Patient');
                                    }}
                                >
                                    {patientContentList.map((item) => (
                                        <MenuItem key={item} value={item}>
                                            {item}
                                        </MenuItem>
                                    ))}
                                </MuiSelect>
                            </Grid>
                        )}
                        {watch('appointment_status') === 'User' && (
                            <Grid item xs={12} md={3}>
                                <MuiSelect
                                    label=""
                                    value={selectedUser}
                                    placeholder="Patient"
                                    changeHandler={(newValue) => {
                                        setSelectedUser(newValue);
                                        handleContentChange(newValue, 'Practitioner');
                                    }}
                                >
                                    {userContentList.map((item) => (
                                        <MenuItem key={item} value={item}>
                                            {item}
                                        </MenuItem>
                                    ))}
                                </MuiSelect>
                            </Grid>
                        )}
                        <Grid item xs={12} md={3}>
                            <MuiSelect
                                label=""
                                value={selectedInvoice}
                                placeholder="Invoice"
                                changeHandler={(newValue) => {
                                    setSelectedInvoice(newValue);
                                    handleContentChange(newValue, 'PatientForm');
                                }}
                            >
                                {invoiceList.map((item) => (
                                    <MenuItem key={item} value={item}>
                                        {item}
                                    </MenuItem>
                                ))}
                            </MuiSelect>
                        </Grid>

                        <Grid item xs={12} md={3}>
                            <MuiSelect
                                label=""
                                value={selectedBusiness}
                                placeholder="Business"
                                changeHandler={(newValue) => {
                                    setSelectedBusiness(newValue);
                                    handleContentChange(newValue, 'Business');
                                }}
                            >
                                {businessContentList.map((item) => (
                                    <MenuItem key={item} value={item}>
                                        {item}
                                    </MenuItem>
                                ))}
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

export default AddUpdateInvoiceConfirmationSettings;
export const appointmentStatusList = [
    'Scheduled',
    'Confirmed',
    'Arrived',
    'Visited',
    'Cancelled',
    'No Show',
    'Walk In',
];

const patientContentList = ['First Name', 'Middle Name', 'Last Name', 'Email', 'Password']

const invoiceList = ['ReferenceNumber', 'Status', "InvoiceTo", "Notes", "IssueDate", "SubTotal", "Total", "TaxAmount", "OutStandingBalance"]

const userContentList = ['FullName',
    'Title',
    'FirstName',
    'MiddleName',
    'FamilyName',];

const businessContentList = ['Name', 'Full Address'];
