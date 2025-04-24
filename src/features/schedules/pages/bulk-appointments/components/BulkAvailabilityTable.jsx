import { Autocomplete, Box, Button, Chip, MenuItem, Stack, TextField } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleTableChange } from '../config/BulkAppointmentSlice';
import { useForm } from 'react-hook-form';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { CalendarSpStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleIsReschModal } from 'src/features/schedules/re-schedule-appt/config/RescheduleApptSlice';
import { ViewApptInReSchdle } from 'src/features/schedules/re-schedule-appt/config/RescheduleApptApi';
import MuiSelect from 'src/components/form/MuiSelect';
import { MultiApptStatus } from '../../appointments/config/AppointmentApi';

const DoctorChangeList = ({ row, index, watch, docList }) => {
  const dispatch = useDispatch();
  const { availabilityList } = useSelector((state) => state.BulkAppointmentSlice);

  const { control, setValue } = useForm({
    defaultValues: {
      bulk_table_doc: row?.selectedDoc,
    },
  });

  useEffect(() => {
    setValue('bulk_table_doc', row?.selectedDoc);
  }, [row?.selectedDoc]);

  const handleTablePractitioner = (newValue) => {
    dispatch(
      CalendarSpStaff({
        date: moment(row.date).format('DD-MM-YYYY'),
        practitioner_id: newValue?.id,
        allow_multiple_appointments: newValue?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data, success }) => {
        if (data.success) {
          dispatch(handleTableChange({ check: 'doc', newValue, slots: data, index }));
        }
      });
  };

  return (
    <Box width="100%">
      <Autocomplete
        options={docList || []}
        fullWidth
        disableClearable={true}
        disabled={row.bulk_status_information?.is_reschedule}
        getOptionLabel={(option) => option.name || ''}
        renderOption={(props, option) => (
          <li {...props} key={option.id}>
            {option.name}
          </li>
        )}
        renderInput={(params) => <TextField {...params} label="" variant="outlined" focused size="small" />}
        value={availabilityList[index]?.doctor}
        onChange={(event, newValue) => handleTablePractitioner(newValue)}
      />
    </Box>
  );
};

const TimeChangeList = ({ row, index, watch }) => {
  const dispatch = useDispatch();
  const { control, setValue } = useForm({
    defaultValues: {
      bulk_start_time: row?.start_time,
    },
  });

  useEffect(() => {
    setValue('bulk_start_time', row?.start_time);
  }, [row?.start_time]);

  const handleTimeChange = (newValue) => {
    dispatch(
      handleTableChange({
        check: 'startTime',
        newValue,
        index,
      })
    );
    dispatch(
      handleTableChange({
        check: 'chkSession',
        index,
      })
    );
  };

  return (
    <Box width="100%">
      {/* <CustomTimePicker label={t('')} timeValue={watch('start_time')} getValue={handleTimeChange} /> */}
      <CustomTimePicker
        disabled={row.bulk_status_information?.is_reschedule}
        label={t('')}
        timeValue={row.startTime || ''}
        getValue={handleTimeChange}
      />
    </Box>
  );
};

