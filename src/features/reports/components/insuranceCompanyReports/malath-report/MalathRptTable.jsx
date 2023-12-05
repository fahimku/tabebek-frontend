import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const MalathRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const patientInfo = (row) => row?.patient_information;
  const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'CLAIM NO.',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'MEMBER ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.member_id || '-',
    },
    {
      name: 'PAT. FILE NO.',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.patient_mrn || '-',
    },
    {
      name: 'FULL NAME',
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
      name: 'NATIONAL ID',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.iqama_id_no || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.country_name || '-',
    },
    {
      name: 'DOB',
      sortable: false,
      omit: false,
      selector: (row) =>
        new Date(patientInfo(row)?.date_of_birth).toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }) || '-',
    },
    {
      name: 'Mobile No.',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.phone || '-',
    },
    {
      name: 'Invoice no.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Invoice Date',
      sortable: false,
      omit: false,
      selector: (row) =>
        new Date(row?.invoice_date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }) || '-',
    },
    {
      name: 'PHY. NAME',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.practitioner_info || '-',
    },
    {
      name: 'PHY. Speciality',
      sortable: false,
      omit: false,
      selector: (row) => specialityInfo(row)?.specialityName || '-',
    },
    {
      name: 'Pre-Auth',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_no || '-',
    },
    {
      name: 'Clinical Data',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.chiefComplaint}>
          <span>{row?.chiefComplaint || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'ICD Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosiscode || '-',
    },
    // {
    //   name: 'ICD Codes',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.diagnosiscode || '-',
    // },
    {
      name: 'CLAIM TYPE',
      sortable: false,
      omit: false,
      selector: (row) => 'O',
    },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '',
    },
    {
      name: 'Service Desc.',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Service Date',
      sortable: false,
      omit: false,
      selector: (row) =>
        new Date(row?.invoice_date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }) || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Gross Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt) || 0,
    },
    {
      name: 'Discount Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || 0,
    },
    {
      name: 'Net After Discount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_after_discount) || 0,
    },
    {
      name: 'Deductible',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || 0,
    },
    {
      name: 'Net Payable Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_payable_amount) || 0,
    },
    {
      name: 'Vat(%)',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || '1',
    },
    {
      name: 'Patient Vat Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.patient_vat_amount) || 0,
    },
    {
      name: 'Net Vat Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_vat_amount) || 0,
    },
    // {
    //   name: 'Temperature',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.bloodpressure || '',
    // },
    // {
    //   name: 'Respiratory Rate',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.pulse || '',
    // },
    // {
    //   name: 'Blood Pressure',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.respiratoryrate || '',
    // },
    // {
    //   name: 'Height',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.weigh || '',
    // },
    // {
    //   name: 'Weight',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.commreport || '',
    // },
    // {
    //   name: 'RADIOLOGY REPORT',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.radiologyreport || '',
    // },
    // {
    //   name: 'Pluse',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.diagnosiscode || '-',
    // },
    {
      name: 'Policy Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.policy_information?.policy_holder_name}>
          <span>{row?.policy_information?.policy_holder_name || '-'}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'MediCode',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.performa_number || '-',
    // },
    // {
    //   name: 'Notes',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.service_code || '-',
    // },
    {
      name: 'Policy',
      sortable: false,
      omit: false,
      selector: (row) => row?.policy_information?.policy_number || '-',
    },
    // {
    //   name: 'Emr Ind',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => getFixedAmount(row?.unit_price) || '-',
    // },
    {
      name: 'Vat Indicator',
      sortable: false,
      omit: false,
      selector: (row) => '1',
    },
    // {
    //   name: 'Emergency arrival Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.toothno || '',
    // },
    // {
    //   name: 'Emergency Start Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.totservicedisc || '',
    // },
    // {
    //   name: 'Emergency Waiting Time',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || '-',
    // },
    // {
    //   name: 'Triage Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => getFixedAmount(row?.vat) || '-',
    // },
    // {
    //   name: 'Admission Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => getFixedAmount(row?.vat) || '-',
    // },
    // {
    //   name: 'Discharge Depositions Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labtestcode || '',
    // },
    // {
    //   name: 'Encouter type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labdesc || '',
    // },
    // {
    //   name: 'Care Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labtestdate || '',
    // },
    // {
    //   name: 'Care Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labcompcode || '',
    // },
    // {
    //   name: 'Triage Category Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labcompdesc || '',
    // },
    // {
    //   name: 'Emergency Deposition Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresult || '',
    // },
    // {
    //   name: 'SCFHS No.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultunit || '',
    // },
    // {
    //   name: 'Attachment Loc.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'PBM Duration',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'PBM Times',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'PBM Unit',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'PBM Per',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'PBM Unit Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'Service Event Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'ARDRG',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'Diagosis Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'Diagnosis Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'On set Condition Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
    // },
    // {
    //   name: 'ACHI Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultcomment || '',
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

export default MalathRptTable;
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
