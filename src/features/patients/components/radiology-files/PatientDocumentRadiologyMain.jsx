import { Grid, IconButton, Typography, Dialog, DialogContent, DialogTitle, Box } from '@mui/material';
import { t } from 'i18next';
import moment from 'moment';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';

import MuiModal from 'src/components/ui/MuiModal';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { DeletePatientDocument, GetPatientDocument } from '../../config/PatientApi';
import { Add } from '@mui/icons-material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import PatientDocumentMainRadiologyAction from './PatientDocumentMainRadiologyAction';
import FormPatientDocumentRadiology from './FormPatientDocumentRadiology';

const PatientDocumentRadiologyMain = ({ type, idFromCom, compType, name }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { patientDocuments } = useSelector((state) => state.PatientSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      search: '',
      type: 'Radiology Files',
    },
  });

  const isCompType = compType !== 'insurance' && compType !== 'Patient';

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [loading, setLoading] = useState(false);
  const [docMode, setDocMode] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCreate, setisCreate] = useState(false);
  const [doc, setDoc] = useState(null);

  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const patientDocRef = useRef(null);

  const handleClose = () => {
    setOpen(false);
    setSelectedFile(null);
  };

  const body = {
    appointment_id: '',
    patient_id: id || '',
    start_point: page1,
    limit: 10,
    type: 'Radiology Files',
    search: '',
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
      setLoading(true);
      dispatch(GetPatientDocument(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  }, []);

  const handleUpdateDoc = (doc) => {
    setDoc(doc);
    setDocMode(doc?.id);
    setisCreate(true);
  };

  const handleFilter = (data) => {
    body.search = data?.search || '';
    body.type = data?.type || '';
    setLoading(true);
    dispatch(GetPatientDocument(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  };

  const tableColumnsCompType = [
    {
      name: 'Document Title',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Box className="styledLink" onClick={() => handleUpdateDoc(row)}>
          {`${row?.title}` || '-'}
        </Box>
      ),
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.created_information?.name}` || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => `${moment(row?.create_date).format('DD-MM-YYYY')}` || '-',
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${moment(row?.create_date).format('h:mm A')}` || '-',
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.type || '',
    },
    {
      name: 'Action',
      button: true,
      allowOverflow: true,
      selector: (row) => (
        <PatientDocumentMainRadiologyAction
          handleEdit={handleUpdateDoc}
          row={row}
          isConfirm={isConfirm}
          setLoading={setLoading}
          setIsConfirm={setIsConfirm}
          isCreate={isCreate}
          body={body}
          reset={reset}
        />
      ),
    },
  ];
  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList(body);
  }, []);

  const handlePageChange = useCallback((page) => {
    body.pagination.start_point = page - 1;
    fetchList(body);
  }, []);

  useEffect(() => {
    if (!patientDocRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        body.search = watch("search") || '';
        body.type = watch("type") || '';
        setLoading(true);
        dispatch(GetPatientDocument(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
      }
    };

    const inputElement = patientDocRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return !isCreate ? (
    <>
      <TitleWrapper>
        <HeadTitle>
          {t('Radiology Files')}
          <IconButton sx={addIconStyle} onClick={() => setisCreate(true)}>
            <Add />
          </IconButton>
        </HeadTitle>
      </TitleWrapper>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        marginTop
        ref={patientDocRef}
        // onSubmit={handleSubmit(handleCustomerDocs)}
        // onReset={() => handleReset()}
        onSubmit={handleSubmit((data) => handleFilter(data))}
      >
        <Grid item xs={12} sm={6} md={3}>
          <MuiTextField
            name="search"
            label="Search"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {/* <Grid item xs={12} sm={6} md={3}>
          <MuiAutoComplete
            name="type"
            label={'Type'}
            list={typeList}
            disableClearable={false}
            control={control}
            getOptionLabel={(option) => option || ''}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        <Grid item xs={12} sm={6} md={3}>
          <MuiSubmitBtn type="submit" marginLeft={0} text="Filter" />
        </Grid>
      </Grid>

      <Grid item xs={12} marginTop={2}>
        <DataTable
          data={patientDocuments?.data}
          columns={tableColumnsCompType}
          pagination
          paginationComponent={DataTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          paginationServer
          paginationTotalRows={patientDocuments?.total_rows}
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

      {/* Dialog to show image */}
      {/* Dialog for Image or PDF */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          Preview
          <IconButton onClick={handleClose} sx={{ position: 'absolute', right: 8, top: 8 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <hr />

        <DialogContent>
          {selectedFile && isImage(selectedFile) && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <img
                src={selectedFile}
                alt="Preview"
                style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain' }}
              />
            </Box>
          )}

          {selectedFile && isPDF(selectedFile) && (
            <iframe src={selectedFile} title="PDF Preview" width="100%" height="600px" style={{ border: 'none' }} />
          )}

          {!isImage(selectedFile) && !isPDF(selectedFile) && <p>Unsupported file type</p>}
        </DialogContent>
      </Dialog>
    </>
  ) : (
    <FormPatientDocumentRadiology
      compType={compType}
      doc={doc}
      setIsCreate={setisCreate}
      setIsConfirm={setIsConfirm}
      docMode={docMode}
      setDocMode={setDocMode}
      setOpenDelete={setOpenDelete}
      setDoc={setDoc}
    />
  );
};

export default PatientDocumentRadiologyMain;

const typeList = ['Gen. Document', 'Medical Report'];
const addIconStyle = {
  marginLeft: '5px',
  ':hover': {
    backgroundColor: (t) => t.palette.primary.main,
    color: (t) => t.palette.common.white,
  },
};
