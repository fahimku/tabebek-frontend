import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const BupaRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const patientInfo = (row) => row?.patient_information;
  const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'Claim Seq No.',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Membership No.',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
    },
    {
      name: 'Patient File No.',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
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
      name: 'Patient ID',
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
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Invoice Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.invoice_date)) || '-',
    },
    {
      name: 'Specialist / Doctor Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.practitioner_info || '-',
    },
    {
      name: 'SPECIALTY',
      sortable: false,
      omit: false,
      selector: (row) => specialityInfo(row)?.specialityName || '-',
    },
    {
      name: 'PREAUTH',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_no || '-',
    },
    {
      name: 'Clinical Data',
      sortable: false,
      omit: false,
      width: '6%',
      selector: (row) => (
        <Tooltip placement="left" title={row?.chiefComplaint || ''}>
          <span>{row?.chiefComplaint || ''}</span>
        </Tooltip>
      ),
    },
    {
      name: 'ICD10 Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosiscode || '-',
    },
    // {
    //   name: 'ICD10 Code1',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '',
    // },
    {
      name: 'Claim Type',
      sortable: false,
      omit: false,
      selector: (_) => 'O',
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
        <Tooltip placement="left" title={row?.service_description_english || ''}>
          <span>{row?.service_description_english || ''}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'Tooth No.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.phycategory || '-',
    // },
    {
      name: 'Service Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.invoice_date)) || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Gross Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt) || '-',
    },
    {
      name: 'Discount',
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
      name: 'Net Payable Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_payable_amount) || 0,
    },
    {
      name: 'Vat Percentage',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || '',
    },
    {
      name: 'Patient Vat Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.patient_vat_amount) || 0,
    },
    {
      name: 'Net Vat Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_vat_amount) || 0,
    },
    // {
    //   name: 'Temperature',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.roomno || '-',
    // },
    // {
    //   name: 'Respiratory rate',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.bedno || '-',
    // },
    // {
    //   name: 'Blood pressure',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.height || '-',
    // },
    // {
    //   name: 'Height',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.mainsymptom || '-',
    // },
    // {
    //   name: 'Weight',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.significantsign || '-',
    // },
    // {
    //   name: 'Pulse',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.othercond || '-',
    // },
    {
      name: 'Policy Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={policyInfo(row)?.policy_holder_name || ''}>
          <span>{policyInfo(row)?.policy_holder_name || ''}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'Med iCode',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.unitofillnessduration || '-',
    // },
    // {
    //   name: 'Notes',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.temperature || '-',
    // },
    {
      name: 'Policy',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
    },
    // {
    //   name: 'Refer Ind',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.pulse || '-',
    // },
    // {
    //   name: 'Emr Ind',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.respiratoryrate || '-',
    // },
    {
      name: 'Vat Indicator',
      sortable: false,
      omit: false,
      selector: (row) => row?.weigh || '1',
    },
    // {
    //   name: 'Id No.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.commreport || '-',
    // },
    // {
    //   name: 'Emergency Arrival Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.radiologyreport || '-',
    // },
    // {
    //   name: 'Emergency Start Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.diagnosiscode || '-',
    // },
    // {
    //   name: 'Emergency Waiting Time',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.diagnosisdesc || '-',
    // },
    // {
    //   name: 'Tri. age Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.invoice_number || '-',
    // },
    // {
    //   name: 'Admission Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.service_code || '-',
    // },
    // {
    //   name: 'Discharge Depositions Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.service_date || '-',
    // },
    // {
    //   name: 'Enconuter Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.service_description_english || '-',
    // },
    // {
    //   name: 'Care Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.unit_price || '-',
    // },
    // {
    //   name: 'Tri. age Category Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.unitservicetype || '-',
    // },
    // {
    //   name: 'SCFHS Number',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.quantity || '-',
    // },
    // {
    //   name: 'Attachment Location',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.toothno || '-',
    // },
    // {
    //   name: 'PBM Duration',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.totservicedisc || '-',
    // },
    // {
    //   name: 'PBM Times',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.totservicepatshare || '-',
    // },
    // {
    //   name: 'PBM Unit',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.totservicenetvatrate || '-',
    // },
    // {
    //   name: 'PBM Per',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.totservicepatsharevatrate || '-',
    // },
    // {
    //   name: 'PBM Unit Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labtestcode || '-',
    // },
    // {
    //   name: 'Service Event Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labdesc || '-',
    // },
    // {
    //   name: 'ARDRG',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labtestdate || '-',
    // },
    // {
    //   name: 'Diagnosis Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labcompcode || '-',
    // },
    // {
    //   name: 'Diagnosis Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labcompdesc || '-',
    // },
    // {
    //   name: 'Onset Condition Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresult || '-',
    // },
    // {
    //   name: 'ACHI Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.labresultunit || '-',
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

export default BupaRptTable;
