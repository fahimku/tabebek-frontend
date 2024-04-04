import React, { useCallback, useMemo, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTreatmentNoteAction from './PatientAppointmentAction';
import { Box, Button, Chip, MenuItem, Stack, Tooltip } from '@mui/material';
import PatientApptInfo from './PatientApptInfo';
import MuiSelect from 'src/components/form/MuiSelect';
import { statusArr } from 'src/features/clinical/ClinicalMain';
import { MultiApptStatus } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { useDispatch } from 'react-redux';

const PatientAppointmentTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const dispatch = useDispatch();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_date ? getDateFormate(new Date(row?.appointment_date)) : '-'),
    },
    {
      name: 'Appt. Id',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.staff_information?.name || ''}>
          <span>{row?.staff_information?.name || ''}</span>
        </Tooltip>
      ),
    },
    {
      name: 'speciality',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.speciality_information?.name || ''}>
          <span>{row?.speciality_information?.name || ''}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.start_time} - ${row?.end_time}`,
    },
    {
      name: 'Appt. Status',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            '.MuiChip-root': {
              color: (t) => (row?.clinic_note_status === 'Scheduled' ? t.palette.primary.main : '#000'),
              backgroundColor: (t) => (row?.clinic_note_status === 'Finalize' ? '#c8f6ff57' : '#d3d3d347'),
              fontWeight: 600,
              borderRadius: '5px',
              height: '25px',
              '.MuiChip-label': {
                paddingLeft: '7px',
                paddingRight: '7px',
              },
            },
          }}
        >
          <Chip label={row?.appointment_status} />
        </Stack>
      ),
    },
    {
      name: 'Action',
      cell: (row) => <PatientTreatmentNoteAction size="small" row={row} />,
      allowOverflow: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <PatientApptInfo selectedItem={data} />;

  const handleStatus = (newValue) => {
    setStatus(newValue);
    const body = {
      appointment_status: newValue,
      appointments: selectedRows?.map((data) => {
        return {
          id: data.id,
          appointment_id: data.appointment_id,
          // patient_name: data.patient_name,
        };
      }),
    };
    dispatch(MultiApptStatus(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSelectedRows([]);
          setToggleCleared(true);
          setStatus('');
          fetchList();
        }
      });
  };

  const contextActions = useMemo(
    () => (
      <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
          <MuiSelect label="Status" value={status} changeHandler={handleStatus}>
            <MenuItem value="">Choose</MenuItem>
            {statusArr.map((option, index) => (
              <MenuItem key={`${option.title}_${index}`} value={option.title}>
                {option.title}
              </MenuItem>
            ))}
          </MuiSelect>
        </Box>
        <Button
          sx={{ mr: 1, width: '3.75rem' }}
          variant="outlined"
          onClick={() => {
            setSelectedRows([]);
            setToggleCleared(true);
          }}
        >
          Cancel
        </Button>
        <Button
          variant="outlined"
          onClick={() => {
            setSelectedRows([]);
            setToggleCleared(true);
          }}
        >
          Delete All
        </Button>
      </Box>
    ),
    [selectedRows, selectedOption, status]
  );

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
    setToggleCleared(false);
  }, []);

  return (
    <>
      {filters}
      <DataTable
        title={' '}
        columns={tableColums}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={CustomTablePagination}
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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        customStyles={customStyles}
        contextActions={contextActions} // Pass contextActions here
        clearSelectedRows={toggleCleared}
      />
    </>
  );
};

export default PatientAppointmentTable;
