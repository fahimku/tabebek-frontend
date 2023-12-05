import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const NextCareHealthRptTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  endDate,
}) => {
  const patientInfo = (row) => row?.patient_information;
  const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'Batch Ref.',
      sortable: false,
      omit: false,
      selector: (row) => `CW-${getDateFormate(endDate).split('-')[1]}${getDateFormate(endDate).split('-')[2]}` || '-',
    },
    {
      name: 'Claim Ref',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_no || '-',
    },
    {
      name: 'No. Of Claims',
      sortable: false,
      omit: false,
      selector: (row, index) => index + 1 || '-',
    },
    {
      name: 'Invoice No',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '',
    },
    {
      name: 'Policy No',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
    },
    {
      name: 'Payer Code',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={insuranceInfo(row)?.name}>
          <span>{insuranceInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Consult Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString() || '-',
    },
    {
      name: 'Admin Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString() || '-',
    },
    {
      name: 'Disch Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString() || '-',
    },
    {
      name: 'Fob',
      sortable: false,
      omit: false,
      selector: (row) => 'OutPatient',
    },
    {
      name: 'Cause',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.chiefComplaint}>
          <span>{row?.chiefComplaint || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Currency',
      sortable: false,
      omit: false,
      selector: (row) => 'SAR',
    },
    {
      name: 'Diag Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosiscode || '-',
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => 'PRIMARY',
    },
    {
      name: 'OnSet Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString() || '-',
    },
    {
      name: 'Service Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString() || '-',
    },
    {
      name: 'Item Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_description_english || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Line Gross',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt) || '-',
    },
    {
      name: 'Line Disc',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || '-',
    },
    {
      name: 'Line Patient Share',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || '-',
    },
    {
      name: 'Billed Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_credit_insurance_amount) || '-',
    },
    {
      name: 'FileNo',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.patient_mrn || '-',
    },
    {
      name: 'Iqama Number',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.iqama_id_no || '-',
    },
    {
      name: 'Patient VAT Share',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.patient_vat_amount) || '-',
    },
    {
      name: 'VAT Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_vat_amount) || '-',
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
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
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

export default NextCareHealthRptTable;
// "calculation_Info": {
//   "gross_amount": 94626,
//   "discount_amount": 0,
//   "net_before_vat": 94626,
//   "patient_share": 10610.5,
//   "patient_vat": 1591.5199999999998,
//   "patient_vat_exemption": 1059.92,
//   "net_patient_share": 11142.1,
//   "insurance_receivable": 84015.49999999999,
//   "vat_on_insurance_receivable": 12601.79000000002,
//   "net_insurance_receivable": 96617.76999999996
// },
