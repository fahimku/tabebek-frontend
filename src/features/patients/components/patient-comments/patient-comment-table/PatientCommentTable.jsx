import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton } from '@mui/material';
import { HtmlTooltip, dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';
import { handlePatientComment, handleStatusPatientComment } from 'src/features/patients/config/PatientSlice';
import PatientCommentTableAction from './PatientCommentTableAction';
import MuiSwitch from 'src/components/form/MuiSwitch';

const PatientCommentTable = ({ tableData, filters, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  console.log(tableData)

  const handleEditComment = (row) => {
    dispatch(
      handlePatientComment({
        check: 'isEdit',
        newValue: true,
        row,
      })
    );
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (_, index) => index + 1,
    },
    {
      name: 'Comment',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box className="styledLink" onClick={() => handleEditComment(row)}>
            {row?.comment}
          </Box>
        );
        return (
          <HtmlTooltip title="Edit">
            <CustomTableCell value={iValue} />
          </HtmlTooltip>
        );
      },
      selector: (row) => row?.comment || '-',
    },
    {
      name: 'Create Date',
      sortable: false,
      omit: false,
      cell: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY'),
    },
    {
      name: 'Active',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Box sx={{ pl: 2.5 }}>
          <MuiSwitch
            name="status"
            value={row?.status || false}
            changehandler={newValue => {
              dispatch(handleStatusPatientComment({ check: "CHANGE_STATUS", commentId: row?.id, value: newValue }))
            }}
          /> 
        </Box>
      ),
      width:"12rem"
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row) => <PatientCommentTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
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
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Comment', 'Create Date', 'Created By']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientCommentTable;
