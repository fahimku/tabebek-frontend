import { Box, Grid, List, ListItem, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useLocation, useNavigate } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptDetails from './appt-details/ApptDetails';
import DoubleCheckModal from '../components/DoubleCheckModal';
import ApptBilling from './appt-billing';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import { handleApptData, handleApptStaff } from './config/AddUpdateApptSlice';

const AddUpdateAppt = ({ open, close }) => {
  const dispatch = useDispatch();
  const newApptFetch = useRef(false);
  const navigate = useNavigate();
  const { state } = useLocation();
  const { appointmentData, singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);
  const { apptModalDetails, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { apptFilterObj, calendarStaffList, SpListForPopUp } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment, appointment_invoice, appointment_receipt } = roleHasPermissionList;
  const { handleSubmit, control, reset, setValue, watch, getValues, formState } = useForm({
    defaultValues: {
      appt_id: '',
      date: moment(new Date()),
      speciality_id: '',
      sub_speciality_id: '',
      patient_id: '',
      patient_name: '',
      patient_mrn: '',
      patient_type: '',
      visit_type: 'Standard',
      appointment_type: 'New Appt',
      appointment_status: 'Scheduled',
      staff_id: '',
      start_time: '',
      duration: '15',
      end_time: '',
      resource: '',
      service_type: '',
      consent_form: '',
      reminder_profile: '',
      comment: '',
      allow_sms: false,
      send_email: false,
    },
  });

  // console.log(formState.isDirty);

  const [select, setSelect] = useState(0);
  const [isConfirm, setIsConfirm] = useState({
    status: false,
    type: 2,
  });

  useEffect(() => {
    if (singleApptData?.id && newApptFetch.current) return;
    else {
      newApptFetch.current = true;
      var findOne = SpListForPopUp?.find((i) => i?.id !== apptFilterObj?.sp_id);
      dispatch(
        handleApptStaff({
          check: 'list',
          dList: calendarStaffList,
          sList: SpListForPopUp,
        })
      );
      setValue('patient_id', apptModalDetails?.patient_id);
      setValue('patient_type', apptModalDetails?.patient_type);
      setValue('staff_id', apptFilterObj?.staff_id || apptFilterObj?.staff_id);
      setValue('speciality_id', findOne?.id ? findOne : SpListForPopUp[0]);
      setValue('date', apptFilterObj?.appt_date);
      setValue('visit_type', apptModalDetails?.visit_type);
      setValue('appointment_type', apptModalDetails?.appointment_type);
      setValue('appointment_status', apptModalDetails?.appointment_status);
      setValue('start_time', apptModalDetails?.start_time);
      setValue('duration', apptModalDetails?.duration);
      setValue('end_time', apptModalDetails?.end_time);
      setValue('service_type', apptModalDetails?.service_type);
    }
  }, [apptModalDetails]);

  const handleAptBtn = (newValue) => {
    if (singlePackageServicesList?.length !== 0 && isConfirm?.type === 2) {
      setIsConfirm({
        status: true,
        type: 1,
      });
      setSelect(1);
    } else {
      setIsConfirm({
        status: false,
        type: 2,
      });
      setSelect(newValue);
    }
  };

  const handleBillBtn = (newValue) => {
    setSelect(newValue);
    dispatch(
      handleApptData({
        check: 'fillData',
        newData: getValues(),
      })
    );
  };

  const handleClose = () => {
    close();
  };

  const handleChange = (_, newValue) => {
    switch (newValue) {
      case 0:
        handleAptBtn(newValue);
        break;
      case 1:
        handleBillBtn(newValue);
        break;
    }
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: (
        <ApptDetails
          handleSubmit={handleSubmit}
          control={control}
          reset={reset}
          setValue={setValue}
          watch={watch}
          getValues={getValues}
        />
      ),
      isShow: true,
    },
    {
      label: 'Billing',
      TabPanel: <ApptBilling />,
      isShow: watch('patient_id')?.id,
    },
    {
      label: 'Invoices',
      TabPanel: <>Invoices</>,
      isShow: watch('patient_id')?.id,
    },
    {
      label: 'Receipts',
      TabPanel: <>Receipts</>,
      isShow: watch('patient_id')?.id,
    },
    {
      label: 'Consent Forms',
      TabPanel: <>Consent Forms</>,
      isShow: watch('patient_id')?.id,
    },
  ];

  return (
    <>
      <MuiDialog open={open} close={() => handleClose()} title="Add Appointment" size="md" height="30rem">
        <Box sx={tabBox}>
          <Tabs value={select} onChange={handleChange} aria-label="simple appt">
            {tabs?.map((v, i) => v?.isShow && <Tab label={v?.label} value={i} />)}
          </Tabs>
        </Box>

        {tabs?.map((v, i) => (
          <TabPanel value={select} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
      </MuiDialog>

      {singlePackageServicesList?.length !== 0 && (
        <DoubleCheckModal
          open={isConfirm?.status}
          close={() =>
            setIsConfirm({
              status: false,
              type: 1,
            })
          }
        >
          <Grid item xs={12}>
            <List
              sx={{
                '& .MuiListItem-root': {
                  paddingTop: '0',
                  paddingLeft: '0',
                  paddingRight: '0',
                  color: 'red',
                  fontWeight: 'bold',
                },
              }}
            >
              <ListItem>- Service Code</ListItem>
              <ListItem>- Quantity</ListItem>
              <ListItem>- Description</ListItem>
              <ListItem>- Net Price</ListItem>
              {appointmentData?.patient_type !== 'Cash' && (
                <>
                  <ListItem>- Cheif Complaints</ListItem>
                  <ListItem>- ICD Code</ListItem>
                </>
              )}
            </List>
          </Grid>
        </DoubleCheckModal>
      )}
    </>
  );
};

export default AddUpdateAppt;
