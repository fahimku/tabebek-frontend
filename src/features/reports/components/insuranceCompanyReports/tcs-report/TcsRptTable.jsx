import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const TcsRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const patientInfo = (row) => row?.patient_information;
  const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);
  const businessUnitInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);

  const calcVatAmt = (row) => {
    var deductInsAmt = parseFloat(row?.deductible_credit_insurance_amount) || 0;
    var varAmt = 0;
    if (deductInsAmt > 0) {
      varAmt = (deductInsAmt / 100) * row?.vat;
    } else {
      var afterDiscountAmt = row?.gross_amt - row?.discount_amount - row?.deductible_co_insurance_amount;
      var insVatAmt = (afterDiscountAmt / 100) * row?.vat;
      deductInsAmt = afterDiscountAmt;
      varAmt = insVatAmt;
    }
    return {
      varAmt,
      deductInsAmt,
    };
  };

  const tableColums = [
    {
      name: 'Unique Claim Reference',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.approval_information?.approval_no}>
          <span>{row?.approval_information?.approval_no || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Invoice Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.invoice_date)?.toLocaleDateString('en-GB') || '-',
    },
    {
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={insuranceInfo(row)?.name}>
          <span>{insuranceInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'Insurance Company Batch',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => insuranceInfo(row)?.tax_number || '',
    // },
    {
      name: 'POLICY NAME',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={policyInfo(row)?.policy_holder_name}>
          <span>{policyInfo(row)?.policy_holder_name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'POLICY NO.',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={policyInfo(row)?.policy_number}>
          <span>{policyInfo(row)?.policy_number || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Relation No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.member_id || '-',
    },
    {
      name: 'Insured Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.family_name || ''}`}
        >
          <span>{`${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.family_name || ''}` || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Iqama or Hafinza No.',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={patientInfo(row)?.iqama_id_no}>
          <span>{patientInfo(row)?.iqama_id_no || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Admission Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString('en-GB') || '-',
    },
    {
      name: 'Discharge Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString('en-GB') || '-',
    },
    {
      name: 'Medical Record No.',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.patient_mrn || '-',
    },
    {
      name: 'Dept/Secion',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={businessUnitInfo(row)?.name}>
          <span>{businessUnitInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Admission Type',
      sortable: false,
      omit: false,
      selector: (row) => 'Out Patient',
    },
    {
      name: 'Doctor Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.national_id || 'SPECIALIST',
    },
    {
      name: 'Specialist / Doctor Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.invoice_information?.practitioner_info}>
          <span>{row?.invoice_information?.practitioner_info || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Doctor Speciality',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={specialityInfo(row)?.specialityName}>
          <span>{specialityInfo(row)?.specialityName || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Diagnosis Code (ICD10 or ICD9)',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosiscode || '-',
    },
    {
      name: 'Diagnosis Description',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.diagnosisdesc}>
          <span>{row?.diagnosisdesc || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Service Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.invoice_date)?.toLocaleDateString('en-GB') || '-',
    },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'Service Description',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Quantity',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Gross Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt) || 0,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || 0,
    },
    {
      name: 'Deductible Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || 0,
    },
    {
      name: 'Net Requested',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcVatAmt(row)?.deductInsAmt) || 0,
    },
    {
      name: 'VAT Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcVatAmt(row)?.varAmt) || 0,
    },
    {
      name: 'Issue Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString('en-GB') || '-',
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

export default TcsRptTable;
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
