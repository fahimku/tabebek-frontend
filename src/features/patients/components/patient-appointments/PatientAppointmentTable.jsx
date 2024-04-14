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
import { checkAptColor, statusArr } from 'src/features/clinical/ClinicalMain';
import { MultiApptStatus } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiChip from 'src/components/form/MuiChip';

const patientAptClr = (status) => {
  switch (status) {
    case 'Scheduled':
      return {
        color: '#17a2b8',
        bgColor: '#b3f5ff57',
      };
    case 'Visited':
      return {
        color: '#BC8F8F',
        bgColor: '#b3f5ff57',
      };
    case 'Cancelled':
      return {
        color: '#CD0202',
        bgColor: '#f1b3b36b',
      };
    case 'Completed':
      return {
        color: '#12ac3e',
        bgColor: '#c6ffd659',
      };
    case 'In Progress':
      return {
        color: '#008080',
        bgColor: '#afe9e95e',
      };
    case 'No Show':
      return {
        color: '#483D8B',
        bgColor: '#ccc3ff42',
      };
    case 'Confirmed':
      return {
        color: '#483D8B',
        bgColor: '#b8adfb52',
      };
    case 'Arrived':
      return {
        color: '#FFC0CB',
        bgColor: '#ffe0e570',
      };
    default:
      return {
        color: '#FFC0CB',
        bgColor: '#8888881f',
      };
  }
};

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

  const PatientApptStatus = ({ row }) => {
    return (
      <>
        {row?.appointment_status ? (
          <MuiChip
            color={patientAptClr(row?.appointment_status)?.color}
            bgColor={patientAptClr(row?.appointment_status)?.bgColor}
            label={row?.appointment_status}
          />
        ) : (
          ''
        )}
      </>
    );
  };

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
      cell: (row) => <PatientApptStatus row={row} />,
      // cell: (row) => row?.appointment_status,
      selector: (row) => row?.appointment_status,
    },
    {
      name: 'Action',
      cell: (row) => <PatientTreatmentNoteAction row={row} />,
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
