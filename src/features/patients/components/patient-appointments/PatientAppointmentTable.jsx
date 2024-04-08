import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTreatmentNoteAction from './PatientAppointmentAction';
import { Box, Chip, MenuItem, Stack, Tooltip } from '@mui/material';
import PatientApptInfo from './PatientApptInfo';
import MuiSelect from 'src/components/form/MuiSelect';
import { statusArr } from 'src/features/clinical/ClinicalMain';
import { MultiApptStatus } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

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

  const contextActions = React.useMemo(() => {
    const handleStatus = (newValue) => {
      setStatus(newValue);

      const body = {
        appointment_status: newValue,
        appointments: selectedRows?.map((i) => {
          var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;
          return {
            id: i?.id,
            appointment_id: i?.appointment_id,
            patient_name: pName,
          };
        }),
      };
      dispatch(MultiApptStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (data?.data?.length > 0) {
              setIsShow(true);
              setReturnedData(data?.data);
            }
            fetchList();
            setSelectedRows([]);
            handleClearRows();
          }
        });
    };

    const handleClearRows = () => {
      setToggleCleared(!toggleCleared);
    };

    return (
      <>
        <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
              <MenuItem value="">Choose</MenuItem>
              {statusArr.map((option, index) => (
                <MenuItem key={`${option.title}_${index}`} value={option.title}>
                  {option.title}
                </MenuItem>
              ))}
            </MuiSelect>
          </Box>
          <MuiSubmitBtn type="button" text="Cancel" variant="outlined" onClick={() => handleStatus('Cancelled')}>
            Cancel
          </MuiSubmitBtn>
        </Box>
      </>
    );
  }, [status, tableData, selectedRows]);

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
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
        contextActions={contextActions}
        clearSelectedRows={toggleCleared}
      />
    </>
  );
};

export default PatientAppointmentTable;
