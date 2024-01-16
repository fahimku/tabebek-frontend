import { Accordion, AccordionDetails, AccordionSummary, Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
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

const AddUpdateTreatmentServices = ({ open, close }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      speciality_id: '',
      sub_speciality_id: '',
      start_time: '',
      end_time: '',
      staff_id: '',
    },
  });
  //   console.log(SingleAptClinicObj);

  const [isExpand, setIsExpand] = useState(true);
  const [show, setShow] = useState(false);
  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);

  const handleSpChange = (newValue) => {
    setValue('sub_speciality_id', null);
    setSubSpList(newValue?.sub_specialities);
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: getDateFormate(getToday()),
    };
    dispatch(GetClassDocs(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(data?.data);
        }
      });
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpList(data?.data);
        }
      });
  };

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
            <Grid item xs={12} lg={6}>
              <MuiAutoComplete
                name="speciality_id"
                label={t('Speciality')}
                isRequired={true}
                list={spList || []}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option?.speciality_name || ''}
                changehandler={(newValue) => handleSpChange(newValue)}
                onOpen={() => handleSpOpen()}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <MuiAutoComplete
                name="sub_speciality_id"
                isRequired={true}
                label={t('Sub Speciality')}
                list={subSpList || []}
                disabled={!watch('speciality_id')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => handleSubSpChange(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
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
            </Grid>
            <Grid item xs={12} lg={6}>
              <MuiSubmitBtn
                text="Assign Services"
                variant="contained"
                disabled={!watch('staff_id')}
                width="9rem"
                type="button"
                marginLeft="0px"
                onClick={() => handleAssignServices()}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
      <ServicesAndPackagesTable />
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
