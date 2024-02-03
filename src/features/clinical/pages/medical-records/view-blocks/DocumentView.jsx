import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeDocument, handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import {
  DeleteClinicDocument,
  GetClinicDocumentView,
  UploadClinicDocument,
} from 'src/features/clinical/config/ClinicalApi';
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

const DocumentView = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const {
    soapNoteObj,
    SingleAptClinicObj,
    clinic_comment: { title },
    clinicDocuments,
  } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [customerDoc, setCustomerDoc] = useState(null);
  const [titleDocument, setTitleDocument] = useState('');
  const [recordID, setRecordID] = useState('');
  const { control, reset, watch } = useForm({});

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;

    dispatch(GetClinicDocumentView(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);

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
  ];

  return (
    <Grid container spacing={2} marginTop={2}>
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
};

export default DocumentView;
