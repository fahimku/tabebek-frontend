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
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import CommentTableAction from './CommentTableAction';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { useSelector } from 'react-redux';

const CommentTable = ({ fetchList, setID, ID }) => {
  const dispatch = useDispatch();
  const { SingleAptClinicObj, doctor_clinic_comments } = useSelector((state) => state.ClinicalSlice);
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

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
        const iValue = disabledStatus ? (
          row?.comment
        ) : (
          <Box
            className="styledLink"
            onClick={() => {
              handleEditComment(row);
              setID(row.id);
            }}
          >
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
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_information?.name || '-',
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
      cell: (row) => (disabledStatus ? <></> : <CommentTableAction fetchList={fetchList} row={row} />),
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
        columns={tableColums}
        data={doctor_clinic_comments}
        pagination
        paginationComponent={CustomTablePagination}
        direction="auto"
        responsive
        subHeaderAlign="right"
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
        preDisabled={['No.', 'Comment', 'Create Date', 'Created By']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CommentTable;
