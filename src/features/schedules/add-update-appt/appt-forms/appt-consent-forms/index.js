import React, { useEffect, useRef } from 'react';
import ApptConsentFormsTable from './ApptConsentFormsTable';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { AssignConsentToAppt, ViewAssignedConsents } from '../config/ApptFormsApi';

const ApptConsentForms = ({ aptData }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleApptData: singleAptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedConsentForm } = useSelector((state) => state.ApptFormsSlice);

  const singleApptData = aptData || singleAptData;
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
    dispatch(ViewAssignedConsents(body));
  }, []);

  const handleAttSave = () => {
    var tempIds = [];
    selectedConsentForm?.map((i) => {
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
    dispatch(AssignConsentToAppt(saveObj)).then(() => {
      dispatch(ViewAssignedConsents(body));
    });
  };
  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12}>
          <ApptConsentFormsTable listDate={selectedConsentForm} />
        </Grid>
        <Grid item xs={12} textAlign="right">
          {selectedConsentForm?.length > 0 && (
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
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default ApptConsentForms;
