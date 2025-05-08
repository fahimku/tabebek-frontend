import { Box, IconButton, Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import InfoIcon from '@mui/icons-material/Info';

const DocApptClinicReportTableAccordion = ({ selectedItem }) => {
  const PatientName = ({ row }) => {
    // var pName = `${row?.patient_mrn || '-'} - ${row?.first_name || ''} ${row?.middle_name || ''} ${
    //   row?.family_name || ''
    // } `;

    var showValue = (
      <>
        {`${row?.patient_mrn || '-'} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
        {row?.total > 1 && (
          <sup>
            <Tooltip title="This is duplicate patient and multiple session.">
              <span>
                {/* <IconButton> */}
                  <InfoIcon sx={{ fontSize: '14px' }} />
                {/* </IconButton> */}
              </span>
            </Tooltip>
          </sup>
        )}
      </>
    );
    return <CustomTableCell value={showValue} />;
  };
  const tableColums = [
    {
      name: '#',
      sortable: false,
      maxWidth: '5rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Patient',
      sortable: false,
      cell: (row) => <PatientName row={row} />,
    },
    {
      name: 'Patient ID',
      sortable: false,
      selector: (row) => row?.iqama_id_no || '',
    },
    {
      name: 'Phone',
      sortable: false,
      selector: (row) => row?.phone || '',
    },
    {
      name: 'Nationality',
      sortable: false,
      selector: (row) => row?.country_name || '',
    },
    {
      name: 'Appointments',
      sortable: false,
      selector: (row) => row?.total || 0,
    },
    {
      name: 'Signatured',
      sortable: false,
      selector: (row) => row?.signature_count || 0,
    },
  ];

  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.primary.light}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.patient_info || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
          customStyles={customStyles}
        />
      </Box>
    </>
  );
};
export default DocApptClinicReportTableAccordion;
