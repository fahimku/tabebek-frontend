import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fTimeString } from 'src/utils/formatTime';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { PatientApptStatus } from '../appointment-daily-report/AppointmenDailyReportTable';
import { t } from 'i18next';

const AllAppointmenReportTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handlePkgArr = (row) => {
    var name = [];
    var codeArr = [];
    row?.package_information?.map((i) => {
      name.push(i?.english_description);
      codeArr.push(`Pkg - ${i?.code}`);
    });
    return {
      name,
      codeArr,
    };
  };

  const tableColums = [
    {
      name: t('appointment_id'),
      sortable: false,
      omit: false,
      selector: (row) => `APPT - ${row?.appointment_id}` || '-',
    },
    {
      name: t('patient_name'),
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {` ${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: t('iqama_id_no'),
      sortable: false,
      omit: false,
      minWidth: '4rem',
      cell: (row) => <CustomTableCell value={row?.iqama_id_no} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      minWidth: '4rem',
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.doctor_name}>
          <span>{row?.doctor_name}</span>
        </Tooltip>
      ),
    },
    {
      name: t('department'),
      sortable: false,
      omit: false,
      minWidth: '9rem',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality_name} />,
      selector: (row) => row?.speciality_information?.speciality_name || '-',
    },
    {
      name: t('type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_type_information?.name || '-',
    },
    {
      name: t('service_type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.service_type_information?.name || '-',
    },
    {
      name: t('pkg_assignment_name'),
      sortable: false,
      omit: false,
      minWidth: '13rem',
      cell: (row) => <CustomTableCell value={handlePkgArr(row)?.name?.toString()} />,
      selector: (row) => handlePkgArr(row)?.name?.toString() || '-',
    },
    {
      name: t('pkg_assignment_code'),
      sortable: false,
      omit: false,
      minWidth: '13rem',
      cell: (row) => <CustomTableCell value={handlePkgArr(row)?.codeArr?.toString()} />,
      selector: (row) => handlePkgArr(row)?.codeArr?.toString() || '-',
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('time'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => fTimeString(row?.start_time) || '-',
    },
    {
      name: t('duration'),
      sortable: false,
      omit: false,
      selector: (row) => row?.duration || '-',
    },
    {
      name: t('created_by'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.created_by || ''} />,
      selector: (row) => row?.created_by || '-',
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
      cell: (row) => <PatientApptStatus row={row} />,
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
      cell: (row, index) => <></>,
      maxWidth: '0',
    },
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
      <Box pb={3}>{filters}</Box>
      <DataTable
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
        preDisabled={['Date', 'Patient Name', 'Doctor', 'Speciality', 'Date', 'Status']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AllAppointmenReportTable;
