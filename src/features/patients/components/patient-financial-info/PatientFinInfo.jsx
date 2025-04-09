import { pWrapper } from '../AddUpdatePatient';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PatientFinInfoTable from './financial-info-table/PatientFinInfoTable';
import { GetBUInPatient, PatientFinantialInfo } from '../../config/PatientApi';
import { useParams } from 'react-router-dom';
import PatientFinInfoHeader from './PatientFinInfoHeader';
import PatientFinInfoFilters from './PatientFinInfoFilters';
import { useForm } from 'react-hook-form';

const PatientFinInfo = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const dataFetchRef = useRef(false);
  const { patientFinantialInfoList, buInPatientList } = useSelector((state) => state.PatientSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: '',
      end_date: '',
      business_unit_id: null,
      paid_status: '',
      transaction_type: '',
    },
  });

  const [loading, setLoading] = useState(false);

  var body = {
    patient_id: id,
    business_unit_id: '',
    start_date: '',
    end_date: '',
    paid_status: '',
    transaction_type: '',
  };

  const fetchList = (body) => {
    setLoading(true);
    dispatch(GetBUInPatient(userData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('business_unit_id', watch('business_unit_id') || data?.data[0]);
          dispatch(
            PatientFinantialInfo({
              ...body,
              business_unit_id: watch('business_unit_id') ? [watch('business_unit_id')?.id] : [data?.data[0]?.id] || [],
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
              }
              setLoading(false);
            });
        }
      });
  };

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    setValue('business_unit_id', buInPatientList[0]);
    fetchList(body);
  }, []);

  return (
    <>
      <Box sx={pWrapper}>
        <Grid container spacing={2} marginBottom>
          <PatientFinInfoHeader fetchList={fetchList} watch={watch} body={body} />
          <PatientFinInfoFilters
            body={body}
            fetchList={fetchList}
            control={control}
            setValue={setValue}
            watch={watch}
          />
          <PatientFinInfoTable tableData={patientFinantialInfoList?.data} loading={loading} watch={watch} />
        </Grid>
      </Box>
    </>
  );
};

export default PatientFinInfo;
