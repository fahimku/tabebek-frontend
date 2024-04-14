import { Tooltip, Typography } from '@mui/material';
import moment from 'moment';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
// import PatientTempFilesAction from './PatientTempFilesAction';

const PatientTempFilesTable = ({
  loading,
  filters,
  totalRows,
  tableData,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const PatientName = ({ row }) => {
    const handlePNav = () => {
      // dispatch(
      //   handlePatientActivityLogs({
      //     value: 'user 123 view this patient.',
      //   })
      // );
      navigate(`update/${row?.id}`);
    };
    const name = (
      <Typography
        component="p"
        sx={{
          fontSize: '14px',
          fontWeight: '600',
          ':hover': {
            color: (t) => t.palette.primary.main,
            cursor: 'pointer',
          },
        }}
        onClick={() => handlePNav()}
      >
        <Tooltip
          placement="left"
          title={`${row?.patient_temp_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`}
        >
          <span>{`${row?.patient_temp_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${
            row?.family_name || ''
          }`}</span>
        </Tooltip>
      </Typography>
    );
    return <CustomTableCell value={name} />;
  };
  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      width: '30%',
      cell: (row) => <PatientName row={row} />,
      selector: (row) => <PatientName row={row} />,
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      selector: (row) => row?.gender,
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      selector: (row) => row?.phone,
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.nationality,
    },
    {
      name: 'Date Of Birth',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.date_of_birth).format('DD-MM-YYYY'),
    },
    // {
    //   name: 'Action',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <PatientTempFilesAction size="small" row={row} fetchList={fetchList} />,
    // },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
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

export default PatientTempFilesTable;
