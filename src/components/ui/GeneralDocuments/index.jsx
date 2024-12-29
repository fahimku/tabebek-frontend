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
import MuiPagination from '../../form/MuiPagination';
import MuiSubmitBtn from '../../form/MuiSubmitBtn';
import MuiTextField from '../../form/MuiTextField';
import NoData from '../NoData';
import {
  AddDocument,
  DeleteDocument,
  DownloadDocument,
  GetDocuments,
  UpdateDocument,
} from '../../../services/shared/SharedApi';
import MuiIcon from '../MuiIcon';
import MuiModal from '../MuiModal';
import MuiDatePicker from '../../form/MuiDatePicker';
import { HeadTitle, TitleWrapper } from '../../../services/shared/sharedStyle';
import { getToday } from '../../../constants/helper';
import MuiTable from '../MuiTable';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const GeneralDocuments = ({ type, idFromCom, compType, name }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { documentsList } = useSelector((state) => state.SharedSlice);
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

  const body = {
    id: id || idFromCom,
    type,
    pagination: {
      start_point: page1,
      limit: rowsPerPage1,
    },
  };

  useEffect(() => {
    if (id || idFromCom) {
      dispatch(GetDocuments(body));
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteDocument(actionId)).then(() => {
        handleReset();
      });
    }
  }, [isConfirm]);

  const getFileName = (url) => {
    const fileName = url?.split('/').pop();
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

  const handleCustomerDocs = (data) => {
    const docObj = {
      title: data.title,
      issue_date: moment(data?.issue_date).format('DD-MM-YYYY'),
      expiry_date: moment(data?.expiry_date).format('DD-MM-YYYY'),
      type,
      id: id || idFromCom,
      document: customerDoc,
    };

    if (docMode) {
      dispatch(UpdateDocument({ docMode, docObj })).then(() => {
        handleReset();
      });
    } else {
      if (customerDoc !== null) {
        dispatch(AddDocument(docObj)).then(() => {
          handleReset();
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
    : ['document_title', 'action'];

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
            {/* <MuiDatePicker
              name="issue_date"
              label={t('issue_date')}
              maxDate={watch('expiry_date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            /> */}
            <CustomDatePicker
              name="issue_date"
              label={t('issue_date')}
              maxDate={watch('expiry_date')}
              selected={watch("issue_date")}
              onChange={newValue => setValue("issue_date",newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            {/* <MuiDatePicker    
              name="expiry_date"
              label={t('expiry_date')}
              minDate={watch('issue_date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            /> */}
            <CustomDatePicker
              name="expiry_date"
              label={t('expiry_date')}
              minDate={watch('issue_date')}
              selected={watch("expiry_date")}
              onChange={newValue => setValue("expiry_date", newValue)}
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
                  field.onChange(e.target.value);
                  setCustomerDoc(e.target.files[0]);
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
        {documentsList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={docTitles}>
              {documentsList?.data?.map((item) => (
                <TableRow hover key={item?.id}>
                  <TableCell>{item?.title}</TableCell>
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
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('documents_per_page')}
              count={documentsList?.total_rows}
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

export default GeneralDocuments;
