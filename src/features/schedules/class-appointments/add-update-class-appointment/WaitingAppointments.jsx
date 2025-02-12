import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Autocomplete,
  Box,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import SettingsIcon from '@mui/icons-material/Settings';
import { debounceFunc } from 'src/constants/helper';

import { addApptWaiting, apptWaitingList } from '../../waiting/configs/WaitingAppointmentApi';

import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTable from 'react-data-table-component';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { CalendarPatient } from '../../appt-calendar/config/ApptCalendarApi';
import { toast } from 'react-toastify';
import i18n from 'src/i18n/i18n';
import WaitingApptTableAction from './WaitingApptTableAction';

const WaitingAppointmentMain = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      priority: '',
      sequence: '',
      patient_id: '',
    }, 
  });

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [addEditShow, setAddEditShow] = useState(false);
  const [patientLoading, setPatientLoading] = useState(false);
  const [mode, setMode] = useState('');
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [patientName, setPatientName] = useState('');

  const { classApptObj } = useSelector((state) => state.ClassApptSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);

  const body = {
    speciality_id: '',
    sub_speciality_id: '',
    staff_id: '',
    patient_id: '',
    type: 'Class',
    start_point: 0,
    limit: rowsPerPage,
    start_date: '',
    priority: '',
    end_date: '',
    class_recurring_id: classApptObj?.id,
  };

  const fetchList = () => {
    setLoading(true);

    dispatch(apptWaitingList(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchList();
  }, []);

  const patientRef = useRef('');

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setPatientLoading(true);
        return dispatch(
          CalendarPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setPatientLoading(false);
        });
      }
    }, 1000),
    []
  );

  const handleFilters = () => {
    setRowsPerPage(10);
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const tableColums = [
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.name || '-',
      cell: (row) => {
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={row?.staff_information?.name || '-'} />
          </Tooltip>
        );
      },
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
          <Box>
            {` ${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.middle_name || ''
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
      name: 'Mobile',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      selector: (row) => row?.patient_information?.phone || '-',
    },

    {
      name: 'Priority',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => row?.priority || '-',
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
      cell: (row, index) => <WaitingApptTableAction {...{ row, fetchList }} />,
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

  const handleSubmitDataApi = (data) => {
    if (!data?.patient_id) {
      return toast.warning('please select patient');
    }

    const body = {
      appointment_date: classApptObj?.appointment_date,
      speciality_id: classApptObj?.speciality_id,
      sub_speciality_id: classApptObj?.sub_speciality_id,
      staff_id: classApptObj?.staff_id,
      patient_id: watch('patient_id').id || '',
      priority: watch('priority') || '',
      sequence: watch('sequence') || 0,
      note: '',
      type: 'Class', //Class/Appointment
      class_id: classApptObj?.class_id,
      class_recurring_id: classApptObj?.id, // normal id
    };

    dispatch(addApptWaiting(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          reset();
          setAddEditShow(false);
          fetchList();
        }
      });
  };

  // const pName = (option) =>
  //   option?.patient_mrn
  //     ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
  //         option?.family_name || ''
  //       } - ${option?.phone || ''} `
  //     : '';
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  return (
    <Box>
      <TitleWrapper sx={{ pt: 1, pb: addEditShow ? 0 : 1 }}>
        {addEditShow ? (
          <Typography component="span" sx={backIconStyle} onClick={() => setAddEditShow(false)}>
            {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
            Add Waiting Appointment
          </Typography>
        ) : (
          <Typography component="span" sx={backIconStyle}>
            Waiting Appointments
          </Typography>
        )}

        {!addEditShow && (
          <Wrapper>
            <Wrapper>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => {
                  setAddEditShow(true);
                  setMode('add');
                }}
              />
            </Wrapper>
          </Wrapper>
        )}
      </TitleWrapper>
      {addEditShow ? (
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleSubmitDataApi(data))}
        >
          <Grid item xs={12} md={4}>
            <Autocomplete
              size="small"
              id="patient_id"
              name="patient_id"
              ref={patientRef}
              options={calendarPatientList}
              getOptionLabel={(option) => pName(option) || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={watch('patient_id') || ''}
              onChange={(_, data) => {
                setValue('patient_id', data);
              }}
              inputValue={patientName}
              onInputChange={(_, value) => {
                patientRef.current = value;
                setPatientName(value);
              }}
              renderInput={(params) => {
                params.inputProps.onKeyDown = (e) => handlePatientSearch(e);
                params.InputProps.endAdornment = (
                  <>
                    <InputAdornment position="end">
                      {patientLoading && <CircularProgress color="inherit" size={20} />}
                    </InputAdornment>
                    {params.InputProps.endAdornment}
                  </>
                );
                return (
                  <TextField
                    {...params}
                    variant="outlined"
                    size="small"
                    focused
                    label="Patient"
                    placeholder="Search patient by name/ MRN/ Phone/ ID"
                  />
                );
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="Phone"
              label={t('Phone')}
              disabled={true}
              inputValue={watch('patient_id')?.phone || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="priority"
              label={t('Priority')}
              disableClearable={true}
              list={['VIP', 'High', 'Medium', 'Low']}
              inputValue={watch()}
              getOptionLabel={(option) => option || ''}
              changehandler={(newValue) => {}}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="sequence"
              type="number"
              label={t('Sequence')}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={12} display={'flex'} justifyContent={'flex-end'}>
            <MuiSubmitBtn width="6rem" height="2.2rem" text={t('Save')} />
          </Grid>
        </Grid>
      ) : (
        <DataTable
          title={''}
          columns={visibleColumns}
          data={tableData}
          pagination
          paginationComponent={CustomTablePagination}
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
      )}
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

export default WaitingAppointmentMain;
