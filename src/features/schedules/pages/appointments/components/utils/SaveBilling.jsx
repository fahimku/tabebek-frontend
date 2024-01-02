import React, { useEffect, useState } from 'react';
import { Box, Grid, IconButton, Tab, TableCell, TableRow, Tabs, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../../../../components/ui/MuiTable';
import NoData from '../../../../../../components/ui/NoData';
import BillingCheifComplaints from './blocks/BillingCheifComplaints';
import BillingDiagnosisCode from './blocks/BillingDiagnosisCode';
import BillingServicesPackagesModal from './blocks/billing-services-packages-modal/BillingServicesPackagesModal';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleBillPackageService, handleConsentApiCall } from '../../config/AppointmentSlice';
import { ApptAssignedServices, GetPatientUsedServices } from '../../config/AppointmentApi';
import { TableTextField } from '../../../../../Inventory/styles';
import { toast } from 'react-toastify';
import MuiModal from 'src/components/ui/MuiModal';
import AddIcon from '@mui/icons-material/Add';
import { tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import ApptBillingNewServicesPackages from './appt-billing/ApptBillingNewServicesPackages';
import ApptBillingUsedServicesPackages from './appt-billing/ApptBillingUsedServicesPackages';

const SaveBilling = () => {
  const dispatch = useDispatch();
  const {
    singlePackageServicesList,
    appointmentData,
    // aptUniqueId,
    cheifComplaintList,
    icdCodeList,
    patientUsedServicesList,
    singleAppointment,
  } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services, appointment_chief_complaints, appointment_diagnosis_code } = roleHasPermissionList;

  // console.log(singlePackageServicesList);
  const [value, setValue] = useState(0);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (singleAppointment?.id) {
  //     setLoading(true);
  //     const billBody = {
  //       appointment_id: singleAppointment?.id,
  //       start_point: 0,
  //       limit: 10,
  //     };

  //     dispatch(GetSingleBillingAppointment(billBody))
  //       .unwrap()
  //       .then(({ data: data }) => {
  //         dispatch(GetCodeAndComplaints(singleAppointment?.id));
  //         setLoading(false);
  //       });
  //   }
  // }, []);

  const fetchData = () => {
    if (appointmentData?.patient_type !== 'Cash') {
      const body = {
        specialty_id: appointmentData?.specialty_id,
        sub_specialty_id: appointmentData?.sub_specialty_id,
        practitioner_id: appointmentData?.staff_id?.id,
      };
      dispatch(ApptAssignedServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setShow(true);
          } else {
            toast.warn(data?.message);
          }
        });
    }
  };

  const handleAddserviceBtn = () => {
    if (appointmentData?.patient_type === 'Insurance') {
      if (cheifComplaintList?.length !== 0 && icdCodeList?.length !== 0) {
        fetchData();
      } else {
        toast.warn('Please first fill above data...!');
      }
    } else {
      if (appointmentData?.patient_type === 'Credit') {
        fetchData();
      } else {
        setShow(true);
      }
    }
  };

  const handleChange = (_, newValue) => {
    if (newValue === 1) {
      dispatch(GetPatientUsedServices(singleAppointment?.id));
    }
    setValue(newValue);
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12} md={6}>
          {appointment_chief_complaints?.view && <BillingCheifComplaints dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_diagnosis_code?.view && <BillingDiagnosisCode dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={3.3}>
          {appointment_services?.view && (
            <Box sx={tabBox}>
              <Tabs value={value} onChange={handleChange} aria-label="aptservices">
                <Tab label="New services" value={0} />
                <Tab label="Used services" value={1} />
              </Tabs>
            </Box>
          )}
        </Grid>
        <Grid item xs={12} md={8.7} display="flex" justifyContent="flex-end" alignItems="end">
          {appointment_services?.view && appointment_services?.add && (
            <MuiSubmitBtn
              text="Add Item"
              variant="contained"
              type="button"
              width="7rem"
              height="2.3rem"
              // textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handleAddserviceBtn()}
            />
          )}
        </Grid>
        <Grid item xs={12}>
          {appointment_services?.view && (
            <>
              <TabPanel value={value} index={0}>
                <ApptBillingNewServicesPackages />
              </TabPanel>
              <TabPanel value={value} index={1}>
                <ApptBillingUsedServicesPackages />
              </TabPanel>
            </>
          )}
        </Grid>
      </Grid>
      {show && (
        <BillingServicesPackagesModal open={show} close={() => setShow(false)} pType={appointmentData?.patient_type} />
      )}
    </>
  );
};

export default SaveBilling;

// sx={{
//   color:
//     item?.approval_status !== undefined
//       ? item?.approval_status === "In-Process"
//         ? "blue"
//         : item?.approval_status === "Reviewed"
//         ? "yellow"
//         : item?.approval_status === "Rejected"
//         ? "red"
//         : "green"
//       : "",
// }}

