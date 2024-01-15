import React, { useEffect, useRef, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, Tooltip } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import CCItemTableAction from './CCItemTableAction';

const ClinicalListingTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);

  const [loading, setLoading] = useState(false);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>{`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id,
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>{`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={`${row?.staff_information?.name || ''} `}>
          <span>{`${row?.staff_information?.name || ''} `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Action',
      cell: (row) => <CCItemTableAction row={row} />,
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ];

  return (
    <>
      <Box sx={boxWrapper}>
        <DataTable
          title=""
          columns={tableColums}
          data={tableData}
          pagination
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          paginationServer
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
      </Box>
    </>
  );
};

export default ClinicalListingTable;
