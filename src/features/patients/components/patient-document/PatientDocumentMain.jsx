import { Grid, IconButton, TableCell, TableRow, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import { toast } from 'react-toastify';
import MuiPagination from 'src/components/form/MuiPagination';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import NoData from 'src/components/ui/NoData';
import { 
    AddDocument,
    DeleteDocument,
    DownloadDocument,
    GetDocuments,
    UpdateDocument,
 } from 'src/services/shared/SharedApi';
import MuiModal from 'src/components/ui/MuiModal';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { getToday } from 'src/constants/helper';
import MuiTable from 'src/components/ui/MuiTable';
import { DeletePatientDocument, EditPatientDocument, GetPatientDocument, UploadPatientDocument } from '../../config/PatientApi';

const PatientDocumentMain = ({ type, idFromCom, compType, name }) => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { patientDocuments } = useSelector((state) => state.PatientSlice);
    const { handleSubmit, control, reset, setValue, watch } = useForm({
        defaultValues: {
            issue_date: getToday(),
            expiry_date: getToday(),
            title: '',
        },
    });

    const isCompType = compType !== 'insurance' && compType !== 'Patient';

    const [page1, setPage1] = useState(0);
    const [rowsPerPage1, setRowsPerPage1] = useState(10);
    const [docMode, setDocMode] = useState(null);
    const [actionId, setActionId] = useState('');
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    const [customerDoc, setCustomerDoc] = useState(null);
    const [newUploadFile, setNewUploadFile] = useState(null);
   

    useEffect(() => {
        if (id || idFromCom) {
            const body = {
                appointment_id: "",
                patient_id: id || '',
                start_point: 0,
                limit: 10
            };
            dispatch(GetPatientDocument(body));
        }
    }, []);

    console.log(patientDocuments)

    useEffect(() => {
        if (isConfirm) {
                dispatch(DeletePatientDocument(actionId))
                  .unwrap()
                  .then((data) => {
                    if (data.status === 200) {
                      setIsConfirm(false);
                      setOpenDelete(false);
                      const body = {
                        appointment_id: "",
                        patient_id: id || '',
                        start_point: 0,
                        limit:10,
                      };
                        dispatch(GetPatientDocument(body));
                        reset()
                    }
                  });
              }
    }, [isConfirm]);

    const getFileName = (url) => {
        const fileName = url?.split('patientDocument/')[1];
        const fileInput = document.querySelector('input[type="file"]');
        const myFile = new File(['Hello World!'], fileName, {
            type: 'text/plan',
            lastModified: new Date(),
        });
        const dataTransfer = new DataTransfer();
        dataTransfer?.items?.add(myFile);
        if (fileInput) {
            fileInput.files = dataTransfer?.files;
        }
    };

    const handleUpdateDoc = (doc) => {
        getFileName(doc.document);
        setValue('title', doc.title);
        if (isCompType) {
            setValue('issue_date', doc.issue_date || '');
            setValue('expiry_date', doc.expiry_date || '');
        }
        setDocMode(doc?.id);
    };
    const documentFile = docMode ? newUploadFile || "" : customerDoc;

    const handleCustomerDocs = (data) => {
        const obj = {
            id: docMode || '',
            title: data?.title,
            document: documentFile,
            patient_id: id,
            clinic_note_id: null,
            appointment_id: "",
            status: 'Approved'
        };

        if (docMode) {
            dispatch(EditPatientDocument(obj))
                .unwrap()
                .then((data) => {
                    if (data.data.success) {
                        const body = {
                            appointment_id: "",
                            patient_id: id || '',
                            start_point: 0,
                            limit: 10
                        };
                        dispatch(GetPatientDocument(body));
                        reset();
                    }
                })
        } else {
            if (customerDoc !== null) {
                dispatch(UploadPatientDocument(obj))
                    .unwrap()
                    .then((data) => {
                        if (data.data.success) {
                            const body = {
                                appointment_id: "",
                                patient_id: id || '',
                                start_point: 0,
                                limit: 10
                            };
                            dispatch(GetPatientDocument(body));
                            reset();
                        }
                });
            } else {
                toast.warn('please add document');
            }
        }
    };

    const handleReset = () => {
        dispatch(GetDocuments(body));
        document.querySelector('input[type="file"]').value = '';
        setIsConfirm(false);
        setOpenDelete(false);
        setDocMode(null);
        setCustomerDoc(null);
        reset();
    };

    const docTitles = isCompType
        ? ['document_title', 'issue_date', 'expiry_date', 'action']
        : ['title',  'action'];

    return (
        <Grid
            container
            spacing={2}
            component="form"
            noValidate
            onSubmit={handleSubmit(handleCustomerDocs)}
            onReset={() => handleReset()}
        >
            <Grid item xs={12}>
                {!name && (
                    <TitleWrapper>
                        <HeadTitle>{t('attachments')}</HeadTitle>
                    </TitleWrapper>
                )}
            </Grid>

            <Grid item xs={12} md={6}>
                <MuiTextField
                    name="title"
                    label={t('Title')}
                    isRequired={true}
                    control={control}
                    rules={{
                        required: true,
                    }}
                />
            </Grid>

            {isCompType ? (
                <>
                    <Grid item xs={12} md={6}>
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

                    <Grid item xs={12} md={6}>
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

            <Grid item xs={12} md={6}>
                <Controller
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
                                onChange={(e) => {
                                    if (docMode) {
                                        field.onChange(e.target.value);
                                        setNewUploadFile(e.target.files[0]);
                                    } else {
                                        field.onChange(e.target.value);
                                        setCustomerDoc(e.target.files[0]);
                                    }
                                }}
                            />
                        );
                    }}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} textAlign="right">
                <MuiSubmitBtn width="5rem" height="2rem" type="reset" text={t('reset')} />
                <MuiSubmitBtn width="5rem" height="2rem" variant="contained" type="submit" text={t('upload')} />
            </Grid>
            <Grid item xs={12}>
                {patientDocuments?.length !== 0 ? (
                    <>
                        <MuiTable headlist={docTitles}>
                            {patientDocuments?.map((item) => (
                                
                                <>
                                    
                                    <TableRow hover key={item?.id}>
                                        <TableCell>{item.title}</TableCell>
                                        {isCompType ? (
                                            <>
                                                <TableCell>{moment(item?.issue_date).format('MM-DD-YYYY')}</TableCell>
                                                <TableCell>{moment(item?.expiry_date).format('MM-DD-YYYY')}</TableCell>
                                            </>
                                        ) : (
                                            ''
                                        )}
                                        <TableCell textAlign="center">
                                            <IconButton
                                                onClick={() => {
                                                    setActionId(item?.id);
                                                    setOpenDelete(true);
                                                }}
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                            <IconButton onClick={() => handleUpdateDoc(item)}>
                                                <BorderColorIcon />
                                            </IconButton>
                                            <IconButton onClick={() => dispatch(DownloadDocument(item))}>
                                                <SystemUpdateAltIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                </>
                            ))}
                        </MuiTable>
                        <MuiPagination
                            page={page1}
                            rowsPerPage={rowsPerPage1}
                            setPage={setPage1}
                            setRowsPerPage={setRowsPerPage1}
                            label={t('documents_per_page')}
                            count={patientDocuments?.length}
                        />
                    </>
                ) : (
                    <NoData value={t('documents')} />
                )}
            </Grid>
            <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                <Typography align="center">{t('delete_confirmation_msg')}</Typography>
            </MuiModal>
        </Grid>
    );
};

export default PatientDocumentMain;
