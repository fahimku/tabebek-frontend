import { Box } from '@mui/material';
import React, { useEffect } from 'react';
import { GetClinicalCurrItems } from '../config/CCItemsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

const CCItemTableAction = ({ row, index, tableData, setTableData }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];

  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { control, setValue, watch } = useForm();
  const buId = logedinBusinessunitList[0]?.id;

  useEffect(() => {
    setValue(`action_${row?.id}`, row?.status);
  }, []);

  console.log(row);
  const handleCCStatus = (newValue) => {
    const body = {
      id: row?.id,
      service_order_id: row?.service_order_id,
      appointment_id: aptId,
      patient_id: patientId,
      staff_id: userData?.id,
      bulk_service_id: row?.bulk_service_id,
      bulk_appt_id: row?.bulk_appt_id,
      quantity: 1,
      business_unit_id: buId,
      section: row?.section || 'Service Order',
      appointment_section: 'Appointment',
      bill_type: 'Cash',
      parent_appointment_id: SingleAptClinicObj?.parent_appointment_id || aptId,
    };

    setValue(`action_${row?.id}`, newValue);

    // Object.freeze(row);
    // var fObj = { ...row };
    // fObj.status = newValue;
    // var arr = [...tableData];
    // arr[index] = fObj;
    // setTableData(arr);
    dispatch(GetClinicalCurrItems(body))
      .unwarp()
      .then(({ data }) => {
        if (data?.success) {
          // var arr = [...tableData];
          // arr[index].status = newValue;
        }
      });
  };

  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      <MuiAutoComplete
        name={`action_${row?.id}`}
        label=""
        disableClearable={true}
        disabled={watch(`action_${row?.id}`) === 'Competed'}
        list={list}
        isOptionEqualToValue={(option, value) => option === value}
        getOptionLabel={(option) => option || 'Pending'}
        changehandler={(newValue) => handleCCStatus(newValue)}
        control={control}
        rules={{
          required: false,
        }}
      />
    </Box>
  );
};

export default CCItemTableAction;

const list = ['Pending', 'Completed'];
