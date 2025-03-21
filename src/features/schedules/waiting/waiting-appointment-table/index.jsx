import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import TableAction from './TableAction';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import { handleAptFrom, handleCalSlot, setApptModal } from '../../add-update-appt/config/AddUpdateApptSlice';
import { useDispatch } from 'react-redux';

const WaitingAppointmentTable = ({
  tableData,
  fetchList,
  setRow,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  setShow,
  setConnection,
  show,
  setMode,
  setViewMode,
  mode,
  setValue,
}) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const StaffCell = ({ row }) => {
    const handleViewAppt = () => {
      setShow(true);

      setMode('Edit');

      setValue('appointment_date', row.appointment_date);
      setValue('patient_id', row.patient_information);

      setValue('speciality_id', {
        speciality_name: row?.speciality_information?.name,
        id: row?.speciality_information?.id,
        sub_specialities: [row?.sub_speciality_information],
      });
      setValue('sub_speciality_id', row.sub_speciality_information);
      setValue('staff_id', row.staff_information);
      setValue('priority', row.priority);
      setValue('id', row.id);
      setValue('sequence', row.sequence);
      setValue('note', row.note || '');
      setValue('type', row.type);
      setValue('class_recurring_id', row.class_recurring_information || '');
      setValue("activity_log", row?.activity_log);
    };
    return (
      <CustomTableCell
        value={
          <Box className="styledLink" onClick={() => handleViewAppt()}>
            {row?.staff_information?.name || '-'}
          </Box>
        }
      />
    );
  };



  const ApptInfo = ({ row }) => {
    console.log(row)
    const showAppointment = () => {
      dispatch(setApptModal(true));
      dispatch(handleAptFrom('apptList'));
      dispatch(
        handleCalSlot({
          check: 'event',
          sObj: row?.appointment_info,
        })
      );

    };
    return (
      <Box className="styledLink" onClick={showAppointment} >
        {
          row?.appointment_info ? `Appt - ${row?.appointment_info?.appointment_id}` : "-"
        }
      </Box>
    )
  }

  const tableColums = [
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.name || '-',
      cell: (row) => <StaffCell row={row} />,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = (
          <Box
          // className="styledLink"
          // onClick={() => {
          //   navigate(`/patient/update/${row?.patient_id}`);
          // }}
          >
            {` ${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''
              } ${row?.patient_information?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`}
        >
          <span>{`${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: "Appt. ID",
      omit: false,
      sortable: false,
      cell: (row) => <ApptInfo row={row} />
    },
    {
      name: 'Mobile',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      selector: (row) => row?.patient_information?.phone || '-',
    },
    {
      name: 'Appointment Date',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Class',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) =>
        (row?.class_information && row?.class_information?.code + ' - ' + row?.class_information?.name) || '-',
    },
    {
      name: 'Priority',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => row?.priority || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
      style: {
        minWidth: '0 !important',
      },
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
      cell: (row, index) => <TableAction {...{ row, fetchList, setShow, show, setConnection, setViewMode, setMode, mode, setValue }} />,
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
    <Box>
      {filters}
      <Box pt={2}>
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
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Date', 'Patient Name', 'Doctor', 'Speciality', 'Date', 'Status']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </Box>
  );
};

export default WaitingAppointmentTable;
