import { Box, Grid, List, ListItem, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../../../components/form/MuiDialog';
// import MuiToggle from '../../../../../components/ui/MuiToggle';
import {
  handleAppointmentData,
  handleBillPackageService,
  handleLockServices,
  handlePatientApptAvailability,
  openCreateAppointment,
} from '../config/AppointmentSlice';
import SaveAppointmentDetail from './utils/SaveAppointmentDetail';
import SaveBilling from './utils/SaveBilling';
// import SaveEligibility from './utils/SaveEligibility';
// import SaveFlags from './utils/SaveFlags';
import SaveInsurance from './utils/SaveInsurance';
// import SaveFinancial from './utils/SaveFinancial';
// import SaveVitals from './utils/SaveVitals';
// import SaveOthers from './utils/SaveOthers';
import DoubleCheckModal from '../../../components/DoubleCheckModal';
import InvoicesList from './utils/InvoicesList';
import BillsList from './utils/BillsList';
import { getToday } from '../../../../../constants/helper';
import { AptconsentForms, GetAptBills, GetAptInvoices } from '../config/AppointmentApi';
import AddTempPatient from '../../temporary-appointments/components/AddTempPatient';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { handleTempMrnCode } from '../../temporary-appointments/config/TemporaryAptSlice';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useLocation, useNavigate } from 'react-router-dom';
import SaveConsentForms from './utils/SaveConsentForms';
import { generateUniqueId } from 'src/utils/uniqueIds';

