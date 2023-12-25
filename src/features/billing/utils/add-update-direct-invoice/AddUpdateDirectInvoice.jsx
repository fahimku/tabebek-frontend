import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  CircularProgress,
  Grid,
  MenuItem,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useNavigate, useParams } from 'react-router-dom';
import MuiDatePicker from '../../../../components/form/MuiDatePicker';
import MuiAutoComplete from '../../../../components/form/MuiAutoComplete';
import { useDispatch, useSelector } from 'react-redux';
import {
  // ApproveInvoice,
  // CreatePerformaTaxInvoice,
  EditInvoiceInDraft,
  GetPaidByCreditCompany,
  GetSearchPatients,
  // ViewPerformaTaxInvoice,
} from '../../config/BillingApi';
import { currentTime, debounceFunc, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { useForm } from 'react-hook-form';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import DirectInvoiceView from './DirectInvoiceView';
import DirectInvoiceTable from './DirectInvoiceTable';
import DirectInvoiceActivityLogs from './DirectInvoiceActivityLogs';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import DirectInvoiceSideModal from './direct-inv-side-modal/DirectInvoiceSideModal';
import { TableTextField } from 'src/features/Inventory/styles';
import MuiSelect from 'src/components/form/MuiSelect';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import { calcWrapper, moveForwardStyle } from '../../create-invoice/cash-create/CreateCashInvoice';
import InvioceSplitPaymentModal from '../../create-invoice/InvioceSplitPaymentModal';
import { handleDirectInvTable, handleDirectInvoiceStatus } from './config/DirectInvoiceSlice';
import { ApproveDirectInvoice, CreateDirectInvoice, SingleDirectInvoiceView } from './config/DirectInvoiceApi';
import { toast } from 'react-toastify';
import NoData from 'src/components/ui/NoData';
import { handleInvActivityLogs } from '../../config/BillingSlice';

const AddUpdateDirectInvoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const patientRef = useRef();
  const fetchDataRef = useRef(false);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      direct_inv_code: '',
      patient_id: '',
      show_time_date: false,
      posting_date: getToday(),
      posting_time: currentTime(),
      directInvComment: '',
    },
  });
  const { creditCompaniesList } = useSelector((state) => state?.BillingSlice);
  const { directInvoiceObj, directInvoiceStatus } = useSelector((state) => state?.DirectInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  console.log(directInvoiceObj);

  const [patientList, setPatientList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [creditAmt, setCreditAmt] = useState(0);
  const [receiptAmt, setReceiptAmt] = useState(0);
  const [availableCredit, setAvailableCredit] = useState(0);
  const [paymentReference, setPaymentReference] = useState(null);
  const [showSplitModal, setShowSplitModal] = useState(false);

  const [paidByCreditCompany, setPaidByCreditCompany] = useState('');
  const [paidByCreditCompanyObj, setPaidByCreditCompanyObj] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [splitValue, setSplitValue] = useState({
    sp_1: '',
    sp_1_amt: '',
    sp_2: '',
    sp_2_amt: '',
  });

  const handleChangeToDraftStatus = () => dispatch(handleDirectInvoiceStatus(true));

  useEffect(() => {
    // if (fetchDataRef.current) return;
    // fetchDataRef.current = true;
    dispatch(handleDirectInvTable());
    if (id) {
      dispatch(SingleDirectInvoiceView(id))
        .unwrap()
        .then(({ data: { data } }) => {
          var dateSplit = data?.create_date?.split(' ');

          setValue('posting_date', dateSplit[0]);
          setValue('posting_time', dateSplit[1]);
          setValue('direct_inv_code', data?.draft_number);
          setValue('patient_id', {
            ...data?.patient_information,
            name: `${data?.patient_information?.patient_mrn || ''} ${data?.patient_information?.first_name || ''} ${
              data?.patient_information?.family_name || ''
            }`,
          });
          var newAdvance =
            parseFloat(data?.advance_balance) - parseFloat(data?.cash_invoice_information?.credit_applied);
          if (data?.coinsurance_by_information) {
            setPaidByCreditCompany(data?.coinsurance_by_information?.name);
            setPaidByCreditCompanyObj(data?.coinsurance_by_information);
          }
          setAvailableCredit(newAdvance);
          setCreditAmt(data?.cash_invoice_information?.credit_applied);
          setPaymentMethod(data?.cash_invoice_information?.payment_method);
          setPaymentMethod(data?.cash_invoice_information?.payment_method);
          setReceiptAmt(data?.cash_invoice_information?.receipt_amount);
          setPaymentReference(data?.cash_invoice_information?.payment_transaction_id);
          setSplitValue({
            sp_1: data?.cash_invoice_information?.split_payment_method_one,
            sp_1_amt: data?.cash_invoice_information?.split_payment_method_one_amount,
            sp_2: data?.cash_invoice_information?.split_payment_method_two,
            sp_2_amt: data?.cash_invoice_information?.split_payment_method_two_amount,
          });
          dispatch(
            handleDirectInvTable({
              check: 'cashEdit',
            })
          );
        });
    }
  }, []);

  useEffect(() => {
    if (!id) {
      setReceiptAmt(directInvoiceObj?.receipt_amount);
      if (paymentMethod === 'Split Payment') {
        setSplitValue({
          sp_1: '',
          sp_1_amt: '',
          sp_2: '',
          sp_2_amt: '',
        });
      }
      setPaymentMethod('');
    }
  }, [directInvoiceObj?.receipt_amount]);

  useEffect(() => {
    if (!id) {
      dispatch(RandomGeneratedCode('invoice_draft_number'))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) setValue('direct_inv_code', data?.data?.code);
        });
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
              setPatientList(data?.data);
              setLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    // handleChangeToDraftStatus();

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `patient_Name_id`,
          newLog: `Patient Changed from ${directInvoiceObj?.patient_information?.first_name} to ${newValue?.first_name} `,
        })
      );
    }
    setValue('patient_id', newValue);
  };

  const handleUseCredit = (e) => {
    const { value } = e.target;
    handleChangeToDraftStatus();
    const val = parseFloat(value);
    if (value.charAt(0) !== '-' && value !== '') {
      var finalAmt = parseFloat(directInvoiceObj?.net_amount);
      var availableAmt = parseFloat(directInvoiceObj?.advance_balance);
      var finalCreditAmount = 0;
      var reciptAmt = 0;

      if (availableAmt > finalAmt) {
        if (val > availableAmt) finalCreditAmount = finalAmt;
        else if (val > finalAmt) {
          finalCreditAmount = finalAmt;
        } else finalCreditAmount = value;
        reciptAmt = finalAmt - finalCreditAmount;
        setCreditAmt(finalCreditAmount);
        setReceiptAmt(reciptAmt);
        if (id) {
          dispatch(
            handleInvActivityLogs({
              check: 'addUpdate',
              id: `use_credit`,
              newLog: `New Credit used ${finalCreditAmount} and receipt amount is ${creditAmt} `,
            })
          );
        }
      } else {
        if (val > availableAmt) {
          finalCreditAmount = availableAmt;
        } else {
          finalCreditAmount = value;
        }
        reciptAmt = finalAmt - finalCreditAmount;
        setCreditAmt(finalCreditAmount);
        setReceiptAmt(reciptAmt);
        if (id) {
          dispatch(
            handleInvActivityLogs({
              check: 'addUpdate',
              id: `use_credit`,
              newLog: `credit used ${finalCreditAmount} and receipt amount is ${creditAmt} `,
            })
          );
        }
      }
    } else {
      setCreditAmt(0);
      setReceiptAmt(finalAmt);
      if (id) {
        dispatch(
          handleInvActivityLogs({
            check: 'addUpdate',
            id: `use_credit`,
            newLog: `credit used ${finalCreditAmount} and receipt amount is ${creditAmt} `,
          })
        );
      }
    }
  };

  const createInvoice = () => {
    var arr1 = [];
    var arr2 = [];
    directInvoiceObj?.services?.map((item) => {
      if (item?.checkbox_status) {
        arr1.push({
          ...item,
          classification: item?.classification_information?.name,
        });
      } else {
        arr2.push({
          ...item,
          classification: item?.classification_information?.name,
        });
      }
    });

    if (id) {
      const body = {
        id,
        obj: {
          cash_invoice_id: directInvoiceObj?.cash_invoice_information?.id,
          patient_id: directInvoiceObj?.patient_id,
          credit_by_id: paidByCreditCompanyObj?.id || null, //co-insurance-by-info
          gross_amount: directInvoiceObj?.gross_amount,
          discount_amount: directInvoiceObj?.discount_amount,
          net_before_vat: directInvoiceObj?.net_before_vat,
          tax: directInvoiceObj?.tax,
          citizen_vat_exemption: directInvoiceObj?.cash_invoice_information?.citizen_vat_exemption,
          net_amount: directInvoiceObj?.cash_invoice_information?.net_amount,
          credit_applied: creditAmt,
          // receipt_amount: paidByCreditCompanyObj?.id ? newReceipt : receiptAmt,
          receipt_amount: paidByCreditCompanyObj?.id ? 0 : receiptAmt,
          payment_method: paymentMethod,
          payment_transaction_id: paymentReference,

          split_payment_method_one: splitValue?.sp_1,
          split_payment_method_two: splitValue?.sp_2,
          split_payment_method_one_amount: splitValue?.sp_1_amt,
          split_payment_method_two_amount: splitValue?.sp_2_amt,

          patient_share_not_approved_services: '',
          vat_on_unapproved_services: '',
          invoice_type: directInvoiceObj?.invoice_type,
          invoice_service: arr1,
          comment: watch('directInvComment') || '',
          activity_log: [],
          cash_customer_id: '',
        },
      };
      // console.log(body);
      dispatch(EditInvoiceInDraft(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleDirectInvTable());
            dispatch(handleDirectInvoiceStatus(false));
            navigate('/billings/1');
          }
        });
    } else {
      var invInfoObj = {
        gross_amount: directInvoiceObj?.gross_amount,
        discount_amount: directInvoiceObj?.discount_amount,
        net_before_vat: directInvoiceObj?.net_before_vat,
        tax: directInvoiceObj?.tax,
        net_amount: directInvoiceObj?.net_amount,
        receipt_amount: paidByCreditCompanyObj?.id ? 0 : receiptAmt,
        citizen_vat_exemption: directInvoiceObj?.citizen_vat_exemption,
        credit_applied: creditAmt,
        credit_by_id: paidByCreditCompanyObj?.id || null,
        payment_method: paymentMethod,
        payment_transaction_id: paymentReference,

        availabe_credit: '',
        split_payment_method_one: splitValue?.sp_1,
        split_payment_method_two: splitValue?.sp_2,
        split_payment_method_one_amount: splitValue?.sp_1_amt,
        split_payment_method_two_amount: splitValue?.sp_2_amt,
        patient_share_not_approved_services: '',
        vat_on_unapproved_services: '',
        co_insurance: '',
        vat_on_co_insurance: '',
        insurance_credit_receivable: '',
        vat_on_insurance_credit_receivable: '',
        net_insurance_credit_receivable: '',
        co_insurance_by: '',
        policy_id: null,
        coInsurance: null,
        coInsuranceMax: null,
        class_id: null,
        insurance_id: null,
      };

      const body = {
        // appointment_id: directInvoiceObj?.id,
        patient_id: watch('patient_id')?.id,
        // staff_id: directInvoiceObj?.staff_id,
        // sub_specialty_id: directInvoiceObj?.sub_specialty_id,
        patient_type: watch('patient_id')?.bill_type,
        patient_mrn: watch('patient_id')?.patient_mrn,
        invoice_type: 'Invoice',
        invoice_service: arr1,
        billing: arr2,
        invoice_information: invInfoObj,
        comment: watch('directInvComment') || '',
        cash_customer_id: '',
      };
      dispatch(CreateDirectInvoice(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleDirectInvTable());
            navigate('/billings/1');
          }
        });
    }
  };

  const handleCreateDirectInvoice = () => {
    if (paidByCreditCompany !== '') {
      createInvoice();
    } else {
      if (Number(receiptAmt) > 0) {
        if (!paymentMethod) toast.warn('Select payment method.');
        else if (paymentMethod !== 'Cash' && !paymentReference) toast.warn('Please add payment reference.');
        else createInvoice();
      } else {
        createInvoice();
      }
    }
  };

  const handlePerformaApprove = () => {
    const body = {
      invoiceIds: [id],
      comment: watch('directInvComment') || '',
      activity_log: [],
    };
    dispatch(ApproveDirectInvoice(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) navigate('/billings/1');
      });
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop={0}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleCreateDirectInvoice(data))}
      >
        <Grid item xs={12} md={7}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="direct_inv_code"
                label={t('Code')}
                disabled={true}
                type="number"
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                ref={patientRef}
                name="patient_id"
                label={t('patient_name')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                placeholder="Search patient by name/ MRN/ Phone/ ID"
                list={patientList}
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

            <PermissionsGate access={draft_invoice?.add}>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="show_time_date"
                  label="Edit date and time?"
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
                readOnly={!watch('show_time_date')}
                inputFormat="dd-MM-yyyy"
                handleChange={(newValue) => {
                  if (id) {
                    dispatch(
                      handleInvActivityLogs({
                        check: 'addUpdate',
                        id: `date_Name_id`,
                        newLog: `Created Date Changed from ${
                          directInvoiceObj?.posting_date ? getDateFormate(new Date(directInvoiceObj?.posting_date)) : ''
                        } to ${getDateFormate(newValue)} `,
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
                disabled={!watch('show_time_date')}
                required={false}
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleInvActivityLogs({
                        check: 'addUpdate',
                        id: `time_Name_id`,
                        newLog: `Created Time Changed from ${directInvoiceObj?.posting_time} to ${newValue} `,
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
        <Grid
          item
          xs={12}
          md={5}
          sx={{
            marginTop: { xs: 0, md: '-3.6rem' },
          }}
        >
          <DirectInvoiceView selectedPatient={watch('patient_id')} />
        </Grid>
        <Grid item xs={12}>
          {directInvoiceObj?.services?.length !== 0 ? (
            <DirectInvoiceTable setCreditAmt={setCreditAmt} directInvoiceObj={directInvoiceObj} />
          ) : (
            <NoData value={t('Services')} />
          )}
        </Grid>
        <Grid item xs={12}>
          {watch('patient_id')?.id && <DirectInvoiceSideModal patientData={watch('patient_id')} />}
        </Grid>

        <Grid item xs={12}>
          <Box sx={calcWrapper}>
            <Box className="calclbl">
              <Box>Gross Amount</Box>
              <Box className="calcvalue">{getFixedAmount(directInvoiceObj?.gross_amount)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Discount Amount</Box>
              <Box className="calcvalue">{getFixedAmount(directInvoiceObj?.discount_amount)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Total Before VAT</Box>
              <Box className="calcvalue">{getFixedAmount(directInvoiceObj?.net_before_vat)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Total VAT</Box>
              <Box className="calcvalue">{getFixedAmount(directInvoiceObj?.tax)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Citizen VAT Exemption</Box>
              <Box className="calcvalue">{directInvoiceObj?.citizen_vat_exemption}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Net Amount</Box>
              <Box className="calcvalue">{getFixedAmount(directInvoiceObj?.net_amount)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Available Credit</Box>
              <Box className="calcvalue">{directInvoiceObj?.advance_balance}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Use Credit</Box>
              <Box className="calcvalue">
                <TableTextField
                  size="small"
                  type="number"
                  width="100%"
                  height="auto"
                  textAlign="right"
                  value={creditAmt}
                  onChange={(e) => handleUseCredit(e)}
                />
              </Box>
            </Box>
            <Box className="calclbl">
              <Box>Credit Company Paid</Box>
              <Box className="calcvalue">
                <MuiAutoComplete
                  label=""
                  name="country_id"
                  placeholder="Choose"
                  list={creditCompaniesList}
                  onOpen={() => {
                    if (creditCompaniesList?.length === 0) {
                      dispatch(GetPaidByCreditCompany());
                    }
                  }}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.name || ''}
                  inputValue={paidByCreditCompany}
                  onInputChange={(newValue) => {
                    handleChangeToDraftStatus();
                    setPaidByCreditCompany(newValue);
                    if (paymentMethod === 'Split Payment') {
                      setSplitValue({
                        sp_1: '',
                        sp_1_amt: '',
                        sp_2: '',
                        sp_2_amt: '',
                      });
                      setPaymentMethod('');
                    }
                    if (newValue) setReceiptAmt(0);
                    else setReceiptAmt(directInvoiceObj?.receipt_amount);
                  }}
                  value={paidByCreditCompanyObj}
                  changehandler={(newValue) => {
                    setPaidByCreditCompanyObj(newValue);
                    if (id) {
                      dispatch(
                        handleInvActivityLogs({
                          check: 'addUpdate',
                          id: `credit_company_paid`,
                          newLog: `Credit Company changed from ${directInvoiceObj?.credit_company_information?.name} to ${newValue?.name}.`,
                        })
                      );
                    }
                  }}
                />
              </Box>
            </Box>

            {(paidByCreditCompany === '' || paidByCreditCompany === null) && (
              <>
                <Box className="calclbl">
                  <Box>Receipt Amount</Box>
                  <Box className="calcvalue">
                    <TableTextField
                      size="small"
                      type="number"
                      width="100%"
                      height="auto"
                      textAlign="right"
                      //helperText="less than net amount"
                      sx={{
                        '.MuiFormHelperText-root': {
                          margin: '0 !important',
                          textAlign: 'right !important',
                        },
                      }}
                      value={Number(getFixedAmount(receiptAmt)).toString()}
                      onChange={(e) => {
                        const { value } = e.target;
                        handleChangeToDraftStatus();
                        var isValue = parseInt(value) || 0;
                        if (isValue <= parseInt(directInvoiceObj?.net_amount)) {
                          setReceiptAmt(value);
                          if (paymentMethod === 'Split Payment') {
                            setSplitValue({
                              sp_1: '',
                              sp_1_amt: '',
                              sp_2: '',
                              sp_2_amt: '',
                            });
                            setPaymentMethod('');
                          }

                          dispatch(
                            handleInvActivityLogs({
                              check: 'addUpdate',
                              id: `receipt_amount`,
                              newLog: `Receipt amount changed from ${directInvoiceObj?.receipt_amount} to ${value}.`,
                            })
                          );
                        }
                      }}
                    />
                  </Box>
                </Box>
                <Box className="calclbl">
                  <Box>Payment Method</Box>
                  <Box className="calcvalue">
                    <MuiSelect
                      label=""
                      disabled={receiptAmt <= 0}
                      value={paymentMethod}
                      changeHandler={(newValue) => {
                        handleChangeToDraftStatus();
                        setPaymentMethod(newValue);
                        if (id) {
                          dispatch(
                            handleInvActivityLogs({
                              check: 'addUpdate',
                              id: `payment_method`,
                              newLog: `Payment Method changed from ${directInvoiceObj?.cash_invoice_information?.payment_method} to ${newValue}.`,
                            })
                          );
                        }
                      }}
                    >
                      <MenuItem value="">Choose</MenuItem>
                      {paymentMethodsList?.map((item) => (
                        <MenuItem
                          value={item}
                          onClick={(e) => {
                            if (e.target.innerText === 'Split Payment') setShowSplitModal(true);
                          }}
                        >
                          {item}
                        </MenuItem>
                      ))}
                    </MuiSelect>
                  </Box>
                </Box>
                <Box className="calclbl">
                  <Box>Payment Reference</Box>
                  <Box className="calcvalue">
                    <TableTextField
                      size="small"
                      width="100%"
                      height="auto"
                      value={paymentReference}
                      onChange={(e) => {
                        e.preventDefault();
                        handleChangeToDraftStatus();
                        setPaymentReference(e.target.value);
                        if (id) {
                          dispatch(
                            handleInvActivityLogs({
                              check: 'addUpdate',
                              id: `payment_ref`,
                              newLog: `Payment reference ${e.target.value}`,
                            })
                          );
                        }
                      }}
                    />
                  </Box>
                </Box>
              </>
            )}
          </Box>
        </Grid>

        <Grid item xs={12} align="right">
          {!directInvoiceStatus && approve_invoice?.add && id ? (
            <MuiSubmitBtn
              type="button"
              variant="contained"
              width="9rem"
              text="Save as approve"
              onClick={() => handlePerformaApprove()}
            />
          ) : (
            (directInvoiceStatus || draft_invoice?.edit) && (
              <MuiSubmitBtn
                type="submit"
                variant="contained"
                width="9rem"
                disabled={!watch('patient_id')?.id || directInvoiceObj?.services?.length === 0}
                text="save as draft"
              />
            )
          )}
        </Grid>

        <Grid item xs={12}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <Typography>Comments & Logs</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="directInvComment"
                label={t('Comment')}
                rows={3}
                multiline={true}
                changehandler={(newValue) => {
                  handleChangeToDraftStatus();
                  setValue('directInvComment', newValue);
                }}
              />
              <DirectInvoiceActivityLogs />
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
      {showSplitModal && (
        <InvioceSplitPaymentModal
          splitValue={splitValue}
          setSplitValue={setSplitValue}
          rValue={parseFloat(receiptAmt) || 0}
          changMethod={setPaymentMethod}
          open={showSplitModal}
          close={() => setShowSplitModal(false)}
        />
      )}
    </>
  );
};

export default AddUpdateDirectInvoice;

// PerformaCalcItemsList?.map((item) => {
//   serviceArr.push({
//     service_code: '',
//     service_description_english: item?.service_description_english || '',
//     quantity: item?.quantity || 0,
//     price: item?.unit_price || 0,
//     gross_amount: item?.gross_amt,
//     discount_amount: item?.discount_amount,
//     net_before_vat: item?.before_vat_amt,
//     vat_amount: item?.vat_on_insurance_credit_receivable,
//     net_amount: item?.net_amount,
//     co_insurance: item?.co_insurance,
//     vat_on_co_insurance: item?.vat_on_co_insurance,
//     citizen_vat_exemption: item?.citizen_vat_exemption,
//     insurance_credit_receivable: item?.insurance_credit_receivable,
//     vat_on_insurance_credit_receivable: item?.vat_on_insurance_credit_receivable,
//     vat_exemption_insurance_credit_receivable: item?.vat_exemption_insurance_credit_receivable,
//     net_insurance_credit_receivable: item?.net_insurance_credit_receivable,
//   });
// });

// {
//   service_code: item?.service_code,
//   service_description_english: item?.service_description_english,
//   quantity: item?.quantity,
//   price: item?.price,
//   gross_amount: item?.gross_amount,
//   discount_amount: item?.discount_amount,
//   net_before_vat: item?.net_before_vat,
//   vat_amount: item?.vat_amount,
//   net_amount: item?.net_amount,
//   co_insurance: item?.quantity,
//   insurance_credit_receivable: item?.quantity,
//   vat_on_insurance_credit_receivable: item?.quantity,
//   vat_on_co_insurance: item?.quantity,
//   net_insurance_credit_receivable: item?.quantity,
//   vat_exemption_insurance_credit_receivable: item?.quantity,
//   citizen_vat_exemption: item?.quantity,
// }
