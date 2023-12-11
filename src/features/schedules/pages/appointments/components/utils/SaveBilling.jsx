import React, { useEffect, useState } from 'react';
import { Grid, IconButton, Skeleton, TableCell, TableRow, ToggleButton, Typography } from '@mui/material';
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
import { BillServicePackages, GetPatientUsedServices } from '../../config/AppointmentApi';
import { TableTextField } from '../../../../../Inventory/styles';
import { toast } from 'react-toastify';
import MuiToggle from '../../../../../../components/ui/MuiToggle';
import MuiModal from 'src/components/ui/MuiModal';

const SaveBilling = () => {
  const dispatch = useDispatch();
  const {
    singlePackageServicesList,
    appointmentData,
    aptUniqueId,
    cheifComplaintList,
    icdCodeList,
    patientUsedServicesList,
    singleAppointment,
  } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services, appointment_chief_complaints, appointment_diagnosis_code } = roleHasPermissionList;
  // console.log(patientUsedServicesList);

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState('active');
  const [loading, setLoading] = useState(false);

  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const serviceTitles = [
    'Service Code',
    'quantity',
    'description',
    'net price',
    // appointmentData?.patient_type === "Insurance" && "Approval No.",
    appointmentData?.patient_type === 'Insurance' && 'Approval Status',
    'action',
  ];

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleConsentApiCall(false));
      dispatch(
        handleBillPackageService({
          check: 'remove',
          item: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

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
  //         dispatch(handleAptBillingList(data?.data));
  //         setLoading(false);
  //       });
  //   }
  // }, []);

  const handleQty = (e, item, index) => {
    const { value } = e.target;
    dispatch(
      handleBillPackageService({
        check: 'qty',
        index,
        item,
        value,
      })
    );
  };

  const handleUsedServices = () => {
    if (singleAppointment?.id) {
      dispatch(GetPatientUsedServices(singleAppointment?.id)).then(() => {
        setShow1('used');
      });
    }
  };

  const fetchData = () => {
    if (appointmentData?.patient_type !== 'Cash') {
      const body = {
        patient_id: appointmentData?.patient_id,
        bill_type: appointmentData?.patient_type,
        start_point: 0,
        limit: 10,
        type: 'Service',
        search: '',
        classification_id: '',
        sub_classification_id: '',
        service_type_id: {},
        sub_specialty_id: {},
        practitioner_id: appointmentData?.staff_id?.id,
        unique_id: aptUniqueId,
      };
      dispatch(BillServicePackages(body))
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
        // setShow(true);
      } else {
        toast.warn('Please first fill above data...!');
      }
    } else {
      if (appointmentData?.patient_type === 'Credit') {
        fetchData();
        // setShow(true);
      } else {
        setShow(true);
      }
    }
  };

  const usedTitles = [
    'Invoice',
    'Service Code',
    'quantity',
    'description',
    'net price',
    'status',
    // appointmentData?.patient_type === 'Insurance' && 'Approval Status',
  ];

  return (
    <>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12} md={6}>
          {appointment_chief_complaints?.view && <BillingCheifComplaints dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_diagnosis_code?.view && <BillingDiagnosisCode dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_services?.view && (
            <MuiToggle>
              <ToggleButton value="active" onClick={() => setShow1('active')}>
                {t('New services')}
              </ToggleButton>
              {singleAppointment?.id && (
                <ToggleButton value="used" onClick={() => handleUsedServices()}>
                  {t('Used services')}
                </ToggleButton>
              )}
            </MuiToggle>
          )}
        </Grid>
        <Grid item xs={12} md={6} align="right">
          {appointment_services?.view && appointment_services?.add && (
            // <MuiSubmitBtn
            //   text="Add Item"
            //   type="button"
            //   width="5rem"
            //   height="2rem"
            //   textSize="16px"
            //   startIcon={<AddIcon />}
            //   onClick={() => handleAddserviceBtn()}
            // />

            <MuiSubmitBtn text="Add Item" type="button" onClick={() => handleAddserviceBtn()} />
          )}
        </Grid>
        <Grid item xs={12}>
          {loading ? (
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
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>
                        {item?.service_type !== 'Consultation' ? (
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
                      <TableCell>{item?.service_description_english}</TableCell>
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
                    <TableCell>{item?.service_code}</TableCell>
                    <TableCell>{item?.quantity}</TableCell>
                    <TableCell>{item?.service_description_english}</TableCell>
                    <TableCell>{item?.net_amount}</TableCell>
                    <TableCell>{item?.invoice_status}</TableCell>
                    {/* <TableCell>
                      {appointmentData?.patient_type === 'Insurance' &&
                        (item?.checkbox_status ? item?.approval_status : item?.approval)}
                    </TableCell> */}
                  </TableRow>
                ))}
              </MuiTable>
            </>
          ) : (
            <NoData value={t('used services')} />
          )}
        </Grid>
      </Grid>
      {show && (
        <BillingServicesPackagesModal open={show} close={() => setShow(false)} pType={appointmentData?.patient_type} />
      )}

      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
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