const AddUpdateAppointment = ({ isTempPatient, setIsTempPatient, tempAptData, setTempAptData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const {
    isCreateAppointment,
    appointmentData,
    singlePackageServicesList,
    singleAppointment,
    aptUniqueId,
    isConsentApiCall,
  } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment, appointment_invoice, appointment_receipt } = roleHasPermissionList;

  const [value, setValue] = useState(0);
  const [isConfirm, setIsConfirm] = useState({
    status: false,
    type: 2,
  });

  useEffect(() => {
    if (state?.isApptFromPatientEdit) {
      setValue(0);
    }
  }, []);

  const handleBillSection = (newValue) => {
    if (appointmentData?.patient_id?.id) {
      setValue(newValue);
      setIsConfirm({
        status: false,
        type: 2,
      });
    }
  };

  const handleInvoicesList = (newValue) => {
    const body = {
      patient_id: appointmentData?.patient_id?.id,
      search: '',
      start_date: getToday(),
      end_date: getToday(),
      start_point: 0,
      limit: 10,
    };
    dispatch(GetAptInvoices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue(newValue);
        }
      });
  };

  const handleReciptsList = (newValue) => {
    const body = {
      patient_id: appointmentData?.patient_id?.id,
      search: '',
      start_date: getToday(),
      end_date: getToday(),
      start_point: 0,
      limit: 10,
    };
    dispatch(GetAptBills(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue(newValue);
        }
      });
  };

  const handleAptBtn = (newValue) => {
    if (singlePackageServicesList?.length !== 0 && isConfirm?.type === 2) {
      setIsConfirm({
        status: true,
        type: 1,
      });
      setValue(1);
      handleConsentForms(1);
    } else {
      setIsConfirm({
        status: false,
        type: 2,
      });
      setValue(newValue);
      handleConsentForms(newValue);
    }
  };

  const handleConsentForms = (newValue) => {
    if (appointmentData?.patient_type === 'Cash' && !isConsentApiCall) {
      const newArr = singlePackageServicesList?.map((item) => {
        return {
          id: item?.id,
          service_id: item?.id,
          type: item?.type,
          signed_status: item?.signed_status || false,
        };
      });
      const body = {
        services: newArr,
        unique_id: aptUniqueId,
        patient_id: appointmentData?.patient_id?.id,
      };
      dispatch(AptconsentForms(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue(newValue);
          }
        });
    } else {
      setValue(newValue);
    }
  };

  const handleClose = () => {
    if (state?.isApptFromPatient || state?.isApptFromPatientEdit) {
      navigate('/appointment', {
        state: {
          isApptFromPatient: false,
          isApptFromPatientEdit: false,
          iqama_id_no: null,
        },
      });
    }
    setTempAptData(null);
    setIsTempPatient(false);
    dispatch(handleTempMrnCode());
    dispatch(openCreateAppointment(false));
    dispatch(
      handleBillPackageService({
        check: 'empty',
      })
    );
    dispatch(handlePatientApptAvailability());
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
    dispatch(handleLockServices());
    setValue(0);
  };

  const title = (
    <Box sx={scheduleBackStyle}>
      {isTempPatient ? <ArrowBackIcon onClick={() => setIsTempPatient(false)} /> : ''}
      {t('schedule appointment')}
    </Box>
  );

  let isShowBtn =
    singleAppointment?.patient_file_type === 'Permanent' ||
    (appointmentData?.patient_id?.register_type === 'Permanent' && appointmentData?.patient_id?.id);

  const handleChange = (_, newValue) => {
    switch (newValue) {
      case 0:
        handleAptBtn(newValue);
        break;
      case 1:
        handleBillSection(newValue);
        break;
      case 2:
        setValue(newValue);
        break;
      // handleAptBtn();
      case 3:
        handleInvoicesList(newValue);
        break;
      case 4:
        handleReciptsList(newValue);
        break;
      case 5:
        handleConsentForms(newValue);
        break;
    }
  };

  return (
    <>
      <MuiDialog open={isCreateAppointment} close={() => handleClose()} title={title} size="md" height="37rem">
        {!isTempPatient ? (
          <>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                {appointment?.view && <Tab label="Appointments" value={0} />}
                {isShowBtn && <Tab label="billing" value={1} />}
                {appointmentData?.patient_type && appointmentData?.patient_type !== 'Cash' && (
                  <Tab label={appointmentData?.patient_type === 'Insurance' ? t('insurance') : t('credit')} value={2} />
                )}
                {isShowBtn && appointment_invoice?.view && <Tab label="invoices" value={3} />}
                {isShowBtn && appointment_receipt?.view && <Tab label="Receipts" value={4} />}
                {isShowBtn && <Tab label="Consent Forms" value={5} />}
              </Tabs>
            </Box>
            {appointment?.view && (
              <TabPanel value={value} index={0}>
                <SaveAppointmentDetail
                  isTempPatient={isTempPatient}
                  setIsTempPatient={setIsTempPatient}
                  tempAptData={tempAptData}
                />
              </TabPanel>
            )}
            <TabPanel value={value} index={1}>
              <SaveBilling />
            </TabPanel>
            <TabPanel value={value} index={2}>
              <SaveInsurance />
            </TabPanel>
            {appointment_invoice?.view && (
              <TabPanel value={value} index={3}>
                <InvoicesList />
              </TabPanel>
            )}
            {appointment_receipt?.view && (
              <TabPanel value={value} index={4}>
                <BillsList />
              </TabPanel>
            )}
            <TabPanel value={value} index={5}>
              <SaveConsentForms />
            </TabPanel>
          </>
        ) : (
          <AddTempPatient setIsTempPatient={setIsTempPatient} tempAptData={tempAptData} />
        )}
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

export default AddUpdateAppointment;

const scheduleBackStyle = {
  display: 'flex',
  alignItems: 'center',
  '& .MuiSvgIcon-root': {
    fontSize: '20px',
    borderRadius: '2px',
    height: '20px',
    width: '20px',
    marginRight: '5px',
    ':hover': {
      backgroundColor: (t) => t.palette.primary.main,
      color: (t) => t.palette.common.white,
    },
  },
};

{
  /* <ToggleButton value="vitals" onClick={() => setShow("vitals")}>
            {t("vitals")}
          </ToggleButton> */
}
{
  /* <ToggleButton value="eligibility" onClick={() => setShow('eligibility')}>
            {t('eligibility')}
          </ToggleButton> */
}
{
  /*  <ToggleButton value="financial" onClick={() => setShow("financial")}>
            {t("financial")}
          </ToggleButton>
          <ToggleButton value="flags" onClick={() => setShow("flags")}>
            {t("flags")}
          </ToggleButton>
          <ToggleButton value="others" onClick={() => setShow("others")}>
            {t("others")}
          </ToggleButton> */
}

{
  /* {singleAppointment?.id ? (
                singleAppointment?.patient_file_type === 'Permanent' ? (
                  <>
                    {appointmentData?.patient_id?.id && (
                      <ToggleButton value="billing" onClick={() => handleBillSection()}>
                        {t('billing')}
                      </ToggleButton>
                    )}
                    {appointmentData?.patient_type && appointmentData?.patient_type !== 'Cash' && (
                      <ToggleButton value="insurance" onClick={() => setShow('insurance')}>
                        {appointmentData?.patient_type === 'Insurance' ? t('insurance') : t('credit')}
                      </ToggleButton>
                    )}
                    {appointmentData?.patient_id?.id && (
                      <ToggleButton value="invoices" onClick={() => handleInvoicesList()}>
                        {t('Invoices')}
                      </ToggleButton>
                    )}
                    {appointmentData?.patient_id?.id && (
                      <ToggleButton value="bills" onClick={() => handleReciptsList()}>
                        {t('Receipts')}
                      </ToggleButton>
                    )}
                  </>
                ) : (
                  ''
                )
              ) : appointmentData?.patient_id?.register_type === 'Permanent' ? (
                <>
                  {appointmentData?.patient_id?.id && (
                    <ToggleButton value="billing" onClick={() => handleBillSection()}>
                      {t('billing')}
                    </ToggleButton>
                  )}
                  {appointmentData?.patient_type && appointmentData?.patient_type !== 'Cash' && (
                    <ToggleButton value="insurance" onClick={() => setShow('insurance')}>
                      {appointmentData?.patient_type === 'Insurance' ? t('insurance') : t('credit')}
                    </ToggleButton>
                  )}
                  {appointmentData?.patient_id?.id && (
                    <ToggleButton value="invoices" onClick={() => handleInvoicesList()}>
                      {t('Invoices')}
                    </ToggleButton>
                  )}
                  {appointmentData?.patient_id?.id && (
                    <ToggleButton value="bills" onClick={() => handleReciptsList()}>
                      {t('Receipts')}
                    </ToggleButton>
                  )}
                </>
              ) : (
                ''
              )} */
}

// let toggleContent;
// if (singleAppointment?.id) {
//   if (singleAppointment?.patient_file_type === 'Permanent') {
//     toggleContent = (
//       <>
//         {appointmentData?.patient_id?.id && (
//           <ToggleButton value="billing" onClick={() => handleBillSection()}>
//             {t('billing')}
//           </ToggleButton>
//         )}
//         {appointmentData?.patient_type && appointmentData?.patient_type !== 'Cash' && (
//           <ToggleButton value="insurance" onClick={() => setShow('insurance')}>
//             {appointmentData?.patient_type === 'Insurance' ? t('insurance') : t('credit')}
//           </ToggleButton>
//         )}
//         {appointmentData?.patient_id?.id && (
//           <ToggleButton value="invoices" onClick={() => handleInvoicesList()}>
//             {t('Invoices')}
//           </ToggleButton>
//         )}
//         {appointmentData?.patient_id?.id && (
//           <ToggleButton value="bills" onClick={() => handleReciptsList()}>
//             {t('Receipts')}
//           </ToggleButton>
//         )}
//       </>
//     );
//   } else {
//     toggleContent = <></>;
//   }
// } else {
//   if (appointmentData?.patient_id?.register_type === 'Permanent') {
//     toggleContent = (
//       <>
//         {appointmentData?.patient_id?.id && (
//           <ToggleButton value="billing" onClick={() => handleBillSection()}>
//             {t('billing')}
//           </ToggleButton>
//         )}
//         {appointmentData?.patient_type && appointmentData?.patient_type !== 'Cash' && (
//           <ToggleButton value="insurance" onClick={() => setShow('insurance')}>
//             {appointmentData?.patient_type === 'Insurance' ? t('insurance') : t('credit')}
//           </ToggleButton>
//         )}
//         {appointmentData?.patient_id?.id && (
//           <ToggleButton value="invoices" onClick={() => handleInvoicesList()}>
//             {t('Invoices')}
//           </ToggleButton>
//         )}
//         {appointmentData?.patient_id?.id && (
//           <ToggleButton value="bills" onClick={() => handleReciptsList()}>
//             {t('Receipts')}
//           </ToggleButton>
//         )}
//       </>
//     );
//   } else {
//     toggleContent = <></>;
// (patient_insurance_information?.view || patient_creditor_information?.view)
//   }
// }
