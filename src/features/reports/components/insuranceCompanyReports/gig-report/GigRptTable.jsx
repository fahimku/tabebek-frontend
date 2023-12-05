import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const GigRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const patientInfo = (row) => row?.patient_information;
  const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'National/Iqama Number',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.iqama_id_no || '-',
    },
    {
      name: 'POLICY NO.',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
    },
    {
      name: 'POLICY HOLDER',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={policyInfo(row)?.policy_holder_name}>
          <span>{policyInfo(row)?.policy_holder_name}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Insured Code',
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
          <span>{`${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.gender,
    },
    {
      name: 'Date of Birth',
      sortable: false,
      omit: false,
      selector: (row) => new Date(patientInfo(row)?.date_of_birth).toLocaleDateString('en-GB'),
    },
    // {
    //   name: 'Hospital Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'Claim Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString('en-GB'),
    },
    {
      name: 'Approval Reference # (Only approved services)',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_no,
    },
    {
      name: 'Symptoms',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.chiefComplaint}>
          <span>{row?.chiefComplaint}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Admission diagnosis',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosiscode,
    },
    // {
    //   name: 'Principal diagnosis',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    // {
    //   name: 'Additional diagnoses',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'DETAILS OF THE ICD',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.diagnosisdesc}>
          <span>{row?.diagnosisdesc}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'First Incident Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'Date of diagnoses',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString('en-GB'),
    },
    {
      name: 'Type of treatment',
      sortable: false,
      omit: false,
      selector: (row) => 'Out Patient',
    },
    // {
    //   name: 'Admission type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    // {
    //   name: 'AR DRG',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'DOCTOR INFO',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.practitioner_info,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={specialityInfo(row)?.specialityName}>
          <span>{specialityInfo(row)?.specialityName}</span>
        </Tooltip>
      ),
    },
    {
      name: 'LIC. NO.',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.license_no,
    },
    {
      name: 'Treating Doctor ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.national_id,
    },
    {
      name: 'Referral',
      sortable: false,
      omit: false,
      // selector: (row) => (row?.referred_by ? 'Yes' : 'No'),
      selector: (row) => 'No',
    },
    {
      name: 'Service Date',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date).toLocaleDateString('en-GB'),
    },
    // {
    //   name: 'Principal procedure',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    // {
    //   name: 'Additional procedures',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code,
    },
    {
      name: 'Service description',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'Days Supply',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'QTY',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Gross Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt),
    },
    {
      name: 'Discount %',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount),
    },
    {
      name: 'Discounts Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount),
    },
    {
      name: 'Deductibles Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount),
    },
    {
      name: 'VAT %',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat),
    },
    {
      name: 'Net amount Including VAT',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount_including_vat),
    },
    // {
    //   name: 'Second procedure Discount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'Pt.File Number',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.patient_mrn,
    },
    {
      name: 'Bill No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number,
    },
    // {
    //   name: 'Tooth Number',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
    // {
    //   name: 'Inpatient Start Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
    // {
    //   name: 'Inpatient End Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
    // {
    //   name: 'Discharge disposition',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
    // {
    //   name: 'Emergency department disposition',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
    // {
    //   name: 'Condition Onset Flag',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
    // {
    //   name: 'Claim Submission Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.approval_information,
    // },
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

export default GigRptTable;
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
