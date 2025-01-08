import { Box, Grid, IconButton, MenuItem, TableCell, TableRow, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import moment from 'moment';
import React, { useState, useEffect, useCallback } from 'react';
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
import DataTable from 'react-data-table-component';
import { MoreVert } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DropDown from '../DropDown';
import DataTablePagination from '../DataTablePagination';
import { LinearIndeterminate } from '../LinearIndeterminate';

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
  const [loading,setLoading] = useState(false)

  
  const body = {
    id: id || idFromCom,
    type,
    pagination: {
      start_point: page1,
      limit: rowsPerPage1,
    },
  };
  const fetchList = (body) => {
    setLoading(true)
    dispatch(GetDocuments(body)).unwrap().then(() => {
      setLoading(false)
    })
  }
  useEffect(() => {
    
    if (id || idFromCom) {
      fetchList(body)
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteDocument(actionId)).then(() => {
        handleReset();
      });
    }
  }, [isConfirm]);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.pagination.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList(body)
  }, []);

  const handlePageChange = useCallback((page) => {
    body.pagination.start_point = page - 1;
    fetchList(body)
  }, []);


  const getFileName = (url) => {
    if (!url) {
      console.error('No URL provided to getFileName');
      return;
    }

    const fileName = url.split('/').pop();
    const fileInput = document.querySelector('input[type="file"]');

    // Correct MIME type
    const myFile = new File(['Hello World!'], fileName, {
      type: 'text/plain',  // Fixed typo here
      lastModified: new Date(),
    });

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(myFile);

    if (fileInput) {
      fileInput.files = dataTransfer.files; // This may still depend on the environment, as this can be overridden in some browsers
    }
    setCustomerDoc(fileInput.files[0])
  };

  const handleUpdateDoc = (doc) => {
    if (!doc || !doc.document) {
      console.error('Invalid document provided to handleUpdateDoc');
      return;
    }

    getFileName(doc.document);
    setValue('title', doc.title);

    if (isCompType) {
      setValue('issue_date', doc.issue_date || '');
      setValue('expiry_date', doc.expiry_date || '');
    }

    setDocMode(doc.id);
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
    
    

    // Remove the unreachable return statement
    if (docMode) {
      dispatch(UpdateDocument({ docMode, docObj })).then(() => {
        handleReset();  // Assuming handleReset resets the form or state
      }).catch(error => {
        console.error('Error updating document:', error);
      });
    } else {
      if (customerDoc !== null) {
        dispatch(AddDocument(docObj)).then(() => {
          handleReset();
        });
      } else {
        toast.warn('Please add a document');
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

  
  
  const handleEdit = (row) => {
    handleUpdateDoc(row)
  }
    
  
  const tableColumnsCompType = [
    {
      name: "Document Title",
      sortable: false,
      omit: false,
      selector: row => <Box className="styledLink" onClick={()=> handleUpdateDoc(row)}>{ `${row?.title}` || "-" }</Box>
    },
    {
      name: "Issue Date",
      sortable: false,
      omit: false,
      selector: row => `${moment(row?.issue_date).format("MM-DD-YYYY")}` || "-"
    },
    {
      name: "Expiry Date",
      sortable: false,
      omit: false,
      selector: row => `${moment(row?.expiry_date).format("MM-DD-YYYY")}` || "-"
    },
    {
      name: "Action",
      button: true,
      allowOverflow: true,
      selector: row => <TableAction row={row} handleEdit={handleEdit} setActionId={setActionId} setOpenDelete={setOpenDelete}  />
    }
  ]
  
  const tableCoumns = [
    {
      name: "Document Title",
      sortable: false,
      omit: false,
      selector: row => <Box className="styledLink">{`${row?.title}` || "-"}</Box>
    },
    {
      name: "Issue Date",
      sortable: false,
      omit: false,
      selector: row => `${moment(row?.expiry_date).format("MM-DD-YYYY")}` || "-"
    },
  ]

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
        <DataTable 
          data={documentsList?.data}
          columns={isCompType ? tableColumnsCompType : tableCoumns}
          pagination
          paginationComponent={DataTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          paginationServer
          paginationTotalRows={documentsList?.total_rows}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />
      </Grid>
      
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
    </Grid>
  );
};

export default GeneralDocuments;

const TableAction = ({ row, handleEdit, setActionId, setOpenDelete }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  return (
    <>
      <IconButton
        onClick={(event) => {
          setMenu(event.currentTarget);
        }}
      >
        <MoreVert />
      </IconButton>

      {menu && <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
        <MenuItem
          onClick={() => handleEdit(row)}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            setActionId(row?.id);
            setOpenDelete(true);
          }}
        >
          Delete
        </MenuItem>
        <MenuItem
          onClick={() => dispatch(DownloadDocument(row))}
        >
          Download
        </MenuItem>
      </DropDown>}

    </>
  )
}