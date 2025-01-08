import { Settings } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const BupaRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, rowsPerPage }) => {
  const navigate = useNavigate();
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const patientInfo = (row) => row?.patient_information;
  const insuranceInfo = (row) => {
    console.log(row);
    const info = row?.invoice_information?.insurance_info;
    return info ? JSON.parse(info) : null;
  };

  const policyInfo = (row) => {
    const info = row?.invoice_information?.policy_info;
    return info ? JSON.parse(info) : null;
  };

  const formatDatePuba = (originalDate) => {
    const date = new Date(originalDate);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();

    return `${month}/${day}/${year}`;
  };

  const tableColums = [
    {
      name: 'Claim Seq No.',
      sortable: false,
      omit: false,
      selector: (row, index) => {
        //! Manage
        const currentPage = 1;
        const rowNumber = (currentPage - 1) * rowsPerPage + index + 1;
        return rowNumber || '-';
      },
      width: '8rem',
    },
    {
      name: 'Membership No.',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
      width: '9rem',
    },
    {
      name: 'Patient File No.',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.patient_mrn || '-',
      width: '9rem',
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
              navigate(`/patient/update/${row?.patient_information?.id}`);
            }}
          >
            {`${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.middle_name || ''} ${patientInfo(row)?.family_name || ''}`}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) =>
        `${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.middle_name} ${patientInfo(row)?.family_name || ''}`,
      width: '9rem',
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.iqama_id_no || '-',
      width: '8rem',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => patientInfo(row)?.country_information?.name || '-',
      width: '8rem',
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
      width: '8rem',
    },
    {
      name: 'Invoice Date', // !formate
      sortable: false,
      omit: false,
      selector: (row) => formatDatePuba(row?.invoice_date) || '-',
      width: '8rem',
    },
    {
      name: 'Specialist / Doctor Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.practitioners[0]?.staff_information?.name || '-',
      width: '13rem',
    },
    {
      name: 'SPECIALTY', //! wrong
      sortable: false,
      omit: false,
      selector: (row) => {
        const spInfo = JSON.parse(row?.invoice_information.speciality_info || null);
        return <CustomTableCell value={spInfo?.specialityName || '-'} />;
      },
      width: '7rem',
    },
    {
      name: 'PREAUTH',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_number || '-',
    },
    {
      name: 'Clinical Data',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.chief_complaints[0]?.chief_complaint || ''}>
          <span>{row?.chief_complaints[0]?.chief_complaint || ''}</span>
        </Tooltip>
      ),
      width: '12rem',
    },
    {
      name: 'ICD10 Code', //! all
      sortable: false,
      omit: false,
      selector: (row) => {
        const diagnosisCodes = row?.global_diagnosis?.map((diagnosis) => diagnosis?.icd_code).filter(Boolean);
        const diagnosisCodeString = diagnosisCodes.join(', ') || '-';

        return (
          <Tooltip placement="bottom" title={diagnosisCodeString || '-'}>
            <span>{diagnosisCodeString}</span>
          </Tooltip>
        );
      },
      width: '8rem',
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
      width: '7rem',
    },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
      width: '8rem',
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
      width: '10rem',
    },
    // {
    //   name: 'Tooth No.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.phycategory || '-',
    // },
    {
      name: 'Service Date', //fomate m/d/Y
      sortable: false,
      omit: false,
      selector: (row) => formatDatePuba(row?.invoice_date) || '-',
      width: '8rem',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
      width: '2rem',
    },
    {
      name: 'Gross Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt) || '-',
      width: '8rem',
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || 0,
    },
    {
      name: 'Net After Discount',
      //! $detail->net_after_discount = $detail->gross_amt - $detail->discount_amount;
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt - row?.discount_amount) || 0,
      width: '10rem',
    },
    {
      name: 'Deductible',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || 0,
      width: '8rem',
    },
    {
      name: 'Net Payable Amount',
      // $detail->net_payable_amount = ($detail->gross_amt - $detail->discount_amount) - $detail->deductible_co_insurance_amount;
      sortable: false,
      omit: false,
      selector: (row) =>
        getFixedAmount(row?.gross_amt - row?.discount_amount - row?.deductible_co_insurance_amount) || 0,
      width: '11rem',
    },
    {
      name: 'Vat Percentage',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || '',
      width: '9rem',
    },
    {
      name: 'Patient Vat Amount',
      // $detail->patient_vat_amount = 0;
      //               if (!empty($detail->deductible_co_insurance_amount)) {
      //                   $patientVatAmount = ($detail->deductible_co_insurance_amount / 100) * $detail->vat;
      //                   $detail->patient_vat_amount = $patientVatAmount;
      //               }
      sortable: false,
      omit: false,
      selector: (row) => {
        let patientVatAmount = 0;
        if (row?.deductible_co_insurance_amount) {
          patientVatAmount = (row?.deductible_co_insurance_amount / 100) * row?.vat;
          return getFixedAmount(patientVatAmount || 0);
        }
      },
      width: '11rem',
    },
    {
      name: 'Net Vat Amount',
      // $detail->net_vat_amount = ($detail->net_payable_amount / 100) * $detail->vat;
      sortable: false,
      omit: false,
      selector: (row) => {
        const netPayloadAmount = row?.gross_amt - row?.discount_amount - row?.deductible_co_insurance_amount;
        const netVatAmount = (netPayloadAmount / 100) * row?.vat;

        return getFixedAmount(netVatAmount || 0);
      },
      width: '9rem',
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
      width: '9rem',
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
      selector: (row) => '1',
      width: '8rem',
    },
    {
      name: (
        <IconButton onClick={() => setOpen(true)}>
          <Settings />
        </IconButton>
      ),
      button: true,
      selector: (_) => '-',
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
  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <DataTable
        title={''}
        columns={visibleColumns}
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
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[
          'Invoice No.',
          'Nationality',
          'Patient Name',
          'Membership No.',
          'Claim Seq No.',
          'Clinical Data',
          'SPECIALTY',
          'Specialist / Doctor Name',
        ]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default BupaRptTable;
