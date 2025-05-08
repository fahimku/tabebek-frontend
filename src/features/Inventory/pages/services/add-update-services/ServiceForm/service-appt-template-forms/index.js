import React, { useEffect, useRef } from 'react';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
// import {
//   AssignAttendanceToAppt,
//   AssignPatientTemplateToAppt,
//   ViewAssignedAtts,
//   ViewPatientTemplate,
// } from '../config/ApptFormsApi';
import ApptTemplateFormsTable from './ApptTemplateFormsTable';
import { useParams } from 'react-router-dom';
import { AssignPackageTemplateNote, AssignServiceTemplateNote, GetPackageTemplateNote, GetServiceTemplateNote } from '../../../config/ServicesApi';
import { handleServiceApptForm } from '../../../config/ServiceSlice';

const ServiceApptTemplateForms = ({type}) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);
  // const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedAttendanceForm, selectedServiceTemplateForm } = useSelector((state) => state.ServiceSlice);
  // const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
  // const body = {
  //   business_unit_id: buID,
  //   patient_id: '',
  //   practitioner_id:'',
  //   specialty_id: '',
  //   appointment_id: singleApptData?.id || '',
  //   template_id: '',
  //   template_type: '',
  //   start_date: '',
  //   end_date: '',
  //   start_point: 0,
  //   limit: 100000,
  //   // business_unit_id: buID,
  //   // speciality_id: '',
  //   // staff_id: singleApptData?.staff_id?.id || '',
  //   // search: '',
  //   // appointment_id: singleApptData?.id || '',
  //   // patient_id: singleApptData?.patient_id || '',
  //   // status: '',
  //   // start_date: '',
  //   // end_date: '',
  //   // start_point: 0,
  //   // limit: 100000,
  // };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true; 
    dispatch(
        handleServiceApptForm({
          check: 'reset',
        })
    );
    dispatch(type === "package" ? GetPackageTemplateNote({id}) : GetServiceTemplateNote({id}));
  }, []);  

  const handleAttSave = () => {
    var tempIds = [];
    selectedServiceTemplateForm?.map((i) => {
        tempIds.push(i?.id
      );
    });
    if(type === "package") {
      dispatch(AssignPackageTemplateNote({
        package_id : Number(id),
        template_ids: tempIds || [],
      })).then(() => {
        dispatch(GetPackageTemplateNote({id}));
      });
    } else {
      dispatch(AssignServiceTemplateNote({
        service_id : Number(id),
        template_ids: tempIds || [],
      })).then(() => {
        dispatch(GetServiceTemplateNote({id}));
      });
    }
    
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12}>
          <ApptTemplateFormsTable listDate={selectedServiceTemplateForm} type={type}/>
        </Grid>
        {selectedServiceTemplateForm?.length > 0 && (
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

export default ServiceApptTemplateForms;
