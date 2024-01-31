import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { CreateInvoiceInOrder, CreateSOInvoice, GetInvoiceServicesTable } from '../config/CreateInvoiceApi';
import CashTop from './CashTop';
import CreateCashServiceTable from './CreateCashServiceTable';
import { handleCreateInvTable } from '../config/CreateInvoiceSlice';
import { getFixedAmount } from 'src/constants/helper';
import { TableTextField } from 'src/features/Inventory/styles';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { toast } from 'react-toastify';
import { useRef } from 'react';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import InvioceSplitPaymentModal from '../InvioceSplitPaymentModal';
import MuiSelect from 'src/components/form/MuiSelect';
import CreateInvoiceServicesSideModal from '../components/CreateInvoiceServicesSideModal';
import { GetPaidByCreditCompany } from 'src/features/billing/config/BillingApi';

const CreateCashInvoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef();
  const { state } = useLocation();
  const { invoiceDataObj } = useSelector((state) => state.CreateInvoiceSlice);
  const { creditCompaniesList } = useSelector((state) => state.BillingSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_item } = roleHasPermissionList;
  console.log(invoiceDataObj);

  const [creditAmt, setCreditAmt] = useState(0);
  const [receiptAmt, setReceiptAmt] = useState(0);
  const [paymentReference, setPaymentReference] = useState(null);
  const [invoiceComment, setInvoiceComment] = useState('');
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

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.invBody) {
      dispatch(CreateSOInvoice(state?.invBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setInvoiceComment('');
            const billBody = {
              appointment_id: data?.data?.id,
              business_unit_id: userData?.default_login_business_unit_id,
              bill_type: 'Cash',
              practitioner_id: data?.data?.staff_id,
              patient_id: data?.data?.patient_id,
              gender: data?.data?.patient_information?.gender,
            };

            dispatch(GetInvoiceServicesTable(billBody))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  dispatch(
                    handleCreateInvTable({
                      check: 'cashEdit',
                    })
                  );
                }
              });
          }
        });
    }
  }, []);

  useEffect(() => {
    // setReceiptAmt(invoiceDataObj?.receipt_amount);
    // if (paymentMethod === 'Split Payment') {
    //   setSplitValue({
    //     sp_1: '',
    //     sp_1_amt: '',
    //     sp_2: '',
    //     sp_2_amt: '',
    //   });
    // }
    // setPaymentMethod('');
  }, [invoiceDataObj?.receipt_amount]);

  const handleUseCredit = (e) => {
    const { value } = e.target;
    const val = parseFloat(value);
    if (value.charAt(0) !== '-' && value !== '') {
      var finalAmt = parseFloat(invoiceDataObj?.net_amount);
      var availableAmt = parseFloat(invoiceDataObj?.advance_balance);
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
      } else {
        if (val > availableAmt) {
          finalCreditAmount = availableAmt;
        } else {
          finalCreditAmount = value;
        }
        reciptAmt = finalAmt - finalCreditAmount;
        setCreditAmt(finalCreditAmount);
        setReceiptAmt(reciptAmt);
      }
    } else {
      setCreditAmt(0);
      setReceiptAmt(finalAmt);
    }
  };

  const createInvoice = () => {
    var arr1 = [];
    var arr2 = [];
    // var newReceipt = parseFloat(invoiceDataObj?.net_amount) - parseFloat(creditAmt);
    invoiceDataObj?.services?.map((item) => {
      if (item?.checkbox_status) {
        arr1.push(item);
      } else {
        arr2.push(item);
      }
    });

    var invInfoObj = {
      gross_amount: invoiceDataObj?.gross_amount,
      discount_amount: invoiceDataObj?.discount_amount,
      net_before_vat: invoiceDataObj?.net_before_vat,
      tax: invoiceDataObj?.tax,
      net_amount: invoiceDataObj?.net_amount,
      // receipt_amount: paidByCreditCompanyObj?.id ? newReceipt : receiptAmt,
      receipt_amount: paidByCreditCompanyObj?.id ? 0 : receiptAmt,
      citizen_vat_exemption: invoiceDataObj?.citizen_vat_exemption,
      credit_applied: creditAmt,
      credit_by_id: paidByCreditCompanyObj?.id || null,
      payment_method: Number(receiptAmt) > 0 ? paymentMethod : '',
      payment_transaction_id: Number(receiptAmt) > 0 ? paymentReference : '',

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
      appointment_id: invoiceDataObj?.id,
      patient_id: invoiceDataObj?.patient_id,
      staff_id: invoiceDataObj?.staff_id,
      sub_specialty_id: invoiceDataObj?.sub_specialty_id,
      patient_type: invoiceDataObj?.patient_type,
      patient_mrn: invoiceDataObj?.patient_information?.patient_mrn,
      invoice_service: arr1,
      billing: arr2,
      invoice_information: invInfoObj,
      comment: invoiceComment || '',
      cash_customer_id: invoiceDataObj?.cash_customer?.id,
      ins_credit_customer_id: paidByCreditCompanyObj?.id || '',
    };

    dispatch(CreateInvoiceInOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/billings/0');
        }
      });
  };

  const handleInvoiceCreate = () => {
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

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/billings/0" />
          <HeadTitle>{t('Create Cash Invoice')}</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {/* <InvoiceDetailView selectedItem={invoiceDataObj} isStatus={false} /> */}
            <CashTop selectedItem={invoiceDataObj} isStatus={false} />
          </Grid>
          <Grid item xs={12}>
            <CreateCashServiceTable setCreditAmt={setCreditAmt} />
          </Grid>
          {invoice_add_item?.add && (
            <Grid item xs={12}>
              <CreateInvoiceServicesSideModal invType="cashEdit" invoiceDataObj={invoiceDataObj} />
            </Grid>
          )}
          <Grid item xs={12}>
            <Box sx={calcWrapper}>
              <Box className="calclbl">
                <Box>Gross Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.gross_amount)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Discount Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.discount_amount)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Total Before VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.net_before_vat)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Total VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.tax)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Citizen VAT Exemption</Box>
                <Box className="calcvalue">{invoiceDataObj?.citizen_vat_exemption}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Net Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.net_amount)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Available Credit</Box>
                <Box className="calcvalue">{invoiceDataObj?.advance_balance}</Box>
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
                      setPaidByCreditCompany(newValue);
                      if (newValue) setReceiptAmt(0);
                      else setReceiptAmt(invoiceDataObj?.receipt_amount);
                    }}
                    value={paidByCreditCompanyObj}
                    changehandler={(newValue) => {
                      setPaidByCreditCompanyObj(newValue);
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
                          var isValue = parseInt(value) || 0;
                          if (isValue <= parseInt(invoiceDataObj?.net_amount)) {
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
                        changeHandler={(newValue) => setPaymentMethod(newValue)}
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
                          setPaymentReference(e.target.value);
                        }}
                      />
                    </Box>
                  </Box>
                </>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} align="right">
            <Button
              variant="contained"
              type="button"
              id="move_forward"
              size="medium"
              sx={moveForwardStyle}
              onClick={() => handleInvoiceCreate()}
            >
              Save as Draft
            </Button>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="comment"
              label={t('Comment')}
              rows={3}
              multiline={true}
              inputValue={invoiceComment}
              changehandler={(newValue) => {
                setInvoiceComment(newValue);
              }}
            />
          </Grid>
        </Grid>
      </Box>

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

export default CreateCashInvoice;

export const moveForwardStyle = {
  width: '9rem',
  height: '2.5rem',
  textSize: '13px',
  textTransform: 'capitalize',
};

const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  backgroundColor: '#fff',
  padding: '13px',
};

export const calcWrapper = {
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
  alignItems: 'flex-end',
  textAlign: 'right',
  lineHeight: '1.57143',
  fontSize: '1rem',
  fontWeight: '400',
  overflow: 'hidden',
  color: 'rgb(99, 115, 129)',
  fontSize: '14px',

  '.calclbl': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: '0 5px',
  },
  '.calcvalue': {
    width: '168px',
    fontWeight: '600',
    lineHeight: '1.57143',
    fontSize: '0.875rem',
    marginLeft: '3rem',
  },
};
