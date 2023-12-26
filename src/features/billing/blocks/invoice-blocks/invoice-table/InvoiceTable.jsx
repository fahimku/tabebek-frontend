import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import StatusChip from './StatusChip';
import CustomTablePagination from './CustomTablePagination';
import { Box, LinearProgress, Tooltip } from '@mui/material';
import InvoiceTableAction from './InvoiceTableAction';
import InvoiceDetailView from '../InvoiceDetailView';

export const checkInvoiceType = (row) => {
  const type = row?.invoice_type;
  const status = row?.invoice_status;
  switch (type) {
    case 'Cash':
      return 'Cash';
    case 'Insurance':
      return 'Insurance';
    case 'Credit':
      return 'Credit';
    case 'Cash Insurance':
      if (status === 'Draft') return 'Insurance';
      else return 'Cash';
    case 'Cash Credit':
      if (status === 'Draft') return 'Credit';
      else return 'Cash';
    case 'Credit Insurance':
      return 'Insurance';
  }
};

export const LinearIndeterminate = () => {
  return (
    <Box
      sx={{
        width: '100%',
        '& > * + *': {
          marginTop: '10px',
        },
      }}
    >
      <LinearProgress />
    </Box>
  );
};

const insuranceValue = (row) => {
  var newValue = '';
  var totalNet = 0;
  var totalDue = 0;

  switch (row?.invoice_type) {
    case 'Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet = row?.performa_invoice_information?.net_insurance_receivable;
      totalDue = row?.performa_invoice_information?.net_insurance_receivable;
      break;
    case 'Credit':
      newValue = row?.credit_company_information?.name;
      totalNet = row?.credit_invoice_information?.net_credit_receivable;
      totalDue = row?.credit_invoice_information?.net_credit_receivable;
      break;
    case 'Cash Credit':
      newValue = row?.credit_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.net_amount + row?.credit_invoice_information?.net_credit_receivable
          : row?.cash_invoice_information?.net_amount;
      totalDue =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.pending_amount + row?.credit_invoice_information?.net_credit_receivable
          : row?.cash_invoice_information?.pending_amount;
      break;
    case 'Cash Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.net_amount + row?.performa_invoice_information?.net_insurance_receivable
          : row?.cash_invoice_information?.net_amount;
      totalDue =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.pending_amount + row?.performa_invoice_information?.net_insurance_receivable
          : row?.cash_invoice_information?.pending_amount;
      break;
    case 'Credit Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.performa_invoice_information?.net_insurance_receivable +
            row?.credit_invoice_information?.net_credit_receivable
          : row?.performa_invoice_information?.net_insurance_receivable;
      totalDue =
        row?.invoice_status === 'Draft'
          ? row?.performa_invoice_information?.net_insurance_receivable +
            row?.credit_invoice_information?.net_credit_receivable
          : row?.performa_invoice_information?.net_insurance_receivable;
      break;
    default:
      newValue = row?.coinsurance_by_information?.id ? row?.coinsurance_by_information?.name : 'Cash';
      totalNet = row?.cash_invoice_information?.net_amount;
      totalDue = row?.cash_invoice_information?.pending_amount;
  }
  return { newValue, totalNet, totalDue };
};

const InvoiceTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },
    {
      name: 'Invoice',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => (row?.invoice_status === 'Approved' ? row?.invoice_number : row?.draft_number || '-'),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>{`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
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
          <span>{`${row?.staff_information?.name || '-'} `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={`${insuranceValue(row)?.newValue || ''} `}>
          <span>{`${insuranceValue(row)?.newValue || ''} `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => checkInvoiceType(row),
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => getFixedAmount(insuranceValue(row)?.totalNet) || 0,
    },
    {
      name: 'Receipt Amt.',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => getFixedAmount(row?.cash_invoice_information?.receipt_amount) || 0,
    },
    {
      name: 'Due Amt.',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) =>
        row?.invoice_status === 'Approved'
          ? getFixedAmount(row?.cash_invoice_information?.pending_amount)
          : getFixedAmount(insuranceValue(row)?.totalDue) || 0,
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => <StatusChip row={row} />,
      selector: (row) => row?.invoice_status,
    },
    {
      name: 'Action',
      cell: (row) => <InvoiceTableAction size="small" row={row} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <InvoiceDetailView selectedItem={data} isStatus={false} />;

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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default InvoiceTable;

export const customStyles = {
  header: {
    style: {
      display: 'block',
      overflow: 'scroll',
      paddingLeft: '0 !important',
      paddingRight: '0 !important',
      paddingBottom: '10px !important',
    },
  },
  headRow: {
    style: {
      borderTopStyle: 'solid',
      borderTopWidth: '0px',
      borderColor: '#fff',
      backgroundColor: '#F4F6F8',
      color: '#000',
      minHeight: '52px',
      borderRadius: '10px 10px 0 0',
      fontWeight: '600',
      fontSize: '14px',
    },
    denseStyle: {
      minHeight: '32px',
    },
  },
  ctbQuB: {
    borderRadius: '5px',
  },
};
// {
//   header: {
//     style: {
//       display: 'block',
//       overflow: 'scroll',
//       paddingLeft: '0 !important',
//       paddingRight: '0 !important',
//       paddingBottom: '10px !important',
//     },
//   },
//   headRow: {
//     style: {
//       borderTopStyle: 'solid',
//       borderTopWidth: '0px',
//       borderColor: '#fff',
//       backgroundColor: '#F4F6F8',
//       color: '#000',
//       minHeight: '52px',
//       borderRadius: '10px 10px 0 0',
//     },
//   },
// };

// cell: (row) => (
//   <Box
//     sx={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//     }}
//   >
//     {row?.invoice_status !== 'Draft' && isEdit ? (
//       <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
//         <CashPrint invoice={printAbleInvoice} />
//       </InvoiceToolbar>
//     ) : (
//       <InvoiceToolbar handleOpen={() => handleDraftPreview(row?.id)}>
//         <DraftPrint invoice={printAbleInvoice} />
//       </InvoiceToolbar>
//     )}
//     <Box>
//       {row?.invoice_status !== 'Approved' && invoice_print ? (
//         <IconButton
//           onClick={() => {
//             var move =
//               row?.invoice_type === 'Cash'
//                 ? `/invoice/update-cash-invoice/${row?.id}`
//                 : row?.invoice_type === 'Insurance'
//                 ? `/invoice/update-insurance-invoice/${row?.id}`
//                 : row?.invoice_type === 'Credit'
//                 ? `/invoice/update-credit-invoice/${row?.id}`
//                 : row?.invoice_type === 'Cash Insurance'
//                 ? `/invoice/update-insurance-invoice/${row?.id}`
//                 : row?.invoice_type === 'Cash Credit'
//                 ? `/invoice/update-credit-invoice/${row?.id}`
//                 : `/invoice/update-insurance-invoice/${row?.id}`;
//             navigate(move);
//           }}
//           sx={{
//             ':hover': {
//               color: (t) => t.palette.primary.main,
//             },
//           }}
//         >
//           <BorderColorIcon />
//         </IconButton>
//       ) : (
//         ''
//       )}
//     </Box>
//   </Box>
// ),
