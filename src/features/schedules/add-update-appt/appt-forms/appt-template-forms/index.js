import React, { useEffect, useRef } from 'react';
import ApptAttFormsTable from './ApptTemplateFormsTable';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { AssignAttendanceToAppt, AssignPatientTemplateToAppt, ViewAssignedAtts, ViewPatientTemplate } from '../config/ApptFormsApi';
import ApptTemplateFormsTable from './ApptTemplateFormsTable';

const ApptTemplateForms = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedAttendanceForm, selectedTemplateForm } = useSelector((state) => state.ApptFormsSlice);
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
  const body = {
      business_unit_id: buID,
      patient_id: singleApptData?.patient_id || '',
      practitioner_id: singleApptData?.staff_id?.id || '',
      specialty_id: singleApptData?.speciality_information?.id || '',
      appointment_id: singleApptData?.id || '',
      template_id:"",
      template_type:"",
      start_date:"",
      end_date:"",
      start_point:0,
      limit:100000
    // business_unit_id: buID,
    // speciality_id: '',
    // staff_id: singleApptData?.staff_id?.id || '',
    // search: '',
    // appointment_id: singleApptData?.id || '',
    // patient_id: singleApptData?.patient_id || '',
    // status: '',
    // start_date: '',
    // end_date: '',
    // start_point: 0,
    // limit: 100000,
  };

  console.log(selectedTemplateForm,"selectedTemplateForm");
  console.log(singleApptData,"singleApptData");
  
  

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(ViewPatientTemplate(body));
  }, []);

  const handleAttSave = () => {
    var tempIds = [];
    selectedTemplateForm?.map((i) => {
      if (!i?.hash_id) {
        tempIds.push({
          template_id : i?.id,
          name : i?.name,
          template_type : i?.template_type,
          version_code : i?.version_code,
          version_date : i?.updated_at,
          content : i?.content,
        });
      }
    });
    const saveObj = {
      patient_id: singleApptData?.patient_id || '',
      appointment_id: singleApptData?.id || '',
      practitioner_id: singleApptData?.staff_id?.id || '',
      specialty_id: singleApptData?.speciality_information?.id || '',
      business_unit_id: singleApptData?.business_unit_id || '',
      // template_id: tempIds || [],
      templates: tempIds || []
    };
    
    dispatch(AssignPatientTemplateToAppt(saveObj)).then(() => {
      dispatch(ViewPatientTemplate(body));
    });
  };
  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12}>
          <ApptTemplateFormsTable listDate={selectedTemplateForm} />
        </Grid>
        {selectedTemplateForm?.length > 0 && (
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

export default ApptTemplateForms;
