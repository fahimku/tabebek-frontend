import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import { Tooltip, IconButton, Box } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import CallIcon from '@mui/icons-material/Call';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientAppointmentAction from './PatientAppointmentAction';

import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiChip from 'src/components/form/MuiChip';
import PrintComponent from 'src/components/ui/PrintComponent';
import SettingsIcon from '@mui/icons-material/Settings';

import PatientMultiApptPrint from './print-apt/PatientMultiApptPrint';
import { PrintMultiAppointment, ViewAppointment } from './config/PatientAptApi';
import { t } from 'i18next';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleOpenAptModel } from './config/PatientAptSlice';
import { fTimeString } from 'src/utils/formatTime';

const PatientAppointmentTable = ({ tableData, filters, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const [selectedRows, setSelectedRows] = useState([]);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');
  const [invoiceData, setInvoiceData] = useState(null);
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const { patientData } = useSelector((s) => s.PatientAuthSlice);
  const { patientAptFilters } = useSelector((state) => state.PatientAptSlice);

  const PatientAptStatus = ({ row }) => {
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
      cell: (row) => (
        <CustomTableCell
          value={
            <Box
              className="styledLink"
              onClick={() => {
                dispatch(ViewAppointment(row.id))
                  .unwrap()
                  .then(({ data }) => {
                    if (data.success) dispatch(handleOpenAptModel(true));
                  });
              }}
            >
              {row?.appointment_date ? getDateFormate(new Date(row?.appointment_date)) : '-'}
            </Box>
          }
        />
      ),
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id,
      cell: (row) => {
        const icon =
          row?.telehealth_status === 'Video' ? (
            <VideoCallIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
          ) : row?.telehealth_status === 'Audio' ? (
            <CallIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
          ) : null;

        return (
          <CustomTableCell
            value={
              <>
                {`APPT - ${row?.appointment_id || ''}`}
                {icon}
              </>
            }
          />
        );
      },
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
      cell: (row) => <CustomTableCell value={row?.staff_information?.name || '-'} />,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.speciality_information?.speciality || ''}>
          <span>{row?.speciality_information?.speciality || ''}</span>
        </Tooltip>
      ),
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality || ''} />,
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.start_time} - ${row?.end_time}`,
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time || '')} - ${fTimeString(row?.end_time || '')}`} />
      ),
    },
    {
      name: 'Appt. Status',
      sortable: false,
      omit: false,
      cell: (row) => <PatientAptStatus row={row} />,
      selector: (row) => row?.appointment_status,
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
      cell: (row) => <PatientAppointmentAction row={row} />,
      allowOverflow: true,
    },
  ];
  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));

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
          {t('print_all')}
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
          text={t('print_appointment')}
          onPrintOpen={() => setInvoiceData(null)}
          child={
            <PatientMultiApptPrint
              invoice={{
                ...invoiceData,
                created_by: `${patientData.first_name || ''} ${patientData.middle_name || ''} ${patientData.family_name || ''}`,
              }}
            />
          }
        />
      )}
      {filters}
      <DataTable
        title={' '}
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
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        customStyles={customStyles}
        contextActions={contextActions}
        clearSelectedRows={toggleCleared}
      />
      {open && (
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColumns}
          omittedColumns={omittedColumns}
          preDisabled={[t('date'), 'Appt. Id', 'Practitioner']}
          handleCheckboxChange={handleCheckboxChange}
        />
      )}
    </>
  );
};

export default PatientAppointmentTable;