{
  /* {loading ? (
            <Skeleton variant="rectangular" height={200} />
          ) : show1 === 'active' && appointment_services?.view ? (
            singlePackageServicesList?.length !== 0 ? (
              <MuiTable headlist={serviceTitles}>
                {singlePackageServicesList?.map((item, index) => {
                  var isDisable =
                    item?.type === 'Package' ||
                    (appointmentData?.patient_type === 'Insurance' && item?.approval_status === 'Completed');
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{item?.code}</TableCell>
                      <TableCell>
                        {item?.type !== 'Consultation' ? (
                          <TableTextField
                            value={Math.round(item?.quantity)}
                            size="small"
                            type="number"
                            disabled={isDisable}
                            isdisable={isDisable}
                            // && item?.package_id
                            onChange={(e) => handleQty(e, item, index)}
                          />
                        ) : (
                          item?.quantity
                        )}
                      </TableCell>
                      <TableCell>{item?.english_description}</TableCell>
                      <TableCell>{item?.quantity * item?.price}</TableCell>
                      <TableCell>
                        {appointmentData?.patient_type === 'Insurance' && (item?.approval_status || 'Pending')}
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          onClick={() => {
                            setActionId(item);
                            setOpenDelete(true);
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </MuiTable>
            ) : (
              <NoData value={t('new services')} />
            )
          ) : patientUsedServicesList?.length !== 0 ? (
            <>
              <MuiTable headlist={usedTitles}>
                {patientUsedServicesList?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>
                      {item?.invoice_number
                        ? item?.invoice_number
                        : item?.performa_number
                        ? item?.performa_number
                        : item?.draft_number}
                    </TableCell>
                    <TableCell>{item?.code}</TableCell>
                    <TableCell>{item?.quantity}</TableCell>
                    <TableCell>{item?.service_description_english}</TableCell>
                    <TableCell>{item?.net_amount}</TableCell>
                    <TableCell>{item?.invoice_status}</TableCell>
                  
                  </TableRow>
                ))}
              </MuiTable>
            </>
          ) : (
            <NoData value={t('used services')} />
          )} */
}
// {singlePackageServicesList?.length !== 0 ? (
//   <MuiTable headlist={serviceTitles}>
//     {singlePackageServicesList?.map((item, index) => {
//       var isDisable =
//         item?.type === 'Package' ||
//         (appointmentData?.patient_type === 'Insurance' && item?.approval_status === 'Completed');
//       return (
//         <TableRow hover key={item?.id}>
//           <TableCell>{item?.code}</TableCell>
//           <TableCell>
//             {item?.type !== 'Consultation' ? (
//               <TableTextField
//                 value={Math.round(item?.quantity)}
//                 size="small"
//                 type="number"
//                 disabled={isDisable}
//                 isdisable={isDisable}
//                 // && item?.package_id
//                 onChange={(e) => handleQty(e, item, index)}
//               />
//             ) : (
//               item?.quantity
//             )}
//           </TableCell>
//           <TableCell>{item?.english_description}</TableCell>
//           <TableCell>{item?.quantity * item?.price}</TableCell>
//           <TableCell>
//             {appointmentData?.patient_type === 'Insurance' && (item?.approval_status || 'Pending')}
//           </TableCell>
//           <TableCell align="center">
//             <IconButton
//               onClick={() => {
//                 setActionId(item);
//                 setOpenDelete(true);
//               }}
//             >
//               <DeleteIcon />
//             </IconButton>
//           </TableCell>
//         </TableRow>
//       );
//     })}
//   </MuiTable>
// ) : (
//   <NoData value={t('new services')} />
// )}
// {patientUsedServicesList?.length !== 0 ? (
//   <>
//     <MuiTable headlist={usedTitles}>
//       {patientUsedServicesList?.map((item, index) => (
//         <TableRow hover key={item?.id}>
//           <TableCell>
//             {item?.invoice_number
//               ? item?.invoice_number
//               : item?.performa_number
//               ? item?.performa_number
//               : item?.draft_number}
//           </TableCell>
//           <TableCell>{item?.code}</TableCell>
//           <TableCell>{item?.quantity}</TableCell>
//           <TableCell>{item?.service_description_english}</TableCell>
//           <TableCell>{item?.net_amount}</TableCell>
//           <TableCell>{item?.invoice_status}</TableCell>
//           <TableCell>
//           {appointmentData?.patient_type === 'Insurance' &&
//             (item?.checkbox_status ? item?.approval_status : item?.approval)}
//         </TableCell>
//         </TableRow>
//       ))}
//     </MuiTable>
//   </>
// ) : (
//   <NoData value={t('used services')} />
// )}
