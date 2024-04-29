import { Box, Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

export const showDoctorString = (row) => {
  var dString = [];
  if (row?.doctor) {
    dString.push(row?.doctor);
  } else if (row?.receipt_invoice?.length > 0) {
    row?.receipt_invoice?.map((i) => {
      dString.push(i?.staff_information?.name);
    });
  } else if (row?.service_order?.length > 0) {
    row?.service_order?.map((i) => {
      dString.push(i?.staff_information?.name);
    });
  } else {
    dString = [];
  }
  return dString?.toString();
};

const CashCollectionRptTable = ({ tableData, filters, loading }) => {
  const navigate = useNavigate();
  //   const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const formatInvoiceOrServiceOrder = (items, prefix) => {
    return items
      .map((v, i, arr) => {
        const separator = i === 1 || i === arr.length - 1 ? '' : ', ';
        return `${prefix}-${v?.invoice_number || v?.order_number || '-'}${separator}`;
      })
      .join('');
  };

  const tableColums = [
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      // cell: (row) => (
      //   <CustomTableCell value={`${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`} />
      // ),
      selector: (row) => `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
      // selector: (row) => row?.first_name || '' + row?.middle_name || '' + row?.family_name || '',
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Section',
      sortable: false,
      omit: false,
      // selector: (row) => row?.receipt_type || '-',
      selector: (row) => {
        if (row.section === 'Invoice') {
          return formatInvoiceOrServiceOrder(row?.receipt_invoice, 'INV');
        } else {
          return formatInvoiceOrServiceOrder(row?.service_order, 'SO');
        }
      },
    },
    {
      name: 'Receipt No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_number || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.business_unit_name} />,
      selector: (row) => row?.business_unit_name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={showDoctorString(row)} />,
      //  <ShowDoctorString row={row} />,
      selector: (row) => row?.doctor || '-',
    },
    {
      name: 'Receipt Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_type || '-',
    },
    {
      name: 'Receipt Amount',
      sortable: false,
      omit: false,
      selector: (row) => {
        let amount = 0;
        row?.payment_method.map((v) => {
          amount += v.amount;
        });
        return amount || '-';
      },
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => {
        const method = row?.payment_method.map((v) => (v?.mode ? v?.mode : v?.payment_method)).join(', ');
        return method || '-';
      },
    },
    {
      name: 'Payment Reference Number',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.payment_method.map((v) => v.payment_transaction_id || '-').join(', ')} />
      ),
      selector: (row) => row?.payment_method.map((v) => v.payment_transaction_id || '-').join(', '),
    },
    {
      name: 'Create By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.created_by} />,
      selector: (row) => row?.created_by || '-',
    },
  ];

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

export default CashCollectionRptTable;
