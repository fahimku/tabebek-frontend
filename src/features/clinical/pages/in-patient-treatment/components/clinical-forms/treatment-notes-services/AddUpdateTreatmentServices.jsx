import { Accordion, AccordionDetails, AccordionSummary, Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { sectionAccStyle } from 'src/features/patients/utils/patient-treatmentnotes/add-update-patient-treatment-note/AddPatientTreatmentNote';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { GetClassDocs, GetClassSpeciality } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';
import { useDispatch } from 'react-redux';
import { getDateFormate, getToday } from 'src/constants/helper';
import BillingServicesPackagesModal from 'src/features/schedules/pages/appointments/components/utils/blocks/billing-services-packages-modal/BillingServicesPackagesModal';
import ServicesAndPackagesModal from './ServicesAndPackagesModal';
import ServicesAndPackagesTable from './ServicesAndPackagesTable';
import { useLocation, useRouteError } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { removeTreatmentSelectedServicesAndPackages } from 'src/features/clinical/config/ClinicalSlice';
import { CalendarSpStaff, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';

const AddUpdateTreatmentServices = ({
  handleSubmit,
  control,
  setValue,
  watch,
  reset,
  setError,
  clearErrors,
  formState: { errors },
}) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  //   console.log(SingleAptClinicObj);

  const [isExpand, setIsExpand] = useState(false);
  const [show, setShow] = useState(false);
  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);

  const handleSpChange = (newValue) => {
    setValue('sub_speciality_id', null);
    setValue('staff_id', null);
    setSubSpList(newValue?.sub_specialities);
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: getDateFormate(getToday()),
      section: 'Treatment',
    };
    dispatch(GetClassDocs(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(data?.data);
        }
      });
  };

  useEffect(() => {
    if (!watch('staff_id')) {
      dispatch(removeTreatmentSelectedServicesAndPackages({ isReset: true }));
    }
  }, [watch('staff_id')]);

  const handleSpOpen = () => {
    // const body = {
    //   user_id: userData?.id,
    //   business_unit_id: userData?.default_login_business_unit_id,
    // };
    // dispatch(GetClassSpeciality(body))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       setSpList(data?.data);
    //     }
    //   });

    dispatch(CalendarStaff())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setDocList(data.data);
          // const index = data?.data?.findIndex((i) => i?.id === singleBulkData?.staff_information?.id);
          setValue('staff_id', data?.data[0] || '');
          dispatch(
            CalendarSpStaff({
              date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
              practitioner_id: data?.data[0]?.id,
              allow_multiple_appointments: data?.data[0]?.allow_multiple_appointments,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setSpList(data?.data);
                setValue('speciality_id', data?.data[0] || '');
                setValue('sub_speciality_id', data?.data[0]?.sub_specialities[0] || '');
              }
            });
        }
      });
  };
  useEffect(() => {
    handleSpOpen();
  }, []);
  const handleAssignServices = () => {
    setShow(true);
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  return (
    <>
      <Accordion sx={sectionAccStyle} expanded={isExpand}>
        <AccordionSummary
          onClick={() => setIsExpand(!isExpand)}
          expandIcon={
            <IconButton className="toggleStyle">
              <ExpandMoreIcon />
            </IconButton>
          }
          aria-controls="{sectionCard?.id}"
          id={`panel`}
          className="summaryStyle"
        >
          Services
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2} marginTop>
            <Grid item xs={12} sm={6}>
              <MuiAutoComplete
                name="staff_id"
                label={t('Practitioner')}
                getOptionLabel={(option) => option.name || ''}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                disableClearable={true}
                changehandler={(newValue) => {
                  dispatch(
                    CalendarSpStaff({
                      date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
                      practitioner_id: newValue?.id,
                      allow_multiple_appointments: newValue?.allow_multiple_appointments,
                    })
                  )
                    .unwrap()
                    .then(({ data, success }) => {
                      if (success) setValue('speciality_id', data.data[0] || '');
                    });
                }}
                list={docList || []}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <MuiAutoComplete
                name="speciality_id"
                label={t('Speciality')}
                disabled={!watch('staff_id')}
                disableClearable={true}
                list={spList || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.speciality_name || ''}
                // changehandler={(newValue) => {
                //   dispatch(
                //     handleTableChange({
                //       check: 'removeAll',
                //     })
                //   );
                // }}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            {/* <Grid item xs={12} sm={6}>
              <MuiAutoComplete
                name="speciality_id"
                label={t('Speciality')}
                isRequired={true}
                list={spList || []}
                inputValue={watch('speciality_id')}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option?.speciality_name || ''}
                changehandler={(newValue) => handleSpChange(newValue)}
                onOpen={() => handleSpOpen()}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid> */}
            {/* <Grid item xs={12} sm={6}>
              <MuiAutoComplete
                name="sub_speciality_id"
                isRequired={true}
                label={t('Sub Speciality')}
                list={subSpList || []}
                disabled={!watch('speciality_id')}
                // isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.name || option?.speciality_name || ''}
                changehandler={(newValue) => handleSubSpChange(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid> */}
            {/* <Grid item xs={12}>
              <MuiAutoComplete
                name="staff_id"
                label={t('Practitioner')}
                isRequired={true}
                list={docList || []}
                disabled={!watch('sub_speciality_id')}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option?.name || ''}
                //   changehandler={(newValue) => handleStaffChange(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid> */}
            <Grid item xs={12}>
              <MuiTextField
                name="note"
                multiline
                label={t('Note')}
                rows={3.4}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} display={'flex'}>
              <MuiSubmitBtn
                text="Assign Services"
                variant="contained"
                disabled={!watch('staff_id')}
                type="button"
                marginLeft="auto"
                onClick={() => handleAssignServices()}
              />
            </Grid>

            <Grid item xs={12}>
              <ServicesAndPackagesTable />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {show && (
        <ServicesAndPackagesModal
          open={show}
          close={() => setShow(false)}
          pType={SingleAptClinicObj?.patient_type}
          isAdded={handleAdded}
        />
      )}
    </>
  );
};

export default AddUpdateTreatmentServices;
