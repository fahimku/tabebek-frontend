import React, { useEffect, useRef } from 'react';
import ApptAttFormsTable from './ApptAttFormsTable';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { AssignAttendanceToAppt, ViewAssignedAtts } from '../config/ApptFormsApi';

const ApptAttendanceForms = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedAttendanceForm } = useSelector((state) => state.ApptFormsSlice);
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
  const body = {
    business_unit_id: buID,
    speciality_id: '',
    staff_id: singleApptData?.staff_id?.id || '',
    search: '',
    appointment_id: singleApptData?.id || '',
    patient_id: singleApptData?.patient_id || '',
    status: '',
    start_date: '',
    end_date: '',
    start_point: 0,
    limit: 100000,
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(ViewAssignedAtts(body));
  }, []);

  const handleAttSave = () => {
    var tempIds = [];
    selectedAttendanceForm?.map((i) => {
      if (!i?.hash_id) {
        tempIds.push(i?.id);
      }
    });
    const saveObj = {
      patient_id: singleApptData?.patient_id || '',
      appointment_id: singleApptData?.id || '',
      template_id: tempIds || [],
      staff_id: singleApptData?.staff_id?.id || '',
      specialty_id: singleApptData?.speciality_information?.id || '',
      business_unit_id: singleApptData?.business_unit_id || '',
    };
    dispatch(AssignAttendanceToAppt(saveObj)).then(() => {
      dispatch(ViewAssignedAtts(body));
    });
  };
  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12}>
          <ApptAttFormsTable listDate={selectedAttendanceForm} />
        </Grid>
        {selectedAttendanceForm?.length > 0 && (
          <Grid item xs={12} textAlign="right">
            <Button
              variant="outlined"
              type="button"
              sx={{
                width: '6rem',
                height: '2.2rem',
              }}
              onClick={() => handleAttSave()}
            >
              {t('save')}
            </Button>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default ApptAttendanceForms;
