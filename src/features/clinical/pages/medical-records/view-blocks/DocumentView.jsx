import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton } from '@mui/material';

import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import { GetClinicDocumentView } from 'src/features/clinical/config/ClinicalApi';
import { useForm } from 'react-hook-form';

import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { DownloadImageLink } from 'src/constants/helper';

const DocumentView = ({ setIsDraft, apptId }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const {
    soapNoteObj,
    SingleAptClinicObj,
    clinic_comment: { title },
    clinicDocuments,
    ClinicDocumentView,
  } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [customerDoc, setCustomerDoc] = useState(null);
  const [titleDocument, setTitleDocument] = useState('');
  const [recordID, setRecordID] = useState('');
  const { control, reset, watch } = useForm({});  

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    const body = {
      appointment_id: apptId,
      patient_id: patientId || '',
      staff_id: SingleAptClinicObj?.staff_id || '',
    };

    dispatch(GetClinicDocumentView(body))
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
          data={ClinicDocumentView}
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