const BulkAvailabilityTable = ({ data, watch, docList, apptStatusListBulk, isEdit }) => {
  const dispatch = useDispatch();
  const { singleCompletedBulk } = useSelector((state) => state.BulkAppointmentSlice);
  const { calendarStaffList } = useSelector((state) => state.ApptCalendarSlice);
  const [status, setStatus] = useState('');
  const [practitoner, setPractitoner] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [toggledClearRows, setToggleClearRows] = useState(false);

  const handleTableDate = (newValue, index, row) => {
    dispatch(
      CalendarSpStaff({
        date: moment(newValue).format('DD-MM-YYYY'),
        practitioner_id: row?.doctor?.id,
        allow_multiple_appointments: row?.doctor?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          dispatch(handleTableChange({ check: 'date', newValue, slots: data, index }));
        }
      });
  };

  const tableColums = [
    {
      name: 'Sr#',
      omit: false,
      width: '60px',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Practitioner',
      cell: (row, index) => (
        <Box width={'100%'}>
          <DoctorChangeList docList={docList} row={row} index={index} watch={watch} />
        </Box>
      ),
      omit: false,

      selector: (row) => row?.practitioner_name,
    },
    {
      name: 'Speciality',
      omit: false,
      selector: (row) => row?.speciality || '',
      cell: (row, index) => {
        return (
          <Box width={'100%'}>
            <Autocomplete
              disabled={row.bulk_status_information?.is_reschedule}
              name="speciality"
              label={t('')}
              value={row?.speciality}
              disableClearable={true}
              options={row?.specialityList || []}
              isOptionEqualToValue={(option, value) => option?.speciality_name === value?.speciality_name}
              getOptionLabel={(option) => option?.speciality_name || ''}
              renderOption={(props, option) => (
                <li {...props} key={option.id}>
                  {option?.speciality_name}
                </li>
              )}
              renderInput={(params) => <TextField {...params} label="" variant="outlined" focused size="small" />}
              onChange={(_, newValue) => {
                dispatch(handleTableChange({ check: 'speciality', newValue, index }));
                dispatch(
                  handleTableChange({
                    check: 'chkSession',
                    index,
                  })
                );
              }}
            />
          </Box>
        );
      },
    },
    {
      name: 'Date',
      cell: (row, index) => (
        <Box sx={{ width: '200px' }}>
          {' '}
          <CustomDatePicker
            label={t('')}
            disabled={row.bulk_status_information?.is_reschedule}
            isClearable={false}
            selected={moment(row?.date).toDate()}
            onChange={(newValue) => {
              handleTableDate(newValue, index, row);
            }}
          />
        </Box>
      ),
      omit: false,

      width: '200px',
      selector: (row) => row?.date,
    },
    {
      name: 'From',
      width: '250px',
      cell: (row, index) => (
        <Box sx={{ width: '200px' }}>
          {' '}
          <TimeChangeList row={row} index={index} watch={watch} />
        </Box>
      ),
      omit: false,

      selector: (row) => row?.start_time,
    },
    {
      name: 'Duration',
      omit: false,
      selector: (row) => row?.duration,
      width: '100px',
      cell: (row) => <Box sx={{ width: '80px', px: 1 }}>{row?.duration || '-'}</Box>,
      // cell: (row, index) => {
      //   return (
      //     <Box width={'100%'}>
      //       <Autocomplete
      //         name="duration"
      //         disabled={true}
      //         label={t('')}
      //         value={row?.duration}
      //         disableClearable={true}
      //         options={row?.info?.slot_info?.duration?.split(',') || []}
      //         isOptionEqualToValue={(option, value) => option === value}
      //         getOptionLabel={(option) => option || ''}
      //         renderOption={(props, option) => (
      //           <li {...props} key={option.id}>
      //             {option}
      //           </li>
      //         )}
      //         renderInput={(params) => <TextField {...params} label="" variant="outlined" focused size="small" />}
      //         onChange={(_, newValue) => {
      //           dispatch(handleTableChange({ check: 'duration', newValue, index }));
      //           dispatch(
      //             handleTableChange({
      //               check: 'chkSession',
      //               index,
      //             })
      //           );
      //         }}
      //       />
      //     </Box>
      //   );
      // },
    },
    {
      name: 'To',

      cell: (row, index) => (
        <Box sx={{ width: '200px' }}>
          {' '}
          <CustomTimePicker label={t('')} disabled={true} timeValue={row?.endTime || ''} />
        </Box>
      ),
      omit: false,
      width: '250px',

      selector: (row) => row?.endTime,
    },
    {
      name: 'Appt. Status',
      omit: apptStatusListBulk && apptStatusListBulk?.length ? false : true,

      selector: (row) => row?.speciality || '',
      cell: (row, index) => {
        return (
          <Box width={'100%'}>
            <Autocomplete
              name="appointment_status"
              label={t('')}
              fullWidth
              value={row?.appointment_status || null}
              disableClearable={true}
              disabled={row.bulk_status_information?.is_reschedule || row.status === 'UnAvailable'}
              options={apptStatusListBulk || []}
              isOptionEqualToValue={(option, value) => option.name === value.name}
              getOptionLabel={(option) => option.name || ''}
              renderOption={(props, option) => (
                <li {...props} key={option.name}>
                  {option?.name}
                </li>
              )}
              renderInput={(params) => <TextField {...params} label="" variant="outlined" focused size="small" />}
              onChange={(_, newValue) => {
                dispatch(handleTableChange({ check: 'appointment_status', newValue, index }));
                if (newValue?.is_reschedule) {
                  if (row?.id) dispatch(ViewApptInReSchdle(row?.id));
                  dispatch(handleIsReschModal(true));
                }
              }}
            />
          </Box>
        );
      },
    },
    {
      name: 'Status',
      cell: (row) => (
        <Box sx={{ width: '120px' }}>
          {' '}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              '.MuiChip-root': {
                color: row?.color_code,
                backgroundColor: row?.color_code === 'red' ? 'rgba(255, 86, 48, 0.16)' : 'rgba(34, 197, 94, 0.16)',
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
            <Chip label={row?.status} />
          </Stack>
        </Box>
        // <Box
        //   sx={{
        //     color: row?.color_code,
        //     textTransform: 'uppercase',
        //   }}
        // >
        //   {row?.status}

        // </Box>
      ),

      width: '100px',
      selector: (row) => row?.status,
    },
  ];

  useEffect(() => {
    if (isEdit && watch('appointment_status')) {
      singleCompletedBulk?.bulkApppoinent?.map((val, index) => {
        dispatch(
          handleTableChange({
            check: 'appointment_status',
            newValue: val?.bulk_status_information || watch('appointment_status'),
            index,
          })
        );
      });
    }
  }, [isEdit, watch('appointment_status')]);

  const contextActions = React.useMemo(() => {
    const handleStatus = (newValue) => {
      console.log('newValue', newValue);
      setStatus(newValue);
      selectedRows.map((val) => {
        const index = data.findIndex((item) => item.id === val.id);
        if (index !== -1) {
          dispatch(handleTableChange({ check: 'appointment_status', newValue, index }));
        }
      });

      // const body = {
      //   appointment_status: newValue,
      //   appointments: selectedRows?.map((i) => {
      //     var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;
      //     return {
      //       id: i?.id,
      //       appointment_id: i?.appointment_id,
      //       patient_name: pName,
      //     };
      //   }),
      // };
      // dispatch(MultiApptStatus(body))
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data?.success) {
      //       handleViewBulk();
      //       setSelectedRows([]);
      //       handleClearRows();
      //       setStatus('');
      //     }
      //   });
    };
    const handlePractitioner = (newValue) => {
      console.log('newValue', newValue);
      setPractitoner(newValue);
      selectedRows?.forEach((val) => {
        const index = data.findIndex((item) => item.practitioner_id === val.practitioner_id && item.date === val.date);
        if (index !== -1) {
          dispatch(
            CalendarSpStaff({
              date: moment(val.date).format('DD-MM-YYYY'),
              practitioner_id: newValue?.id,
              allow_multiple_appointments: newValue?.allow_multiple_appointments,
            })
          )
            .unwrap()
            .then(({ data, success }) => {
              if (data.success) {
                dispatch(handleTableChange({ check: 'doc', newValue, slots: data, index }));
                setPractitoner('');
                setToggleClearRows([]);
                setSelectedRows([]);
              }
            });
        }
      });

      // const body = {
      //   appointment_status: newValue,
      //   appointments: selectedRows?.map((i) => {
      //     var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;
      //     return {
      //       id: i?.id,
      //       appointment_id: i?.appointment_id,
      //       patient_name: pName,
      //     };
      //   }),
      // };
      // dispatch(MultiApptStatus(body))
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data?.success) {
      //       handleViewBulk();
      //       setSelectedRows([]);
      //       handleClearRows();
      //       setStatus('');
      //     }
      //   });
    };

    const handleClearRows = () => {
      setToggleClearRows(!toggledClearRows);
    };

    return (
      <>
        <Box sx={{ width: '40rem', display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            <MuiSelect label="Status" value={status} changeHandler={(newValue) => handleStatus(newValue)}>
              <MenuItem value="">Choose</MenuItem>
              {apptStatusListBulk?.map((option, index) => (
                <MenuItem key={`${option?.id}_${index}`} disabled={option?.is_reschedule} value={option}>
                  {option?.name}
                </MenuItem>
              ))}
            </MuiSelect>
          </Box>
          <Box sx={{ width: '10rem', ml: 'auto', mr: 1 }}>
            <MuiSelect
              label="Practitoner"
              value={practitoner}
              changeHandler={(newValue) => handlePractitioner(newValue)}
            >
              <MenuItem value="">Choose</MenuItem>
              {calendarStaffList?.map((option, index) => (
                <MenuItem key={`${option?.id}_${index}`} value={option}>
                  {option?.name}
                </MenuItem>
              ))}
            </MuiSelect>
          </Box>
        </Box>
      </>
    );
  }, [data, status, selectedRows, apptStatusListBulk, practitoner]);

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  return (
    <Box
      sx={{
        'div.sc-eUlrpB.dZYcTC': {
          overflowY: 'visible',
        },
      }}
    >
      <DataTable
        title={selectedRows?.length > 0 ? ' ' : ''}
        columns={tableColums}
        data={data || []}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        clearSelectedRows={toggledClearRows}
        contextActions={contextActions}
        customStyles={customStyles}
      />
    </Box>
  );
};

export default BulkAvailabilityTable;
