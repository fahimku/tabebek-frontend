import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import { Box, Chip, IconButton, Stack, Tooltip } from '@mui/material';
import { customStyles } from '../invoice-blocks/invoice-table/InvoiceTable';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import CustomTablePagination from '../invoice-blocks/invoice-table/CustomTablePagination';
import CreditNoteTableAction from './CreditNoteTableAction';
import CreditNoteTableAccordion from './CreditNoteTableAccordion';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

export const companyType = (row) => {
  var newValue = '';
  var totalNet = 0;

  switch (row?.invoice_type) {
    case 'Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet = row?.performa_invoice_information?.net_insurance_receivable;
      break;
    case 'Credit':
      newValue = row?.credit_company_information?.name;
      totalNet = 0;
      break;
    case 'Cash Credit':
      newValue = row?.credit_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.net_amount + row?.credit_invoice_information?.net_credit_receivable
          : row?.cash_invoice_information?.net_amount;

      break;
    case 'Cash Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.net_amount + row?.performa_invoice_information?.net_insurance_receivable
          : row?.cash_invoice_information?.net_amount;

      break;
    case 'Credit Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.performa_invoice_information?.net_insurance_receivable +
            row?.credit_invoice_information?.net_credit_receivable
          : row?.performa_invoice_information?.net_insurance_receivable;

      break;
    default:
      newValue = row?.coinsurance_by_information?.id ? row?.coinsurance_by_information?.name : 'Cash';
      totalNet = row?.cash_invoice_information?.net_amount;
  }
  return { newValue, totalNet };
};

const creditNoteStatus = (status) => (
  <Stack
    direction="row"
    spacing={1}
    sx={{
      '.MuiChip-root': {
        color: status === 'Approved' ? 'rgb(17, 141, 87)' : 'rgb(99, 115, 129)',
        backgroundColor: status === 'Approved' ? 'rgba(34, 197, 94, 0.16)' : 'rgba(145, 158, 171, 0.16)',
        fontWeight: 600,
        borderRadius: '5px',
        height: '25px',
        '.MuiChip-label': {
          paddingLeft: '7px',
          paddingRight: '7px',
        },
      },
    }}
  >
    <Chip label={status} />
  </Stack>
);

const CreditNoteListTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  fetchList,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_credit_note_draft } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleEdit = (row) => {
    if (row?.credit_note_status !== 'Approved' && billing_credit_note_draft?.edit) {
      navigate(`/billing/credit-note/update-credit-note/${row?.id}`);
    }
    if (row?.credit_note_status === 'Approved' && billing_credit_note_draft?.view) {
      navigate(`/billing/credit-note/update-credit-note/${row?.id}`, {
        state: {
          isInvoiceCreditNote: false,
          isView: true,
          invId: row?.id,
        },
      });
    }
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {`Note - ${row?.credit_number ? row?.credit_number : row?.draft_number || ''}`}
          </Box>
        );
      },
      selector: (row) => `Note - ${row?.credit_number ? row?.credit_number : row?.draft_number || ''}`,
    },
    {
      name: 'Invoice',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => `INV - ${row?.invoice_information?.invoice_number}` || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''}  ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <Box>
            {`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          </Box>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={companyType(row)?.newValue || ''}>
          <span>{companyType(row)?.newValue || ''}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.actual_type || '-',
      fixed: true,
    },
    {
      name: 'Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(companyType(row)?.totalNet) || 0,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => creditNoteStatus(row?.credit_note_status) || '',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      sortable: false,
      omit: false,
      cell: (row) => <CreditNoteTableAction row={row} fetchList={fetchList} />,
      style: {
        minWidth: '0 !important',
      },
    },
  ];

  const ExpandedComponent = ({ data }) => <CreditNoteTableAccordion selectedItem={data} />;

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Invoice', 'Date', 'Patient', 'Customer', 'Bill Type', 'Status']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CreditNoteListTable;

{
  /* <Tooltip
placement="left"
enterDelay={500}
leaveDelay={200}
title={
  row?.credit_note_status !== 'Approved' && billing_credit_note_draft?.edit
    ? ''
    : "You don't have permission"
}
>

</Tooltip> */
}
