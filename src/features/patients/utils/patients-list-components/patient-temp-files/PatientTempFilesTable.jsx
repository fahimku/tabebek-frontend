import { IconButton, Tooltip, Typography } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import SettingsIcon from '@mui/icons-material/Settings';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTempFilesAction from './PatientTempFilesAction';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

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

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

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
      cell: (row) => <PatientName row={row} />,
      selector: (row) => <PatientName row={row} />,
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      selector: (row) => row?.gender || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'Iqama / ID',
      sortable: false,
      omit: false,
      grow: 1,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
      selector: (row) => row?.iqama_id_no || '-',
      width: '10rem',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.nationality || '-',
    },
    {
      name: 'Date Of Birth',
      sortable: false,
      omit: false,
      selector: (row) => (row?.date_of_birth ? moment(row?.date_of_birth).format('DD-MM-YYYY') : '-'),
    },
    {
      name: (
        <IconButton
          onClick={() => {
            setOpen(!open);
          }}
        >
          <SettingsIcon />
        </IconButton>
      ),
      sortable: false,
      omit: false,
      cell: (row) => <PatientTempFilesAction size="small" row={row} fetchList={fetchList} />,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums?.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={DataTablePagination}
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
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Patient', 'Phone', 'Nationality']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientTempFilesTable;
