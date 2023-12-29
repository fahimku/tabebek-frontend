import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import { getDate } from 'date-fns';
import SearchAppTableAction from './SearchAppTableAction';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { Box, MenuItem } from '@mui/material';
import { statusArr } from 'src/features/clinical/ClinicalMain';
import MuiSelect from 'src/components/form/MuiSelect';
import { MultiApptStatus } from '../../../../config/AppointmentApi';

const SearchApptTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState([]);
  const [status, setStatus] = useState('');

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_date ? getDate(new Date(row?.appointment_date)) : '-'),
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Appt. Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
          row?.patient_information?.family_name || ''
        }`,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality_information?.speciality || '-',
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.start_time || ''} - ${row?.end_time || ''}`,
    },
    {
      name: 'Action',
      cell: (row, index) => <SearchAppTableAction index={index} selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleRowSelected = React.useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = React.useMemo(() => {
    const handleStatus = (newValue) => {
      setStatus(newValue);
      const body = {
        appointment_status: newValue,
        appointments: selectedRows?.map((i) => i?.id),
      };
      dispatch(MultiApptStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedRows([]);
            fetchList();
          }
        });
    };

    return (
      <Box
        sx={{
          width: '10rem',
        }}
      >
        <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
          <MenuItem value="">Choose</MenuItem>
          {statusArr.map((option) => (
            <MenuItem key={option.title} value={option.title}>
              {option.title}
            </MenuItem>
          ))}
        </MuiSelect>
      </Box>
    );
  }, [status, tableData, selectedRows]);
console.log(totalRows)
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
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        contextActions={contextActions}
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
      />
    </>
  );
};

export default SearchApptTable;
