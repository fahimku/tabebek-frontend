import { Box, Chip, Stack } from '@mui/material';
import React, { useEffect } from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { getDateFormate, toSeconds } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { BulkSingleDoctor, GetBulkDoctors } from '../../../bulk-appointments/config/BulkAppointmentApi';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { handleClassAvailabilityTable } from '../../config/ApptClassSlice';

const DoctorChangeList = ({ row, index, watch, viewOnly }) => {
  const dispatch = useDispatch();
  const { globalServiceList } = useSelector((state) => state.ApptClassSlice);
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
      handleClassAvailabilityTable({
        check: 'doc',
        newValue,
        index,
      })
    );
    const docBody = {
      sub_speciality_id: watch('sub_speciality_id')?.id,
      appointment_date: getDateFormate(new Date(row?.date)),
      practitioner_id: newValue?.id,
    };

    var sDurSum = globalServiceList?.reduce((a, c) => a + toSeconds(c?.service_duration) / 60, 0);
    dispatch(BulkSingleDoctor(docBody))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          console.log(data?.data);
          dispatch(
            handleClassAvailabilityTable({
              check: 'timeList',
              doctor: data?.data,
              index,
              duration: sDurSum,
              startTime: row?.start_time,
              endTime: row?.end_time,
            })
          );
        }
      });
  };

  return (
    <Box width="100%">
      <MuiAutoComplete
        name={`bulk_table_doc`}
        label=""
        disabled={viewOnly}
        disableClearable={true}
        list={row?.docList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        changehandler={(newValue) => handleTablePractitioner(newValue)}
        control={control}
        rules={{
          required: false,
        }}
      />
    </Box>
  );
};

const TimeChangeList = ({ row, index, viewOnly }) => {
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
      handleClassAvailabilityTable({
        check: 'singleTableTime',
        newValue,
        index,
        duration: row?.duration,
      })
    );
  };

  return (
    <Box width="100%">
      <MuiAutoComplete
        name={`bulk_start_time`}
        label=""
        disabled={viewOnly}
        disableClearable={true}
        list={row?.timeList || []}
        getOptionDisabled={(option) => option?.status}
        isOptionEqualToValue={(option, value) => option?.start_time === value?.start_time}
        getOptionLabel={(option) => option?.start_time || ''}
        changehandler={(newValue) => handleTimeChange(newValue)}
        control={control}
        rules={{
          required: false,
        }}
      />
    </Box>
  );
};

const ApptClassAvailabilityTable = ({ data, watch, viewOnly }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedBuID = logedinBusinessunitList[0]?.id;

  const handleTableDate = (newValue, index, row) => {
    dispatch(
      handleClassAvailabilityTable({
        check: 'date',
        newValue: newValue,
        index,
      })
    );

    dispatch(
      GetBulkDoctors({
        business_unit_id: logedBuID,
        sub_speciality_id: watch('sub_speciality_id')?.id,
        appointment_date: getDateFormate(newValue) || getDateFormate(getToday()),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success && data?.data?.length > 0) {
          const docObj = data?.data?.find((i) => i?.id === row?.selectedDoc?.id);
          dispatch(
            handleClassAvailabilityTable({
              check: 'doc',
              newValue: docObj,
              index,
            })
          );

          dispatch(
            handleClassAvailabilityTable({
              check: 'timeList',
              doctor: docObj,
              index,
              duration: row?.duration,
              startTime: row?.start_time,
              endTime: row?.end_time,
            })
          );
        }
      });
  };

  const tableColums = [
    {
      name: 'Sr#',
      omit: false,
      width: '6%',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Practitioner',
      cell: (row, index) => <DoctorChangeList row={row} index={index} watch={watch} viewOnly={viewOnly} />,
      omit: false,
      width: '20%',
      selector: (row) => row?.practitioner_name,
    },
    {
      name: 'Date',
      cell: (row, index) => (
        <MuiDatePicker
          name="date"
          label=""
          ispast={true}
          readOnly={true}
          value={row?.date}
          handleChange={(newValue) => handleTableDate(newValue, index, row)}
          inputFormat="dd-MM-yyyy"
        />
      ),
      omit: false,
      width: '20%',
      selector: (row) => row?.date,
    },
    {
      name: 'Start time',
      cell: (row, index) => <TimeChangeList row={row} index={index} viewOnly={viewOnly} />,
      omit: false,
      width: '20%',
      selector: (row) => row?.start_time,
    },
    {
      name: 'Duration',
      cell: (row) => row?.duration,
      omit: false,
      width: '10%',
      selector: (row) => row?.duration,
    },
    {
      name: 'End Time',
      cell: (row) => row?.end_time,
      omit: false,
      width: '10%',
      selector: (row) => row?.end_time,
    },
    {
      name: 'Status',
      cell: (row) => {
        const bgC = row?.color_code === 'red' ? 'rgba(255, 86, 48, 0.16)' : 'rgba(34, 197, 94, 0.16)';
        return <MuiChip color={row?.color_code} bgColor={bgC} label={row?.status} />;
      },
      omit: false,
      width: '10%',
      selector: (row) => row?.status,
    },
  ];

  return (
    <>
      <DataTable
        columns={tableColums}
        data={data}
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

export default ApptClassAvailabilityTable;
