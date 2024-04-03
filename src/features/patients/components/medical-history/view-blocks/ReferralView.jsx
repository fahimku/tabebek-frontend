import React, { useEffect, useRef } from 'react';
import {  Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  ReferralList,
} from 'src/features/clinical/config/ClinicalApi';

import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const ReferralView = ({ apptId }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { referralListPrintView } = useSelector((state) => state.ClinicalSlice);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
  }, []);

  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      minWidth: '200px',
      selector: (row) =>
        `${row?.patient_information?.patient_mrn} - ${row?.patient_information?.first_name} ${row?.patient_information?.middle_name} ${row?.patient_information?.family_name}` ||
        '-',
    },
    {
      name: 'Speciality ',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.sub_speciality_information?.name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.to_staff_information?.name || '-',
    },
    {
      name: 'Referred To Business Unit',
      minWidth: '13.75rem',
      sortable: false,
      selector: (row) => row?.to_business_unit_information?.name || '-',
    },
    {
      name: 'Status',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Note',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.note || '-',
    },
  ];

  useEffect(() => {
    dispatch(ReferralList(apptId));
  }, []);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <DataTable
          title={''}
          columns={tableColums}
          data={referralListPrintView}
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

export default ReferralView;
