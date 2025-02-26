import { Grid, IconButton, TableCell, TableRow, TextField, Typography, Dialog, DialogContent, DialogTitle, Box } from '@mui/material';
import { t } from 'i18next';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from "@mui/icons-material/Close";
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
import {
  DeletePatientDocument,
  EditPatientDocument,
  GetPatientDocument,
  UploadPatientDocument,
} from '../../config/PatientApi';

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

  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleClose = () => {
    setOpen(false);
      setSelectedFile(null);
  };

  const handleViewFile = (file) => {
    if (file) {
      setSelectedFile(file);
      setOpen(true);
    }
  };

  const isImage = (url) => {
    return /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(url);
  };

  const isPDF = (url) => {
    return /\.pdf$/i.test(url);
  };

  useEffect(() => {
    if (id || idFromCom) {
      const body = {
        appointment_id: '',
        patient_id: id || '',
        start_point: 0,
        limit: 10,
      };
      dispatch(GetPatientDocument(body));
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeletePatientDocument(actionId))
        .unwrap()
        .then((data) => {
          if (data.status === 200) {
            setIsConfirm(false);
            setOpenDelete(false);
            const body = {
              appointment_id: '',
              patient_id: id || '',
              start_point: 0,
              limit: 10,
            };
            dispatch(GetPatientDocument(body));
            reset();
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
  const documentFile = docMode ? newUploadFile || '' : customerDoc;


  const handleCustomerDocs = (data) => {
    const obj = {
      id: docMode || '',
      title: data?.title,
      document: documentFile,
      patient_id: id,
      clinic_note_id: null,
      appointment_id: '',
      status: 'Approved',
      activity_logs: '',
    };
    

    if (documentFile?.name?.toLowerCase().endsWith('.zip')) {
      toast.warning("Please, add valid extension file");
      return;
    }
    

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
    };
    dispatch(GetPatientDocument(body));
    document.querySelector('input[type="file"]').value = '';
    setIsConfirm(false);
    setOpenDelete(false);
    setDocMode(null);
    setCustomerDoc(null);
    reset();
  };

  const docTitles = isCompType
    ? ['document_title', 'expiry_date', 'action']
    : ['title', 'Created By', 'Date', 'Time', 'action'];

    const handleDownload = async (url, title) => {
      try {
        const extension = url.split(".").pop().split("?")[0]; // Extract file extension
        const filename = `${title}.${extension}`;
    
        const response = await fetch(url);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
    
        const link = document.createElement("a");
        link.href = blobUrl;
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      } catch (error) {
        console.error("Download failed", error);
      }
    };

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
                    <TableCell>{item?.created_information?.name || ''}</TableCell>
                    <TableCell>{moment(item?.create_date).format('MM-DD-YYYY')}</TableCell>
                    <TableCell>{moment(item?.create_date).format('hh:MM A')}</TableCell>
                    {isCompType ? (
                      <>
                        <TableCell>{moment(item?.issue_date).format('MM-DD-YYYY')}</TableCell>
                        <TableCell>{moment(item?.expiry_date).format('MM-DD-YYYY')}</TableCell>
                      </>
                    ) : (
                      ''
                    )}
                    <TableCell style={{ width: '10rem', padding: '0' }} textAlign="center">
                      <IconButton
                        onClick={() => {
                          setActionId(item?.id);
                          setOpenDelete(true);
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                      <IconButton title="Edit" onClick={() => handleUpdateDoc(item)}>
                        <BorderColorIcon />
                      </IconButton>
                      <IconButton title="Download" onClick={() => {
                        // dispatch(DownloadDocument(item));
                        handleDownload(item?.document, item?.title)
                      }}>
                        <SystemUpdateAltIcon />
                      </IconButton>
                      <IconButton title="View Image" onClick={() => {
                        // dispatch(DownloadDocument(item));
                        handleViewFile(item?.document, item?.title)
                      }}>
                        <VisibilityIcon />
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
      {/* Dialog to show image */}
      {/* Dialog for Image or PDF */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
           Preview
          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <hr />

        <DialogContent>
          {selectedFile && isImage(selectedFile) && (
            <Box
              sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            >
            <img
              src={selectedFile}
              alt="Preview"
              style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", }}
            />
            </Box>
          )}

          {selectedFile && isPDF(selectedFile) && (
            <iframe
              src={selectedFile}
              title="PDF Preview"
              width="100%"
              height="600px"
              style={{ border: "none" }}
            />
          )}

          {!isImage(selectedFile) && !isPDF(selectedFile) && (
            <p>Unsupported file type</p>
          )}
        </DialogContent>
      </Dialog>
    </Grid>
  );
};

export default PatientDocumentMain;
