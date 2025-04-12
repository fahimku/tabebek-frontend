import React from 'react'
import DataTable from 'react-data-table-component'
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { handleSOReset } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

import { useNavigate } from 'react-router-dom';
import { Box, Tooltip } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import moment from 'moment';
const ExternalReferralsReportTable = ({ tableData, loading }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  console.log({ tableData })
  const handleMoveToSO = (row) => {
    dispatch(handleSOReset());
    navigate(`/billing/view-service-order/${row?.service_order_id}`, {
      state: {
        isView: true,
        id: row?.service_order_id,
        status: '',
      },
    });
  };
  const handleMoveToInv = (row) => {
    navigate(`/billing/invoices/view-invoice/${row?.brach_invoice_id}`, {
      state: {
        isView: true,
      },
    });
  };
  const tableColumns = [
    {
      name: "SN.",
      sortable: false,
      omit: false,
      selector: (_, index) => `${index + 1}`
    },
    {
      name: "Referral Name",
      sortable: false,
      omit: false,
      selector: row => `${row?.referral_name}`, width: "12rem"
    },
    {
      name: "Business Unit",
      sortable: false,
      omit: false,
      selector: row => row?.business_unit_name
    },
    {
      name: "Patient Mrn",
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
            {` ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
      width: "12rem"
    },
    {
      name: "Patient Name",
      sortable: false,
      omit: false,
      selector: row => `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`
    },
    {
      name: "National ID",
      sortable: false,
      omit: false,
      selector: row => row?.patient_information?.iqama_id_no
    },
    {
      name: "Nationality",
      sortable: false,
      omit: false,
      selector: row => row?.patient_information?.country_information?.name
    },
    {
      name: "Order Number ",
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleMoveToSO(row)}>
            {`Order - ${row?.order_number}`}
          </Box>
        );
      },
      selector: (row) => row?.order_number || '-',
    },
    {
      name: "Invoice Number",
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleMoveToInv(row)}>
            {`INV - ${row?.invoice_number}`}
          </Box>
        );
      },
      selector: (row) => row?.invoice_number || '-',
    },
    {
      name: "Invoice Date",
      sortable: false,
      omit: false,
      selector: row => row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : ''
    },
    {
      name: 'Service Name',
      sortable: false,
      omit: false,
      selector: row => row?.service_description_english
    },
    {
      name: "Price ",
      sortable: false,
      omit: false,
      selector: row => row?.price
    },
    {
      name: "Quantity ",
      sortable: false,
      omit: false,
      selector: row => row?.quantity
    },
    {
      name: "Gross Amount",
      sortable: false,
      omit: false,
      selector: row => row?.gross_amt
    },
    {
      name: "Discount Amount ",
      sortable: false,
      omit: false,
      selector: row => row?.discount_amount
    },
    {
      name: "Net Amount",
      sortable: false,
      omit: false,
      selector: row => row?.net_amount
    },
    {
      name: "Commission ",
      sortable: false,
      omit: false,
      selector: row => `${row?.commission} (${row?.commission_type})`
    },
    {
      name: "Amount",
      sortable: false,
      omit: false,
      selector: row => row?.amount
    }
  ]
  return (
    <DataTable
      columns={tableColumns}
      loading={loading}
      data={tableData}
      pagination
      paginationPerPage={10}
      paginationRowsPerPageOptions={[10, 25, 50, 100]}
      paginationComponent={CustomTablePagination}
      customStyles={customStyles}
      highlightOnHover
      pointerOnHover
      responsive
    />
  )
}

export default ExternalReferralsReportTable