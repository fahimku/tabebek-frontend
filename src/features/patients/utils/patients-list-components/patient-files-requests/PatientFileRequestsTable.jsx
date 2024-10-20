import { Tooltip, Typography } from '@mui/material';
import moment from 'moment';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleFileRequestData } from 'src/features/patients/config/PatientSlice';
// import PatientTempFilesAction from './PatientTempFilesAction';

const PatientFileRequestsTable = ({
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

      dispatch(handleFileRequestData(row));
      navigate(`/patient/create`);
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
        <Tooltip placement="left" title={`${row?.name || '-'}`}>
          <span>{`${row?.name || '-'}`}</span>
        </Tooltip>
      </Typography>
    );
    return row?.status === 'Completed' ? row?.name || '-' : <CustomTableCell value={name || 'test'} />;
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
      name: 'Marital Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.marital_status || '',
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      selector: (row) => row?.phone_number || '',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.nationality || '',
    },
    {
      name: 'Date Of Birth',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.date_of_birth).format('DD-MM-YYYY'),
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => handleStatus(row?.status),
    },
    // {
    //   name: 'Action',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <PatientFileRequestsAction size="small" row={row} fetchList={fetchList} />,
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

export default PatientFileRequestsTable;
