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

import MuiSelect from 'src/components/form/MuiSelect';
import { checkAptColor, statusArr } from 'src/features/clinical/ClinicalMain';
import {
  MultiApptStatus,
  printPatientAppointment,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiChip from 'src/components/form/MuiChip';
import PrintComponent from 'src/components/ui/PrintComponent';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PatientMultiApptPrint from './print-appt/PatientMultiApptPrint';
import { PrintMultiAppointment } from './config/PatientAptApi';
import moment from 'moment';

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
        color: '#b592ff',
        bgColor: '#ccc3ff42',
      };
    case 'Confirmed':
      return {
        color: '#b592ff',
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
  docIds,
  watch,
}) => {
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { patientData } = useSelector((s) => s.PatientAuthSlice);

  const dispatch = useDispatch();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');
  const [invoiceData, setInvoiceData] = useState(null);
  const { id: pId } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);

  const { patientAptFilters } = useSelector((state) => state.PatientAptSlice);

  const PatientApptStatus = ({ row }) => {
    return (
      <>
        {row?.appointment_status ? (
          <MuiChip
            color={row?.appt_status_information?.font_colour}
            bgColor={row?.appt_status_information?.colour}
            label={row?.appt_status_information?.name}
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

  const contextActions = React.useMemo(() => {
    const isStatus = selectedRows?.find(
      (i) => i?.appt_status_information?.is_cancelled || i?.appt_status_information?.no_edit
    );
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
            setStatus('');
          }
        });
    };

    const handleClearRows = () => {
      setToggleCleared(!toggleCleared);
    };

    const handlePrintAppt = () => {
      setToggleCleared(!toggleCleared);
      dispatch(
        PrintMultiAppointment({
          staff_id: patientAptFilters?.staff_id?.id || '',
          start_date: patientAptFilters?.start_date ? moment(patientAptFilters?.start_date).format('DD-MM-YYYY') : '',
          end_date: patientAptFilters?.end_date ? moment(patientAptFilters?.end_date).format('DD-MM-YYYY') : '',
          patient_id: patientData?.id || '',
          appointment_status: patientAptFilters?.appointment_status || '',
          appointment_id:
            (selectedRows && selectedRows?.length > 0 && selectedRows.map(({ appointment_id }) => appointment_id)) ||
            [],
          business_unit_id: patientAptFilters?.business_unit_id?.id || '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setInvoiceData(data?.data);
          }
        });
    };

    return (
      <>
        <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            {!isStatus && (
              <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
                <MenuItem value="">Choose</MenuItem>
                {apptStatusList.map((option, index) => (
                  <MenuItem key={`${option?.id}_${index}`} value={option?.id}>
                    {option?.name}
                  </MenuItem>
                ))}
              </MuiSelect>
            )}
          </Box>
          <MuiSubmitBtn type="button" text="Print All" variant="outlined" onClick={() => handlePrintAppt()}>
            Print All
          </MuiSubmitBtn>
          {/* <MuiSubmitBtn type="button" text="Cancel" variant="outlined" onClick={() => handleStatus('Cancelled')}>
            Cancel
          </MuiSubmitBtn> */}
        </Box>
      </>
    );
  }, [status, tableData, selectedRows, setInvoiceData, invoiceData]);

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  return (
    <>
      {invoiceData && (
        <PrintComponent
          text={'Print Appointment'}
          onPrintOpen={() => setInvoiceData(null)}
          child={<PatientMultiApptPrint invoice={{ ...invoiceData, created_by: userData.name }} />}
        />
      )}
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
        // expandableRows
        // expandableRowsComponent={ExpandedComponent}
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
