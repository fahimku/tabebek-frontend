import { Grid, IconButton, TextField } from '@mui/material';
import React, { useEffect, useState, useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getToday } from 'src/constants/helper';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { EditPatientDocument, GetPatientDocument, UploadPatientDocument } from '../../config/PatientApi';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { ArrowBack } from '@mui/icons-material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { toast } from 'react-toastify';

const FormPatientDocumentRadiology = ({ compType, docMode, doc, setDocMode, setOpenDelete, setIsConfirm, setIsCreate, setDoc }) => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { handleSubmit, control, reset, setValue, watch } = useForm({
        defaultValues: {
            issue_date: getToday(),
            expiry_date: getToday(),
            title: '',
            type: 'Radiology Files',
        },
    });
    const [customerDoc, setCustomerDoc] = useState(null);
    const [newUploadFile, setNewUploadFile] = useState(null);
    const isCompType = compType !== 'insurance' && compType !== 'Patient';
    const documentFile = docMode ? newUploadFile || '' : customerDoc;
    const fileInputRef = useRef();
    const getFileName = (url) => {
        const fileName = url?.split('patientDocument/')[1];
        const myFile = new File(['Dummy content'], fileName, {
            type: 'image/plan',
            lastModified: new Date(),
        });

        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(myFile);

        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) {
            fileInput.files = dataTransfer.files;

            // Set state correctly depending on mode
            if (docMode) {
                setNewUploadFile(myFile); // For edit mode
            } else {
                setCustomerDoc(myFile);   // For add mode
            }
        }
    };

    // const getFileName = (url) => {
    //     const fileName = url?.split('patientDocument/')[1];
    //     const fileInput = document.querySelector('input[type="file"]');
    //     const myFile = new File(['Hello World!'], fileName, {
    //         type: 'text/plan',
    //         lastModified: new Date(),
    //     });
    //     const dataTransfer = new DataTransfer();
    //     dataTransfer?.items?.add(myFile);
    //     if (fileInput) {
    //         fileInput.files = dataTransfer?.files;
    //     }
    // };

    useEffect(() => {
        if (docMode) {
            getFileName(doc.document);
            setValue("title", doc?.title)
            setValue("expiry_date", doc?.expiry_date);
            setValue("type", "Radiology Files");
        }
    }, [])

    const handleCustomerDocs = (data) => {        
        if (!documentFile) {
            toast.warn('Please add a document');
            return;
        }

        if (documentFile?.name?.toLowerCase().endsWith('.zip')) {
            toast.warning('Please, add valid extension file');
            return;
        }
        
        const obj = {
            id: docMode || '',
            title: data?.title,
            document: documentFile,
            patient_id: id,
            clinic_note_id: null,
            appointment_id: '',
            status: 'Approved',
            activity_logs: '',
            type: watch("type") || "",
        };

        if (docMode) {
            dispatch(EditPatientDocument(obj))
                .unwrap()
                .then((data) => {
                    if (data.data.success) {
                        const body = {
                            appointment_id: '',
                            patient_id: id || '',
                            start_point: 0,
                            limit: 10,
                        };
                        setIsCreate(false)
                        handleReset();
                    }
                });
        } else {
            if (customerDoc !== null) {
                dispatch(UploadPatientDocument(obj))
                    .unwrap()
                    .then((data) => {
                        if (data.data.success) {
                            handleReset();
                            setIsCreate(false)
                        }
                    });
            } else {
                toast.warn('please add document');
            }
        }
    };


    const handleReset = () => {
        const body = {
            appointment_id: '',
            patient_id: id || '',
            start_point: 0,
            limit: 10,
            type: "Radiology Files",
            search: ""
        };
        dispatch(GetPatientDocument(body));
        document.querySelector('input[type="file"]').value = '';
        setIsConfirm(false);
        setOpenDelete(false);
        setDocMode(null);
        setCustomerDoc(null);
        reset();
        setIsCreate(false)
    };
    return (
        <>
            <Grid
                container
                sx={treatmentFormStyle}
                marginTop={0}
                spacing={2}
                component="form"
                noValidate
                onSubmit={handleSubmit((data) => handleCustomerDocs(data))}
                onReset={() => handleReset()}
            >
                <Grid item xs={12}>
                    <TitleWrapper>
                        <HeadTitle>
                            <IconButton 
                            sx={{ width: '18px', mr: 1 }} 
                            onClick={() => {
                                document.querySelector('input[type="file"]').value = '';
                                setDocMode(null);
                                setDoc(null);
                                setCustomerDoc(null);
                                reset();
                                setIsCreate(false)
                            }}
                            >
                            <ArrowBack sx={{ color: '#4fb6bb' }} />
                            </IconButton>
                            {docMode ? "Update Radiology Files" : "Add New Radiology Files"}
                            {/* <IconButton onClick={() => handleRefresh()}>
                <RefreshIcon />
              </IconButton> */}
                        </HeadTitle>
                    </TitleWrapper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <MuiTextField
                        name="title"
                        label={t('Title')}
                        isRequired={true}
                        inputValue={watch("title")}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>

                {isCompType ? (
                    <>
                        <Grid item xs={12} md={4}>
                            <MuiDatePicker
                                name="issue_date"
                                label={t('issue_date')}
                                maxDate={watch('expiry_date')}
                                inputFormat="dd-MM-yyyy"
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <MuiDatePicker
                                name="expiry_date"
                                label={t('expiry_date')}
                                minDate={watch('issue_date')}
                                inputFormat="dd-MM-yyyy"
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>
                    </>
                ) : (
                    ''
                )}

                <Grid item xs={12} md={4}>
                    {/* <Controller
                        name="document"
                        control={control}
                        render={({ field }) => {
                            return (
                                <TextField
                                    fullWidth
                                    {...field}
                                    size="small"
                                    required={false}
                                    focused
                                    label={t('upload_file')}
                                    type="file"
                                    value={field.value}
                                    // error={Boolean(field.value)}
                                    // onChange={(e) => {
                                    //     const file = e.target.value;
                                    //     if (!file) {
                                    //         toast.warn('Please add a document');
                                    //         return;
                                    //     }
                                    //     if (docMode) {
                                    //         field.onChange(file);
                                    //         setNewUploadFile(e.target.files[0]);
                                    //     } else {
                                    //         field.onChange(file);
                                    //         setCustomerDoc(e.target.files[0]);
                                    //     }
                                    // }}
                                    onChange={(e) => {
                                        const file = e.target.files[0];                                        
                                        if (!file) {
                                            // User cancelled the file dialog
                                            return;
                                        }

                                        // Update form state and internal state
                                        field.onChange('');
                                        if (docMode) {
                                            setNewUploadFile(file);
                                        } else {
                                            setCustomerDoc(file);
                                        }
                                    }}
                                />
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    /> */}
                    <Controller
                        name="document"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                fullWidth
                                inputRef={fileInputRef}
                                size="small"
                                required={false}
                                focused
                                label={t('upload_file')}
                                type="file"
                                inputProps={{ accept: ".png,.jpg,.jpeg,.pdf" }} // optional: limit types
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return; // cancel case

                                    // Set to local state, NOT field.value
                                    if (docMode) {
                                        setNewUploadFile(file);
                                    } else {
                                        setCustomerDoc(file);
                                    }
                                }}
                            />
                        )}
                        rules={{ required: false }}
                    />
                </Grid>
                {/* <Grid item xs={12} md={4} >
                    <MuiAutoComplete
                        name="type"
                        label={"Type"}
                        list={typeList}
                        disableClearable={false}
                        control={control}
                        getOptionLabel={option => option || ""}
                        isRequired={true}
                        rules={{
                            required: true
                        }}
                    />
                </Grid> */}
                <Grid item xs={12} textAlign="right">
                    <MuiSubmitBtn ArrowBackwidth="5rem" height="2rem" type="reset" text={t('reset')} />
                    <MuiSubmitBtn width="5rem" height="2rem" variant="contained" type="submit" text={t('upload')} />
                </Grid>
            </Grid>
        </>
    );
};

export default FormPatientDocumentRadiology;
const treatmentFormStyle = {
    marginBottom: '1rem',
    '& .sectionTitle': {
        textAlign: 'center',
        backgroundColor: '#5fd0ef',
        padding: '6px',
        borderRadius: '5px',
        color: '#fff',
        fontWeight: 'bold',
    },
    '& .checkboxsMain': {
        display: 'flex',
    },
    '& .HLine': {
        width: '100%',
        margin: '1rem 0',
    },
};

const typeList = ["Gen. Document", "Medical Report"]