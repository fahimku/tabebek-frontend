import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import { Tooltip } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientAppointmentAction from './PatientAppointmentAction';

import { MultiApptStatus } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiChip from 'src/components/form/MuiChip';
import PrintComponent from 'src/components/ui/PrintComponent';

import PatientMultiApptPrint from './print-apt/PatientMultiApptPrint';
import { PrintMultiAppointment } from './config/PatientAptApi';

const PatientAppointmentTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const { patientData } = useSelector((s) => s.PatientAuthSlice);

  const dispatch = useDispatch();

  const [selectedRows, setSelectedRows] = useState([]);

  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');
  const [invoiceData, setInvoiceData] = useState(null);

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

  const tableColumns = [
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
        <Tooltip placement="left" title={row?.speciality_information?.speciality || ''}>
          <span>{row?.speciality_information?.speciality || ''}</span>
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
      cell: (row) => <PatientAppointmentAction row={row} />,
      allowOverflow: true,
    },
  ];

  const contextActions = React.useMemo(() => {
    const handlePrintAppt = () => {
      setToggleCleared(!toggleCleared);
      dispatch(
        PrintMultiAppointment({
          staff_id: patientAptFilters?.staff_id?.id || '',
          start_date: patientAptFilters?.start_date ? moment(patientAptFilters?.start_date).format('DD-MM-YYYY') : '',
          sub_speciality_id:
            (patientAptFilters?.speciality_id &&
              patientAptFilters?.speciality_id?.sub_specialities &&
              patientAptFilters?.speciality_id?.sub_specialities.length > 0 &&
              patientAptFilters?.speciality_id?.sub_specialities[0]?.id && [
                patientAptFilters?.speciality_id?.sub_specialities[0]?.id,
              ]) ||
            '',
          end_date: patientAptFilters?.end_date ? moment(patientAptFilters?.end_date).format('DD-MM-YYYY') : '',
          patient_id: patientData?.id || '',
          appointment_status: patientAptFilters?.appointment_status || '',
          appointment_id: (selectedRows && selectedRows?.length > 0 && selectedRows.map(({ id }) => id)) || [],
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
        <MuiSubmitBtn type="button" text="Print All" variant="outlined" onClick={() => handlePrintAppt()}>
          Print All
        </MuiSubmitBtn>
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
        columns={tableColumns}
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
