import { Autocomplete, Button, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField, Typography } from '@mui/material';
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
import { handleApptFormType, handleWelcomeFormEdit } from '../../config/CommunicationsEmailSettingSlice';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import { toast } from 'react-toastify';
import PreviewCommunicationsDetails from '../../../components/PreviewCommunicationsDetails';
import AddUpdateHeaderTitle from '../../../components/AddUpdateHeaderTitle';

const AddUpdateWelcomeConfirmationSetting = ({ fetchList }) => {
    const [showPreview, setShowPreview] = useState(false);
    const dispatch = useDispatch();
    const dataFetchRef = useRef(false);
    const { control, watch, setValue, handleSubmit } = useForm({
        defaultValues: {
            temp_name: '',
            type_invoice: 'Customer',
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
            InvoiceForm: ''
        },
    });
    const { userData } = useSelector((state) => state.AuthSlice);
    const { singleWelcomeFormData } = useSelector((state) => state.CommunicationsEmailSettingSlice);

    const [branchList, setBranchList] = useState([]);
    const [selectedBranches, setSelectedBranches] = useState([]);
    const [quillEmailSubject, setQuillEmailSubject] = useState('');
    const [quillEmailContent, setQuillEmailContent] = useState('');
    const [subjectString, setSubjectString] = useState('');
    const [contentString, setContentString] = useState('');

    const toggleShowPreviewHandler = () => {
        setShowPreview(!showPreview);
    }
    useEffect(() => {
        if (singleWelcomeFormData?.id) {
            setValue('temp_name', singleWelcomeFormData?.name);
            setValue('type_invoice', singleWelcomeFormData?.type);
            setValue("invoice_status", singleWelcomeFormData?.status);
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
                                branchArr = ids.map((id, i) => {
                                    return data?.data?.find((value) => {
                                        return Number(id) === Number(value?.id);
                                    });
                                });
                            } else {
                                branchArr = [
                                    data?.data?.find((value) => {
                                        return Number(singleWelcomeFormData.business_unit_id) === Number(value?.id);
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
            id: singleWelcomeFormData?.id,
            obj: {
                name: watch('temp_name'),
                status: watch('type_invoice'),
                subject: quillEmailSubject,
                message: quillEmailContent,
                type: 'Email',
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
        setQuillEmailSubject('');
        setQuillEmailContent('');
        setSelectedBranches([]);
        setValue('type_invoice', '');
        setValue("invoice_status", "");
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
                        onSubmit={handleSubmit((data) => handleConfirmationTemplate(data))}
                    >
                        <AddUpdateHeaderTitle title="Invoice" handleReset={handleReset} singleWelcomeFormData={singleWelcomeFormData} toggleShowPreviewHandler={toggleShowPreviewHandler} />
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
                        <Grid item xs={12} md={4}>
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
                        <Grid item xs={12} md={4}>
                            <MuiSelect
                                name="type_invoice"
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
                                {['Customer', 'Patient'].map((item) => (
                                    <MenuItem value={item}>{item}</MenuItem>
                                ))}
                            </MuiSelect>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <MuiSelect
                                name="status_invoice"
                                label={t('Status')}
                                control={control}
                                changeHandler={() => {
                                    handleEmailContent('');
                                }}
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
                        {watch('type_invoice') === 'Patient' && (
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
                        {watch('type_invoice') === 'Customer' && (
                            <Grid item xs={12} md={3}>
                                <MuiSelect
                                    label=""
                                    value=""
                                    changeHandler={(newValue) => handleContentChange(newValue, 'Practitioner')}
                                >
                                    <MenuItem value="">Customer</MenuItem>
                                    {userContentList.map((item) => (
                                        <MenuItem key={item} value={item}>
                                            {item}
                                        </MenuItem>
                                    ))}
                                </MuiSelect>
                            </Grid>
                        )}
                        <Grid item xs={12} md={3}>
                            <MuiSelect label="" value="" changeHandler={(newValue) => handleContentChange(newValue, 'InvoiceForm')}>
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
                <PreviewCommunicationsDetails isEmail showPreview={showPreview} setShowPreview={setShowPreview} quillEmailContent={quillEmailContent} quillEmailSubject={quillEmailSubject} />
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


const invoiceStatus = [
    "Paid",
    "Unpaid",
    "Partially Paid",
    "Cancelled",
    "Deleted"
]


const patientContentList = ['FullName',
    'Title',
    'FirstName',
    'MiddleName',
    'FamilyName',]

const invoiceList = ['ReferenceNumber', 'Status', "InvoiceTo", "Notes", "IssueDate", "SubTotal", "Total", "TaxAmount", "OutStandingBalance"]

const userContentList = ['FullName',
    'Title',
    'FirstName',
    'MiddleName',
    'FamilyName',];

const businessContentList = ['Name', 'Full Address'];