import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { ageCalculator, getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const MedfulfRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  // const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'PROVIDER ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.provider_id || '-',
    },
    {
      name: 'PAYER ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.payer_id || '-',
    },
    {
      name: 'PROV. CLAIM NO.',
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
      name: 'NATIONAL ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: 'POLICY NO.',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
    },
    {
      name: 'FULL NAME',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`}
        >
          <span>{`${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'PAT. FILE NO.',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.patient_mrn || '-',
    },
    {
      name: 'MEMBER AGE',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.patient_information?.date_of_birth
          ? ageCalculator(row?.patient_information?.date_of_birth)?.age?.years
          : '-',
    },
    {
      name: 'UNIT AGE',
      sortable: false,
      omit: false,
      selector: (row) => 'Year' || '-',
    },
    {
      name: 'GENDER',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.gender?.charAt(0) || '-',
    },
    {
      name: 'NATIONALITY',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.shortname || '-',
    },
    {
      name: 'PHY. ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.national_id || '-',
    },
    {
      name: 'PHY. NAME',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.practitioner_info || '-',
    },
    {
      name: 'PHY. CATEGORY',
      sortable: false,
      omit: false,
      selector: (row) => row?.phycategory || 'SPECIALIST',
    },
    {
      name: 'DEPT. CODE',
      sortable: false,
      omit: false,
      selector: (row) => row?.deptcode || '69',
    },
    {
      name: 'VISIT TYPE',
      sortable: false,
      omit: false,
      selector: (row) => row?.visitType || 'NEW',
    },
    {
      name: 'CLAIM DATE',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
    },
    {
      name: 'CLAIM TYPE',
      sortable: false,
      omit: false,
      selector: (row) => row?.claim_type || 'OUTPATIENT',
    },
    // {
    //   name: 'ELIGREF NO.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.eligrerno || '',
    // },
    {
      name: 'APPREF NO.',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_no || '-',
    },
    // {
    //   name: 'ADMISSION DATE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.admissiondate || '',
    // },
    // {
    //   name: 'DISCHARGE DATE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.dischargedate || '',
    // },
    // {
    //   name: 'LENGTH OF STAY',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.lengthofstay || '',
    // },
    // {
    //   name: 'UNIT OF STAY',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.unitofstay || '',
    // },
    // {
    //   name: 'ROOM NO.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.roomno || '',
    // },
    // {
    //   name: 'BED NO.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.bedno || '',
    // },
    // {
    //   name: 'HEIGHT',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.height || '',
    // },
    {
      name: 'MAIN SYMPTOM',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.chiefComplaint}>
          <span>{row?.chiefComplaint || '-'}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'SIGNIFICANT SIGN',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.significantsign || '',
    // },
    // {
    //   name: 'OTHER COND.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.othercond || '',
    // },
    {
      name: 'DURATION OF ILLNESS',
      sortable: false,
      omit: false,
      selector: (row) => row?.durationofillness || '1',
    },
    {
      name: 'UNIT OF ILLNESS DURATION',
      sortable: false,
      omit: false,
      selector: (row) => row?.unitofillnessduration || 'DAY',
    },
    {
      name: 'TEMPERATURE',
      sortable: false,
      omit: false,
      selector: (row) => row?.temperature || '36',
    },
    // {
    //   name: 'BLOOD PRESSURE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.bloodpressure || '',
    // },
    // {
    //   name: 'PULSE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.pulse || '',
    // },
    // {
    //   name: 'RESPIRATORY RATE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.respiratoryrate || '',
    // },
    // {
    //   name: 'WEIGH',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.weigh || '',
    // },
    // {
    //   name: 'COMM. REPORT',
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
    {
      name: 'DIAGNOSIS CODE',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosiscode || '-',
    },
    {
      name: 'DIAGNOSIS DESC',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.diagnosisdesc}>
          <span>{row?.diagnosisdesc || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'INVOICE NO.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'SERVICE  CODE',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'SERVICE DATE',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
    },
    {
      name: 'SERVICE DESC',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'UNIT SERVICE PRICE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.unit_price) || '-',
    },
    {
      name: 'UNIT SERVICE TYPE',
      sortable: false,
      omit: false,
      selector: (row) => row?.unitservicetype || 'N/A',
    },
    {
      name: 'QTY',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    // {
    //   name: 'TOOTH NO.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.toothno || '',
    // },
    // {
    //   name: 'TOT. SERVICE. DISC.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.totservicedisc || '',
    // },
    {
      name: 'TOT. SERVICE PAT. SHARE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || 0,
    },
    {
      name: 'TOT. SERVICE NET VAT RATE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || 0,
    },
    {
      name: 'TOT. SERVICE PAT. SHARE VAT RATE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || 0,
    },
    // {
    //   name: 'LAB. TEST CODE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labtestcode || '',
    // },
    // {
    //   name: 'LAB. DESC',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labdesc || '',
    // },
    // {
    //   name: 'LAB. TEST DATE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labtestdate || '',
    // },
    // {
    //   name: 'LAB. COMP. CODE',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labcompcode || '',
    // },
    // {
    //   name: 'LAB. COMP. DESC.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labcompdesc || '',
    // },
    // {
    //   name: 'LAB. RESULT',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresult || '',
    // },
    // {
    //   name: 'LAB. RESULT UNIT',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultunit || '',
    // },
    // {
    //   name: 'LAB. RESULT COMMENT',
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

export default MedfulfRptTable;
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
