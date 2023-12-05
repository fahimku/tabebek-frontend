import React from 'react';
import DataTable from 'react-data-table-component';
import { getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const PractitionerSaleRptTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {

  const tableColums = [
    {
      name: 'SR#',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1,
    },
    {
      name: 'Practitioner Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.doctor_name || '-',
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality || '-',
    },
    {
      name: 'New Patients',
      sortable: false,
      omit: false,
      selector: (row) => row?.new_patient || '-',
    },
    {
      name: 'Old Patients',
      sortable: false,
      omit: false,
      selector: (row) => row?.old_patient || '-',
    },
    {
      name: 'Cash Sales',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.cash_sale) || 0,
    },
    {
      name: 'Credit Sale',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.credit_sale) || 0,
    },
    {
      name: 'Insurance Sale',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.insurance_sale) || 0,
    },
    {
      name: 'Net Sales',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_before_vat_sale) || 0,
    },
    {
      name: 'vat',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_amount) || 0,
    },
    {
      name: 'Vat Exemption',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_exemption) || 0,
    },
    {
      name: 'Net Vat',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_vat) || 0,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        // paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        // paginationServer
        // paginationTotalRows={tableColums?.length}
        // onChangeRowsPerPage={handlePerRowsChange}
        // onChangePage={handlePageChange}
        direction="auto"
        fixedHeaderScrollHeight="600px"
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

export default PractitionerSaleRptTable;
