import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import InProcessApprovalTableAction from './InProcessApprovalTableAction';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';

const InProcessApprovalTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const pName = (row) => {
    var pName = `${row?.patient_information?.patient_mrn || ''} ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`;
    return pName;
  };
  const tableColums = [
    {
      name: 'SR.',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1 || '',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={pName(row)} />,
      selector: (row) => pName(row),
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.doctor_name || ''} />,
      selector: (row) => row?.doctor_name || '',
    },
    {
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.insurance_information?.insurance_name || ''} />,
      selector: (row) => row?.insurance_information?.insurance_name || '',
    },
    // {
    //   name: 'Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.question_count || '',
    // },
    {
      name: 'Action',
      cell: (row) => <InProcessApprovalTableAction selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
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
    </>
  );
};

export default InProcessApprovalTable;
