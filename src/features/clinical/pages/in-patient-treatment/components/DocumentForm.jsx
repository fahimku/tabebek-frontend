import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, Select, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeDocument, handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import {
  DeleteClinicDocument,
  EditClinicalDocument,
  GetClinicDocument,
  UploadClinicDocument,
} from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import MuiModal from 'src/components/ui/MuiModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { DownloadImageLink } from 'src/constants/helper';
import MuiSelect from 'src/components/form/MuiSelect';

const DocumentForm = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const [newFileUpload , setNewFileUpload] = useState(null)
  const {
    soapNoteObj,
    SingleAptClinicObj,
    clinic_comment: { title },
    clinicDocuments,
  } = useSelector((state) => state.ClinicalSlice);

  

  const [loading, setLoading] = useState(false);
  const [customerDoc, setCustomerDoc] = useState(null);
  const [titleDocument, setTitleDocument] = useState('');
  const [typeDocument, setTypeDocument] = useState('');
  const [recordID, setRecordID] = useState('');
  const { control, reset, watch } = useForm({});
  const [mode, setMode] = useState(null)
  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    // if (title) {
    //   return;
    // }
    // setLoading(true);
    const body = {
      appointment_id: aptId,
      patient_id: patientId || '',
      staff_id: SingleAptClinicObj?.staff_id || '',
      start_point: 0,
      limit:10,
      type: '',
      search: '',
    };
    dispatch(GetClinicDocument(body)) 
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);
  
  

  const handleChange = (newValue, type) => {
    setIsDraft(true);
    dispatch(
      handleChangeDocument({
        value: newValue,
        type,
      })
    );
  };

  const formeSubmit = () => {
    if (customerDoc === null || titleDocument === '' || typeDocument === '') {
      return toast.warn('Please fill the form');
    }
    const documentFile = mode === "Edit" ? newFileUpload || "" : customerDoc;
    const obj = {
      id: recordID || '',
      title: titleDocument,
      document: documentFile,
      staff_id: SingleAptClinicObj?.staff_id,
      patient_id: SingleAptClinicObj?.id,
      clinic_note_id: null,
      appointment_id: aptId,
      status: 'Approved',
      type: typeDocument || "",
      activity_logs: ""
    };    

    dispatch(mode === "Edit" ? EditClinicalDocument(obj): UploadClinicDocument(obj))
      .unwrap()
      .then((data) => {
        if (data.data.success) {
          const body = {
            appointment_id: aptId,
            patient_id: patientId || '',
            staff_id: SingleAptClinicObj?.staff_id || '',
            start_point: 0,
            limit: 10,
            type: '',
            search: '',
            
          };
          dispatch(GetClinicDocument(body));
          resetForm();
        }
      });
  };
  const resetForm = () => {
    document.querySelector('input[type="file"]').value = '';
    setCustomerDoc(null);
    setTitleDocument('');
    setTypeDocument('')
    setRecordID('');
    reset();
  };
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
  function isPDFUrl(url) {
    // Get the file extension from the URL
    const fileExtension = url.split('.').pop().toLowerCase();

    // Check if the file extension is 'pdf'
    return fileExtension === 'pdf';
  }

  const columns = [
    {
      name: 'Title',
      sortable: false,
      selector: (row) => row?.title || '',
    },
    {
      name: 'Type',
      sortable: false,
      selector: (row) => row?.type || '',
    },
    {
      name: 'Document',
      sortable: false,
      cell: (row) => (
        <>
          <IconButton onClick={() => window.open(row?.document, '_blank')}>
            <VisibilityIcon />
          </IconButton>
          {isPDFUrl(row?.document) && (
            <IconButton onClick={() => DownloadImageLink(row?.document, row?.document)}>
              <SystemUpdateAltIcon />
            </IconButton>
          )}
        </>
      ),
      allowOverflow: true,
      button: true,
    },

    {
      name: 'Action',
      cell: (row) => <TableAction selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const typeList = ["Gen. Document", "Medical Report"]

  const mainContent = (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="title"
          label={t('Title')}
          inputValue={titleDocument}
          changehandler={(newValue) => {
            setTitleDocument(newValue);
          }}
        />
      </Grid>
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
                        if (mode === "Edit") {
                          field.onChange(e.target.value);
                          setNewFileUpload(e.target.files[0]);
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
      <Grid item xs={12} md={4} >  
        <MuiSelect
          name="type"
          label={t('Type')}
          // disabled={mode === 'Edit' || mode === 'Child'}
          isRequired={true}
          changeHandler={(newValue) => setTypeDocument(newValue)}
          value={typeDocument || ""}
          // control={control}
          // rules={{
          //   required: mode === 'Add',
          // }}
        >
          <MenuItem disabled value="">
            Choose
          </MenuItem>
          {typeList?.map(
              (item) =>
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
            )}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} display={'flex'}>
        <Button disabled={disabledStatus} sx={{ ml: 'auto', mr: 1 }} variant="outlined" onClick={resetForm}>
          Reset
        </Button>
        <Button variant="contained" disabled={disabledStatus} onClick={formeSubmit}>
          Save
        </Button>
      </Grid>

      <Grid item xs={12}>
        <DataTable
          title={''}
          columns={columns}
          data={clinicDocuments}
          pagination
          paginationComponent={CustomTablePagination}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />
      </Grid>
    </Grid>
  );

  const TableAction = ({ selectedItem, index, fetchList }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        dispatch(DeleteClinicDocument(selectedItem.id))
          .unwrap()
          .then((data) => {
            if (data.status === 200) {
              setIsConfirm(false);
              setOpenDelete(false);
              const body = {
                appointment_id: aptId,
                patient_id: patientId || '',
                staff_id: SingleAptClinicObj?.staff_id || '',
                start_point: 0,
                limit:10,
                type: '',
                search: '',
              };
              dispatch(GetClinicDocument(body));
            }
          });
      }
    }, [isConfirm]);

    const handleClone = () => {
      dispatch(handlePackageClone(selectedItem?.id));
      navigate(`/services/packages/list/create`);
      setMenu(null);
    };

    const handleDelete = () => {
      setOpenDelete(true);
      setMenu(null);
    };

    const handleEdit = () => {
      setMenu(null);
      getFileName(selectedItem?.document)
      setCustomerDoc(selectedItem.document);
      setTitleDocument(selectedItem.title);
      setTypeDocument(selectedItem.type);
      setRecordID(selectedItem.id);
      setMode("Edit")
      // console.log('title', selectedItem.document);
      // const arr = selectedItem.document.split('/');
      // document.querySelector('input[type="file"]').value = ;
    };

    return (
      <>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreVertIcon />
        </IconButton>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
          </DropDown>
        )}

        {openDelete && (
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        )}
      </>
    );
  };

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default DocumentForm;
