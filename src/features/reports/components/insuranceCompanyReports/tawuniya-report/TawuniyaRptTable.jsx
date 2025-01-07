import { Settings } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { ageCalculator, getDateFormate, getFixedAmount } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const TawuniyaRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, rowsPerPage }) => {
  // const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const navigate = useNavigate();

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const tableColums = [
    {
      name: 'PROVIDER ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.provider_id || '-',
      width: '8rem',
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
      selector: (row, index) => {
        const currentPage = 1; 
        const rowNumber = (currentPage - 1) * rowsPerPage + index + 1;
        return rowNumber || '-';
      },  //! mange
      width: '11rem',
    },
    {
      name: 'MEMBER ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.member_id || '-',
      width: '9rem',
    },
    {
      name: 'NATIONAL ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
      width: '9rem',
    },
    {
      name: 'POLICY NO.',
      sortable: false,
      omit: false,
      selector: (row) => insuranceInfo(row)?.policy_number ||  policyInfo(row)?.policy_number || '-', ///! if insuranceInfo is coming otherwise policyInfo
      width: '8rem',
    },
    {
      name: 'FULL NAME', //! manage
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
            {`${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name ||""} ${row?.patient_information?.family_name || ''}`}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name ||""} ${row?.patient_information?.family_name || ''}`,

      width: '10rem',
    },
    {
      name: 'PAT. FILE NO.',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.patient_mrn || '-',
      width: '10rem',
    },
    {
      name: 'MEMBER AGE',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.patient_information?.date_of_birth
          ? ageCalculator(row?.patient_information?.date_of_birth)?.age?.years
          : '-',
      width: '10rem',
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
      selector: (row) => row?.patient_information?.gender || '-',
    },
    {
      name: 'NATIONALITY',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.country_information?.name || '-',
      width: '9rem',
    },
    {
      name: 'PHY. ID',// national_id need to show ->practitioners[0]
      sortable: false,
      omit: false,
      selector: (row) => row?.practitioners[0]?.staff_information?.id || '-',
    },
    {
      name: 'PHY. NAME', //! if invoice_information  show otherwise practitioners
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.invoice_information?.practitioner_info || row?.practitioners[0]?.staff_information?.name}>
          <span>{row?.invoice_information?.practitioner_info || row?.practitioners[0]?.staff_information?.name}</span>
        </Tooltip>
      ),
      width: '10rem',
    },
    {
      name: 'PHY. CATEGORY',
      sortable: false,
      omit: false,
      selector: (row) => row?.phycategory || 'SPECIALIST',
      width: '9rem',
    },
    {
      name: 'DEPT. CODE',
      sortable: false,
      omit: false,
      selector: (row) => row?.deptcode || '69',
      width: '10rem',
    },
    {
      name: 'VISIT TYPE',
      sortable: false,
      omit: false,
      selector: (row) => row?.visitType || 'NEW',
      width: '8rem',
    },
    {
      name: 'CLAIM DATE',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
      width: '9rem',
    },
    {
      name: 'CLAIM TYPE',
      sortable: false,
      omit: false,
      selector: (row) => 'OUTPATIENT',
      width: '9rem',
    },
    {
      name: 'APPREF NO.',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_information?.approval_number || '-',
      width: '8rem',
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
        <Tooltip placement="left" title={row?.chief_complaints[0]?.chief_complaint}>
          <span>{row?.chief_complaints[0]?.chief_complaint || '-'}</span>
        </Tooltip>
      ),
      width: '9rem',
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
      selector: (row) => '1',
      width: '12rem',
    },
    {
      name: 'UNIT OF ILLNESS DURATION',
      sortable: false,
      omit: false,
      selector: (row) => row?.unitofillnessduration || 'DAY',
      width: '14rem',
    },
    {
      name: 'TEMPERATURE',
      sortable: false,
      omit: false,
      selector: (row) => row?.temperature || '36',
      width: '9rem',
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
      name: 'DIAGNOSIS CODE', //!  show all diagnosis with coma
      sortable: false,
      omit: false,
      selector: (row) => {
        // Extract all icd_code values from global_diagnosis
        const diagnosisCodes = row?.global_diagnosis?.map(diagnosis => diagnosis?.icd_code).filter(Boolean);
        const diagnosisCodeString = diagnosisCodes.join(", ") || '-';  // Join them or show '-' if there are none

        return (
          <Tooltip placement="bottom" title={diagnosisCodeString || '-'}>
            <span>{diagnosisCodeString}</span>
          </Tooltip>
        );
      },
      width: '10rem',
    },
    {
      name: 'DIAGNOSIS DESC', //!  show all diagnosis with coma
      sortable: false,
      omit: false,
      selector: (row) => {
        // Extract all code_description values from global_diagnosis
        const descriptionCodes = row?.global_diagnosis?.map(diagnosis => diagnosis?.code_description).filter(Boolean);
        const descriptionCodeString = descriptionCodes.join(", ") || '-';

        return (
          <Tooltip placement="bottom" title={descriptionCodes[0] || '-'}>
            <span>{descriptionCodeString}</span>
          </Tooltip>
        );
      },
      width: '10rem',
    },
    {
      name: 'INVOICE NO.', //! conditin if performa_number, invoice_number, draft_number ..
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || row?.invoice_number || row?.draft_number ||"-" ,
      width: '9rem',
    },
    {
      name: 'SERVICE  CODE',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_code}>
          <span>{row?.service_code || '-'}</span>
        </Tooltip>
      ),
      width: '11rem',
    },
    {
      name: 'SERVICE DATE',
      sortable: false,
      omit: false,
      selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
      width: '9rem',
    },
    {
      name: 'SERVICE DESC',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_description_english || '-',
      width: '10rem',
    },
    {
      name: 'UNIT SERVICE PRICE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.unit_price) || '-',
      width: '12rem',
    },
    {
      name: 'UNIT SERVICE TYPE',
      sortable: false,
      omit: false,
      selector: (row) => 'N/A',
      width: '11rem',
    },
    {
      name: 'QTY',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
      width: '2rem',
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
      selector: (row) => getFixedAmount(row?.deductible_co_insurance_amount) || '-',
      width: '13rem',
    },
    {
      name: 'TOT. SERVICE NET VAT RATE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || '-',
      width: '14rem',
    },
    {
      name: 'TOT. SERVICE PAT. SHARE VAT RATE',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || '-',
      width: '17rem',
    },
    {
      name: (
        <IconButton onClick={() => setOpen(true)}>
          <Settings />
        </IconButton>
      ),
      button: true,
      sortable: false,
      omit: false,
      selector: (_) => '-',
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
          'VISIT TYPE',
          'NATIONALITY',
          'MEMBER AGE',
          'FULL NAME',
          'POLICY NO.',
          'MEMBER ID',
          'PAYER ID',
          'PROVIDER ID',
          'PHY. ID',
          'PHY. NAME',
        ]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default TawuniyaRptTable;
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
