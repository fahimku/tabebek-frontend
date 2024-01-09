import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  CircularProgress,
  Grid,
  IconButton,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiIcon from 'src/components/ui/MuiIcon';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  CreateDraftReceipt,
  GetSearchPatients,
  ReceiptApprove,
  ReceiptDraft,
  SingleReceipt,
} from '../../../billing/config/BillingApi';
import {
  handleAdvanceReceiptList,
  handleInvActivityLogs,
  handleNewReceipt,
  handleReceiptStatus,
} from '../../../billing/config/BillingSlice';
import { handleBillPackageService } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { GetBusinessUnitStaff } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { toast } from 'react-toastify';
import { currentTime, debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import MuiSelect from 'src/components/form/MuiSelect';
import SplitPaymentModal from '../../../billing/utils/add-update-receipt/SplitPaymentModal';
import ReceiptActivityLogs from '../../../billing/utils/add-update-receipt/ReceiptActivityLogs';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PatientViewOnReceipt from '../../../billing/utils/add-update-receipt/PatientViewOnReceipt';
import ReceiptSideModal from '../../../billing/utils/add-update-receipt/side-modal/ReceiptSideModal';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { invoiceWrapper } from 'src/features/billing-new/invoices';

const AddUpdateServiceOrderPaymentsd = ({ setIsAdvanceReceipt }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const patientRef = useRef();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      patient_id: '',
      receipt_amount: 0,
      payment_method: null,
      payment_transaction_id: '',
      receipt_invoice: [],
      staff_id: '',
      show_time_date: false,
      posting_date: getToday(),
      posting_time: currentTime(),
      customer_id: '',
      sp_1: '',
      sp_1_amt: '',
      sp_2: '',
      sp_2_amt: '',
      receiptComment: '',
    },
  });

  const { searchPatientList, advanceReceiptList, receiptStatus, singleReceiptObj, invActivityLogArr } = useSelector(
    (state) => state.BillingSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_advance_payment, billing_approve_advance_payment, billing_delete_advance_payment } =
    roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [showSplitModal, setShowSplitModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [buStaffList, setBUStaffList] = useState([]);

  useEffect(() => {
    if (id) {
      dispatch(SingleReceipt(id))
        .unwrap()
        .then(({ data: { data } }) => {
          var dateSplit = data?.create_date?.split(' ');
          patientRef.current = data?.patient_information;
          setValue('patient_id', data?.patient_information);
          setValue('staff_id', data?.staff_information);
          setValue('posting_date', dateSplit[0]);
          setValue('posting_time', dateSplit[1]);
          setValue('receipt_amount', data?.receipt_amount);
          setValue('payment_method', data?.payment_method || '');
          setValue('payment_transaction_id', data?.payment_transaction_id);
          setValue('sp_1', data?.split_payment_method_one);
          setValue('sp_1_amt', data?.split_payment_method_one_amount);
          setValue('sp_2', data?.split_payment_method_two);
          setValue('sp_2_amt', data?.split_payment_method_two_amount);

          setIsAdvanceReceipt(data?.create_advance_receipt);
        });
    } else {
      dispatch(handleNewReceipt());
      const update = () => {
        setValue('posting_time', currentTime());
      };
      update();
      const intervalId = setInterval(update, 60000);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, []);

  const handleChangeToDraftStatus = () => {
    dispatch(handleReceiptStatus(true));
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(
          GetSearchPatients({
            search: patientRef.current,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    dispatch(
      handleAdvanceReceiptList({
        check: 'empty',
      })
    );
    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `patient_Name_id`,
          newLog: `Patient changed from ${singleReceiptObj?.patient_information?.first_name || ''} to ${
            newValue?.first_name || ''
          }.`,
        })
      );
    }
    handleChangeToDraftStatus();
  };

  const handleReceiptAmount = (newValue) => {
    setValue('receipt_amount', newValue);

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `receipt_Name_id`,
          newLog: `Receipt Amount changed from ${singleReceiptObj?.receipt_amount || ''} to ${newValue || ''}.`,
        })
      );
    }
    if (watch('payment_method') === 'Split Payment') {
      setValue('payment_method', '');
      setValue('sp_1', '');
      setValue('sp_1_amt', '');
      setValue('sp_2', '');
      setValue('sp_2_amt', '');
    }
    handleChangeToDraftStatus();
  };

  const handleAddUpdateReceipt = (data) => {
    var activity_log = [];
    var newArr = [];

    invActivityLogArr?.map((item) => {
      activity_log.push(item?.newLog);
    });

    advanceReceiptList?.map((item) => {
      if (item?.service_code) {
        newArr.push({
          id: id ? item?.mainId : '',
          service_id: item?.id,
          package_id: '',
        });
      } else {
        newArr.push({
          id: id ? item?.mainId : '',
          service_id: '',
          package_id: item?.id,
        });
      }
    });
    const body = {
      id,
      obj: {
        create_advance_receipt: true,
        patient_id: watch('patient_id')?.id,
        receipt_amount: watch('receipt_amount') || 0,
        advance_amount: 0,
        payment_method: watch('payment_method'),
        payment_transaction_id: watch('payment_transaction_id') || '',
        split_payment_method_one: watch('sp_1') || '',
        split_payment_method_one_amount: watch('sp_1_amt') || '',
        split_payment_method_two: watch('sp_2') || '',
        split_payment_method_two_amount: watch('sp_2_amt') || '',
        staff_id: watch('staff_id')?.id || '',
        receipt_invoice: [],
        advance_service: newArr || [],
        receipt_date: getDateFormate(new Date(watch('posting_date'))) || '',
        receipt_time: watch('posting_time') || '',
        insurance_credit_id: '',
        bill_type: watch('patient_id')?.bill_type || '',
        comment: watch('receiptComment') || '',
        activity_log: activity_log,
        allocated_amount: '',
        unallocated_amount: '',
      },
    };

    if (parseFloat(watch('receipt_amount')) <= 0) toast.warn('Please enter receipt amount.');
    else if (!watch('payment_method')) toast.warn('Select payment method.');
    else if (watch('payment_method') !== 'Cash' && !watch('payment_transaction_id'))
      toast.warn('Please add payment reference.');
    else if (id) {
      dispatch(ReceiptDraft(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) handleReset();
        });
    } else {
      dispatch(CreateDraftReceipt(body.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) handleReset();
        });
    }
  };

  const handleReceiptApprove = () => {
    const body = {
      approveIds: [
        {
          receipt_id: id,
          create_advance_receipt: true,
        },
      ],
    };
    dispatch(ReceiptApprove(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) handleReset();
      });
  };

  const handleReset = () => {
    setValue('receipt_amount', 0);
    dispatch(
      handleInvActivityLogs({
        check: 'stash',
      })
    );
    navigate('/billings/3');
    reset();
  };

  const handlePaymentType = (newValue) => {
    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `payment_method_Name_id`,
          newLog: `Payment Method changed from ${singleReceiptObj?.payment_method || ''} to ${newValue || ''}.`,
        })
      );
    }
    handleChangeToDraftStatus();
    if (newValue === 'Split Payment') setShowSplitModal(true);
  };

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/billings/3" />
            {id ? t('Update Payment') : t('New Payment')}
          </HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid
          container
          spacing={2}
          marginTop
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdateReceipt(data))}
        >
          <Grid item xs={12} md={7}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  ref={patientRef}
                  name="patient_id"
                  label={t('patient_name')}
                  disabled={viewOnly}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  placeholder="Search patient by name/ MRN/ Phone/ ID"
                  list={searchPatientList || []}
                  getOptionLabel={(option) => option?.name || ''}
                  onInputChange={(newValue) => {
                    patientRef.current = newValue;
                  }}
                  changehandler={(newValue) => handlePatient(newValue)}
                  handleKeyDown={(e) => handlePatientSearch(e)}
                  endIcon={loading && <CircularProgress color="inherit" size={20} />}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  name="staff_id"
                  label={t('Doctor')}
                  placeholder="Select Doctor"
                  disabled={viewOnly}
                  list={buStaffList}
                  getOptionLabel={(option) => option?.name || ''}
                  changehandler={(newValue) => {
                    if (id) {
                      dispatch(
                        handleInvActivityLogs({
                          check: 'addUpdate',
                          id: `staff_Name_id`,
                          newLog: `Practitioner changed from ${singleReceiptObj?.staff_information?.name || ''} to ${
                            newValue?.name || ''
                          }.`,
                        })
                      );
                    }
                    handleChangeToDraftStatus();
                  }}
                  onOpen={() => {
                    if (buStaffList?.length === 0) {
                      dispatch(GetBusinessUnitStaff())
                        .unwrap()
                        .then(({ data: { data } }) => {
                          setBUStaffList(data);
                        });
                    }
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>

              <PermissionsGate access={billing_delete_advance_payment?.add}>
                <Grid item xs={12}>
                  <MuiCheckBox
                    name="show_time_date"
                    label="Edit date and time?"
                    disabled={viewOnly}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
              </PermissionsGate>
              <Grid item xs={12} md={6}>
                <MuiDatePicker
                  name="posting_date"
                  label={t('Date')}
                  readOnly={!watch('show_time_date') || viewOnly}
                  inputFormat="dd-MM-yyyy"
                  handleChange={(newValue) => {
                    if (id) {
                      dispatch(
                        handleInvActivityLogs({
                          check: 'addUpdate',
                          id: `date_Name_id`,
                          newLog: `Created Date changed from ${
                            singleReceiptObj?.create_date ? getDateFormate(new Date(singleReceiptObj?.create_date)) : ''
                          } to ${getDateFormate(newValue) || ''}.`,
                        })
                      );
                    }
                    handleChangeToDraftStatus();
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="posting_time"
                  label={t('Time')}
                  type="time"
                  disabled={!watch('show_time_date') || viewOnly}
                  required={false}
                  changehandler={(newValue) => {
                    if (id) {
                      dispatch(
                        handleInvActivityLogs({
                          check: 'addUpdate',
                          id: `time_Name_id`,
                          newLog: `Created Time changed from ${singleReceiptObj?.receipt_time || ''} to ${
                            newValue || ''
                          }.`,
                        })
                      );
                    }
                    handleChangeToDraftStatus();
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="receipt_amount"
                  label={t('Amount')}
                  disabled={viewOnly}
                  type="number"
                  required={false}
                  changehandler={(newValue) => handleReceiptAmount(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiSelect
                  name="payment_method"
                  label={t('Payment Method')}
                  disabled={!watch('patient_id')?.id || viewOnly}
                  isRequired={false}
                  changeHandler={(newValue) => handlePaymentType(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {paymentMethodsList?.map((item) => (
                    <MenuItem value={item} onClick={(e) => handlePaymentType(e.target.innerText)}>
                      {t(item)}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="payment_transaction_id"
                  label={t('Reference Id')}
                  disabled={viewOnly}
                  required={false}
                  changehandler={(newValue) => {
                    if (id) {
                      dispatch(
                        handleInvActivityLogs({
                          check: 'addUpdate',
                          id: `payment_transaction_Name_id`,
                          newLog: `Reference ID changed from ${singleReceiptObj?.payment_transaction_id || ''} to ${
                            newValue || ''
                          }.`,
                        })
                      );
                    }

                    handleChangeToDraftStatus();
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={5}>
            <PatientViewOnReceipt viewObj={watch('patient_id')} selectedCustomer={watch('customer_id')} />
          </Grid>
          <Grid item xs={12}>
            {advanceReceiptList?.length !== 0 ? (
              <MuiTable headlist={serviceTitles}>
                {advanceReceiptList?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.service_code ? item?.service_code : item?.package_code}</TableCell>
                    <TableCell>
                      {item?.service_description_english
                        ? item?.service_description_english
                        : item?.package_description_english}
                    </TableCell>
                    <TableCell>{item?.net_amount ? item?.net_amount : item?.price}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        disabled={viewOnly}
                        onClick={() => {
                          if (id) {
                            dispatch(
                              handleInvActivityLogs({
                                check: 'addUpdate',
                                id: `delete_service_id`,
                                newLog: item?.service_description_english
                                  ? `Service ${item?.service_description_english} Deleted`
                                  : `Package ${item?.package_description_english} Deleted`,
                              })
                            );
                          }
                          dispatch(
                            handleAdvanceReceiptList({
                              check: 'remove',
                              item,
                              listType: item?.service_code ? 'Service' : 'Package',
                            })
                          );
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <NoData value={t('services')} />
            )}
          </Grid>

          {watch('patient_id')?.id && (
            <Grid item xs={12}>
              <ReceiptSideModal patientData={watch('patient_id')} />
            </Grid>
          )}

          {!viewOnly && (
            <Grid item xs={12} align="right">
              {!receiptStatus && billing_approve_advance_payment?.add && id ? (
                <MuiSubmitBtn
                  type="button"
                  variant="contained"
                  width="9rem"
                  text="Save as approve"
                  onClick={() => handleReceiptApprove()}
                />
              ) : (
                (receiptStatus || billing_draft_advance_payment?.add) && (
                  <MuiSubmitBtn
                    type="submit"
                    variant="contained"
                    width="9rem"
                    disabled={!watch('patient_id')?.id}
                    text="save as draft"
                  />
                )
              )}
            </Grid>
          )}

          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <Typography>Comments & Logs</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="receiptComment"
                  label={t('Comment')}
                  disabled={viewOnly}
                  rows={3}
                  multiline={true}
                  changehandler={(newValue) => {
                    handleChangeToDraftStatus();
                    setValue('receiptComment', newValue);
                  }}
                />
                <ReceiptActivityLogs />
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>
      </Box>
      {showSplitModal && (
        <SplitPaymentModal
          rValue={parseFloat(watch('receipt_amount'))}
          showValue={watch}
          changMethod={setValue}
          open={showSplitModal}
          close={() => setShowSplitModal(false)}
        />
      )}
    </>
  );
};

export default AddUpdateServiceOrderPaymentsd;

const serviceTitles = ['Service Code', 'description', 'net price', 'action'];
