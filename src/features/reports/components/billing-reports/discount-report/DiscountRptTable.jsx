import { Box, Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { t } from 'i18next';

const DiscountRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
  const tableColums = [
    {
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.invoice_date)) || '-',
    },
    {
      name: t('patient'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_information?.id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.patient_name || ''}` || '-'}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },

      selector: (row) => (
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_name || ''}` || '-'
      ),
    },
    {
      name: t('patient_id'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.patient_information?.country_information?.name} /> || '',
      selector: (row) => row?.patient_information?.country_information?.name || '-',
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioners?.map(item => item?.staff_information?.name).join(",")} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={row?.practitioners?.map(item => item?.staff_information?.name).join(",")}>
          <span>{row?.practitioners?.map(item => item?.staff_information?.name).join(",") || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: t('branch'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={buInfo(row)?.name} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={buInfo(row)?.name}>
          <span>{buInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: t('invoice_no'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.invoice_number ? row?.invoice_number : row?.performa_number || '-'),
    },
    {
      name: t('service_code'),
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: t('service_des'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.service_description_english} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: t('unit_price'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.unit_price) || 0,
    },
    {
      name: t('disc(%)'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount) || 0,
    },
    {
      name: t('disc_amt'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || 0,
    },
    {
      name: t('vat(%)'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || 0,
    },
    {
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.patient_vat_amount + row?.ins_credit_vat_amount) || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
    },
    {
      name: t('created_by'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.invoice_information?.created_by} /> || '',
      selector: (row) => row?.invoice_information?.created_by || '-',
    },
  ];

  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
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

export default DiscountRptTable;
