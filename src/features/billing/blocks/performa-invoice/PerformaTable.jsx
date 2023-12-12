import React, { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import { isInvoiceType } from '../../utils/UpdateCashInvoice';
import { LinearIndeterminate, customStyles } from '../invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from '../invoice-blocks/invoice-table/CustomTablePagination';
import { Tooltip } from '@mui/material';
import PerformaTableAccordion from './PerformaTableAccordion';
import PerformaTableAction from './PerformaTableAction';

const PerformaTable = ({ tableData, filters, loading, totalRows, body, fetchList, setRowsPerPage }) => {
  const handlePerformaVat = (row) => {
    var newVat = 0;
    if (isInvoiceType(row?.invoice_type) === 'Credit') {
      newVat =
        row?.credit_invoice_information?.vat_on_credit_receivable -
        row?.credit_invoice_information?.vat_exemption_credit_receivable;
    } else {
      newVat = row?.performa_invoice_information?.vat_on_insurance_receivable;
    }
    return { newVat };
  };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Performa',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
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
      name: 'Approval No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_number || '-',
      fixed: true,
    },
    {
      name: 'Company',
      sortable: false,
      omit: false,
      selector: (row) => {
        const insInfo = JSON.parse(
          row?.invoice_information?.insurance_info || row?.invoice_information?.credit_info || null
        );
        return insInfo?.name;
      },
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Doctor',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.name,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => isInvoiceType(row?.invoice_type),
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) =>
        isInvoiceType(row?.invoice_type) === 'Credit'
          ? row?.credit_invoice_information?.credit_receivable
          : row?.performa_invoice_information?.insurance_receivable,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'VAT',
      sortable: false,
      omit: false,
      selector: (row) => handlePerformaVat(row)?.newVat || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Action',
      cell: (row) => <PerformaTableAction row={row} />,
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ];

  const handlePageChange = useCallback((page) => {
    // console.log(page);
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(newPerPage, page);
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const ExpandedComponent = ({ data }) => <PerformaTableAccordion selectedItem={data} />;

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PerformaTable;
