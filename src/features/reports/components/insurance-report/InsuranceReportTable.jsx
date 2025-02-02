import moment from 'moment';
import React from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const getSeq = (list, index) => {
  var isInvIdSame = index !== 0 && list[index]?.performa_number === list[index - 1]?.performa_number;
  const seq = isInvIdSame ? index : index + 1;
  return seq;
};

const InsuranceReportTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Claim Seq. No.',
      sortable: false,
      omit: false,
      selector: (_, index) => getSeq(tableData, index),
    },
    {
      name: 'Membership No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.member_id || '-',
    },
    {
      name: 'Patient File No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      cell: (row) => {
        const pName = `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`;
        return <CustomTableCell value={pName || ''} />;
      },
      selector: (row) => {
        const pName = `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`;
        return pName;
      },
    },
    {
      name: 'Policy No',
      sortable: false,
      omit: false,
      selector: (row) => {
        const policyInfo = JSON.parse(row?.invoice_information?.policy_info || null);
        return policyInfo?.policy_number || '-';
      },
    },
    {
      name: 'Patient IdentifierType',
      sortable: false,
      omit: false,
      selector: (row) => {
        const pIdType =
          row?.id_type === 'Iqama'
            ? '1'
            : row?.id_type === 'Id' || row?.id_type === 'ID'
            ? '3'
            : row?.id_type === 'PassPort'
            ? '2'
            : row?.id_type === 'Visa'
            ? '4'
            : '';
        return pIdType;
      },
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => {
        const pInfo = JSON.parse(row?.invoice_information?.patient_info || null);
        return pInfo?.iqama_id_no || '-';
      },
    },
    {
      name: 'Patient Class',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.class_info || '-',
    },
    {
      name: 'Patient Gender',
      sortable: false,
      omit: false,
      selector: (row) => (row?.gender === 'Female' ? 'F' : 'M' || '' || '-'),
    },
    {
      name: 'Patient Date of Birth',
      sortable: false,
      omit: false,
      selector: (row) => {
        const fDOB = row?.date_of_birth ? moment(row?.date_of_birth).format('MM/DD/YYYY') : '';
        return fDOB;
      },
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => {
        const pInfo = JSON.parse(row?.invoice_information?.patient_info || null);
        return pInfo?.name;
      },
    },
    {
      name: 'Claim Date',
      sortable: false,
      omit: false,
      selector: (row) => {
        const fInvDate = row?.invoice_date ? moment(row?.invoice_date).format('MM/DD/YYYY') : '';
        return fInvDate || '';
      },
    },
    {
      name: 'Eposide No.',
      sortable: false,
      omit: false,
      selector: (_, index) => {
        const fEpisode = `${moment(new Date()).format('MM/DD/YYYY')}-${getSeq(tableData, index)}`;
        return fEpisode || '';
      },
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
      selector: (row) => {
        const fInvDate = row?.invoice_date ? moment(row?.invoice_date).format('MM/DD/YYYY') : '';
        return fInvDate || '';
      },
    },
    {
      name: 'SCFHS No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.license_no || '-',
    },
    {
      name: 'Doctor Name',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.invoice_information?.practitioner_info || ''} />,
      selector: (row) => row?.invoice_information?.practitioner_info || '-',
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => {
        const spInfo = JSON.parse(row?.invoice_information?.speciality_info || null);
        return spInfo?.specialityName || '';
      },
    },
    {
      name: 'Chief Complaint',
      sortable: false,
      omit: false,
      minWidth: '20rem',
      cell: (row) => <CustomTableCell value={row?.chiefComplaint || ''} />,
      selector: (row) => row?.chiefComplaint || '-',
    },
    {
      name: 'Claim Type',
      sortable: false,
      omit: false,
      selector: (row) => 'O' || '-',
    },
    {
      name: 'Policy Name',
      sortable: false,
      omit: false,
      cell: (row) => {
        const policyInfo = JSON.parse(row?.invoice_information?.policy_info || null);
        return <CustomTableCell value={policyInfo?.policy_holder_name || ''} />;
      },
      selector: (row) => {
        const policyInfo = JSON.parse(row?.invoice_information?.policy_info || null);
        return policyInfo?.policy_holder_name || '-';
      },
    },
    {
      name: 'Visit Type',
      sortable: false,
      omit: false,
      selector: (row) => {
        const visitType =
          row?.visit_type === 'Standard'
            ? '1'
            : row?.visit_type === 'Followup'
            ? '2'
            : row?.visit_type === 'Referral'
            ? '5'
            : '';
        return visitType;
      },
    },
  ];

  return (
    <>
      <DataTable
        title=""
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

export default InsuranceReportTable;
