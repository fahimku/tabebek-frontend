import { Autocomplete, Box, Chip, Stack, TextField } from '@mui/material';
import React, { useEffect } from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleAvailability, handleTableChange } from '../config/BulkAppointmentSlice';
import { BulkSingleDoctor, GetBulkDoctors } from '../config/BulkAppointmentApi';
import { getDateFormate } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { CalendarSpStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { toast } from 'react-toastify';
import { substr } from 'stylis';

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
        disableClearable={true}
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
      <CustomTimePicker label={t('')} timeValue={row.startTime || ''} getValue={handleTimeChange} />
    </Box>
  );
};

const BulkAvailabilityTable = ({ data, watch, docList }) => {
  const dispatch = useDispatch();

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
        <Box sx={{ width: '180px' }}>
          <DoctorChangeList docList={docList} row={row} index={index} watch={watch} />
        </Box>
      ),
      omit: false,
      width: '20%',
      selector: (row) => row?.practitioner_name,
    },
    {
      name: 'Speciality',
      omit: false,

      selector: (row) => row?.speciality || '',
      cell: (row, index) => {
        return (
          <Box width={'200px'}>
            <Autocomplete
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
            isClearable={false}
            // selected={row?.date} // Convert the string to a Date object
            selected={moment(row?.date).toDate()} // Convert the string to a Date object
            onChange={(newValue) => {
              handleTableDate(newValue, index, row);
            }}
          />
        </Box>
      ),
      omit: false,

      selector: (row) => row?.date,
    },
    {
      name: 'From',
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
      // cell: (row) => row?.To?.slice(0, 5),
      cell: (row, index) => (
        <Box sx={{ width: '200px' }}>
          {' '}
          <CustomTimePicker label={t('')} disabled={true} timeValue={row?.endTime || ''} />
        </Box>
      ),
      omit: false,

      selector: (row) => row?.endTime,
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

  return (
    <>
      <DataTable
        columns={tableColums}
        data={data || []}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default BulkAvailabilityTable;

//   show !== index ? (
//     <TableTextField
//       value={row?.start_time}
//       size="small"
//       onClick={(e) => {
//         setShow(index);
//         handleTableTimeclick(row, index);
//       }}
//     />
//   ) : (
//     <MuiSelect
//       label=""
//       value={row?.start_time}
//       changeHandler={(newValue) => {
//         dispatch(
//           handleAvailability({
//             check: 'singleTableTime',
//             newValue,
//             index,
//           })
//         );
//       }}
//       onOpen={() => handleTableTimeclick(row, index)}
//     >
//       {row?.timeList?.map((item) => (
//         <MenuItem value={item?.start_time}>{item?.start_time}</MenuItem>
//       ))}
//     </MuiSelect>
//   )

{
  /* <MuiSelect
              label=""
              value={row?.start_time?.start_time}
              changeHandler={(newValue) => {
                dispatch(
                  handleAvailability({
                    check: 'singleTableTime',
                    newValue,
                    index,
                  })
                );
              }}
              onOpen={() => handleTableTimeclick(row, index)}
            >
              {row?.timeList?.map((item) => (
                <MenuItem disabled={item?.status} 
                // value={item?.start_time}
                >
                  {item?.start_time}
                </MenuItem>
              ))}
            </MuiSelect> */
}
