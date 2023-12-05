import React, { useEffect, useState } from 'react';
import { Box, Button, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import InvoiceAddress from '../blocks/invoice-blocks/cash-invoice/InvoiceAddress';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import AddInvoiceItem from '../blocks/invoice-blocks/cash-invoice/AddInvoiceItem';
import { useDispatch, useSelector } from 'react-redux';
import { ApproveInvoice, EditInvoiceInDraft, GetPaidByCreditCompany, SingleInvoiceView } from '../config/BillingApi';
import InvoiceServiceTable from '../blocks/invoice-blocks/cash-invoice/InvoiceServiceTable';
import GoBack from 'src/components/ui/GoBack';
import { TableTextField } from 'src/features/Inventory/styles';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleInvActivityLogs, handleInvoiceStatus, handleInvoiceTable } from '../config/BillingSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import InvoiceActivityLogs from '../blocks/invoice-blocks/cash-invoice/InvoiceActivityLogs';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useRef } from 'react';
import { moveForwardStyle } from '../create-invoice/cash-create/CreateCashInvoice';
import InvoiceDetailView from '../blocks/invoice-blocks/InvoiceDetailView';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import MuiSelect from 'src/components/form/MuiSelect';
import InvioceSplitPaymentModal from '../create-invoice/InvioceSplitPaymentModal';

export const isInvoiceType = (type) => {
  switch (type) {
    case 'Cash':
      return 'Cash';
    case 'Insurance':
      return 'Insurance';
    case 'Credit':
      return 'Credit';
    case 'Cash Insurance':
      return 'Insurance';
    case 'Cash Credit':
      return 'Credit';
    case 'Credit Insurance':
      return 'Insurance';
    case 'Credit Performa':
      return 'Credit';
    case 'Insurance Performa':
      return 'Insurance';
  }
};

const UpdateCashInvoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef();
  const { id } = useParams();
  const { invoiceViewObj, logPurposeObj, creditCompaniesList, changeStatus, invActivityLogArr } = useSelector(
    (state) => state.BillingSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice, invoice_add_item } = roleHasPermissionList;

  const [creditAmt, setCreditAmt] = useState(0);
  const [availableCredit, setAvailableCredit] = useState(0);
  const [receiptAmt, setReceiptAmt] = useState(0);
  const [paymentReference, setPaymentReference] = useState(null);
  const [invoiceComment, setInvoiceComment] = useState('');

  const [paidByCreditCompany, setPaidByCreditCompany] = useState('');
  const [paidByCreditCompanyObj, setPaidByCreditCompanyObj] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showSplitModal, setShowSplitModal] = useState(false);

  const [splitValue, setSplitValue] = useState({
    sp_1: '',
    sp_1_amt: '',
    sp_2: '',
    sp_2_amt: '',
  });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) {
      dispatch(SingleInvoiceView(id))
        .unwrap()
        .then(({ data: { data } }) => {
          var newAdvance =
            parseFloat(data?.advance_balance) - parseFloat(data?.cash_invoice_information?.credit_applied);
          if (data?.coinsurance_by_information) {
            setPaidByCreditCompany(data?.coinsurance_by_information?.name);
            setPaidByCreditCompanyObj(data?.coinsurance_by_information);
          }
          setAvailableCredit(newAdvance);
          setCreditAmt(data?.cash_invoice_information?.credit_applied);
          setPaymentMethod(data?.cash_invoice_information?.payment_method || '');
          setPaymentMethod(data?.cash_invoice_information?.payment_method || '');
          setReceiptAmt(data?.cash_invoice_information?.receipt_amount);
          setPaymentReference(data?.cash_invoice_information?.payment_transaction_id);
          setSplitValue({
            sp_1: data?.cash_invoice_information?.split_payment_method_one,
            sp_1_amt: data?.cash_invoice_information?.split_payment_method_one_amount,
            sp_2: data?.cash_invoice_information?.split_payment_method_two,
            sp_2_amt: data?.cash_invoice_information?.split_payment_method_two_amount,
          });
          dispatch(
            handleInvoiceTable({
              check: 'cashEdit',
            })
          );
        });
    }
  }, []);

  useEffect(() => {
    if (!id) {
      setReceiptAmt(invoiceViewObj?.cash_invoice_information?.receipt_amount);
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
  }, [invoiceViewObj?.cash_invoice_information?.receipt_amount]);

  const handleUseCredit = (e) => {
    const { value } = e.target;
    const val = parseFloat(value) || 0;
    if (val >= 0) {
      var finalAmt = parseFloat(invoiceViewObj?.cash_invoice_information?.net_amount);
      var availableAmt = 0;
      var finalCreditAmount = 0;
      var reciptAmt = 0;
      if (val < parseFloat(invoiceViewObj?.advance_balance)) {
        availableAmt = getFixedAmount(parseFloat(invoiceViewObj?.advance_balance) - val);
        setAvailableCredit(availableAmt);
      }

      if (availableAmt > finalAmt) {
        if (val > availableAmt) finalCreditAmount = finalAmt;
        else if (val > finalAmt) {
          finalCreditAmount = finalAmt;
        } else finalCreditAmount = value;
        reciptAmt = finalAmt - finalCreditAmount;
        setCreditAmt(finalCreditAmount);
        setReceiptAmt(reciptAmt);
        dispatch(
          handleInvActivityLogs({
            check: 'addUpdate',
            id: `use_credit`,
            newLog: `New Credit used ${finalCreditAmount} and receipt amount is ${creditAmt} `,
          })
        );
      } else {
        if (val > availableAmt) {
          finalCreditAmount = availableAmt;
        } else {
          finalCreditAmount = value;
        }
        reciptAmt = finalAmt - finalCreditAmount;
        setCreditAmt(finalCreditAmount);
        setReceiptAmt(reciptAmt);
        dispatch(
          handleInvActivityLogs({
            check: 'addUpdate',
            id: `use_credit`,
            newLog: `credit used ${finalCreditAmount} and receipt amount is ${creditAmt} `,
          })
        );
      }
    } else {
      setCreditAmt(0);
      setReceiptAmt(finalAmt);
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `use_credit`,
          newLog: `credit used ${finalCreditAmount} and receipt amount is ${creditAmt} `,
        })
      );
    }
    dispatch(handleInvoiceStatus(true));
  };

  const updateInvoice = () => {
    var activity_log = [];
    var sArr = [];
    // var newReceipt = parseFloat(invoiceViewObj?.cash_invoice_information?.net_amount) - parseFloat(creditAmt);
    invActivityLogArr?.map((item) => {
      activity_log.push(item?.newLog);
    });
    invoiceViewObj?.services?.map((item) => {
      if (item?.selectType === 'new') {
        sArr.push({
          ...item,
          id: '',
        });
      } else {
        sArr.push(item);
      }
    });
    // console.log(sArr);
    const body = {
      id: invoiceViewObj?.id,
      obj: {
        cash_invoice_id: invoiceViewObj?.cash_invoice_information?.id,
        patient_id: invoiceViewObj?.patient_id,
        credit_by_id: paidByCreditCompanyObj?.id || null, //co-insurance-by-info
        gross_amount: invoiceViewObj?.gross_amount,
        discount_amount: invoiceViewObj?.discount_amount,
        net_before_vat: invoiceViewObj?.net_before_vat,
        tax: invoiceViewObj?.tax,
        citizen_vat_exemption: invoiceViewObj?.cash_invoice_information?.citizen_vat_exemption,
        net_amount: invoiceViewObj?.cash_invoice_information?.net_amount,
        credit_applied: creditAmt,
        // receipt_amount: paidByCreditCompanyObj?.id ? newReceipt : receiptAmt,
        receipt_amount: paidByCreditCompanyObj?.id ? 0 : receiptAmt,
        payment_method: Number(receiptAmt) > 0 ? paymentMethod : '',
        payment_transaction_id: Number(receiptAmt) > 0 ? paymentReference : '',

        split_payment_method_one: splitValue?.sp_1,
        split_payment_method_two: splitValue?.sp_2,
        split_payment_method_one_amount: splitValue?.sp_1_amt,
        split_payment_method_two_amount: splitValue?.sp_2_amt,

        patient_share_not_approved_services: '',
        vat_on_unapproved_services: '',
        invoice_type: invoiceViewObj?.invoice_type,
        invoice_service: sArr,
        comment: invoiceComment || '',
        activity_log: invActivityLogArr,
        cash_customer_id: invoiceViewObj?.cash_customer?.id,
        ins_credit_customer_id: paidByCreditCompanyObj?.id || '',
      },
    };
    dispatch(EditInvoiceInDraft(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // if (!approve_invoice?.add) {
          dispatch(
            handleInvActivityLogs({
              check: 'stash',
            })
          );
          navigate('/billings/1');
          // }
          dispatch(handleInvoiceStatus(false));
        }
      });
  };

  const handleInvoiceUpdate = () => {
    if (changeStatus || draft_invoice?.edit) {
      if (paidByCreditCompany !== '' || paidByCreditCompany === null) {
        updateInvoice();
      } else {
        var isTrue =
          getFixedAmount(creditAmt) + getFixedAmount(receiptAmt) <=
          invoiceViewObj?.cash_invoice_information?.net_amount;
        if (!isTrue) toast.warn('Please enter valid receipt amount or use credit.');
        else if (Number(receiptAmt) > 0) {
          if (!paymentMethod) toast.warn('Select payment method.');
          else if (paymentMethod !== 'Cash' && !paymentReference) toast.warn('Please add payment reference.');
          else updateInvoice();
        } else {
          updateInvoice();
        }
      }
    } else {
    }
  };

  const handleInvoiceApprove = () => {
    const body = {
      invoiceIds: [id],
      comment: '',
      activity_log: '',
    };
    dispatch(ApproveInvoice(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/billings/1');
          dispatch(handleInvoiceStatus(false));
        }
      });
  };

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/billings/1" />
          <HeadTitle>Cash Update Invoice</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <InvoiceDetailView selectedItem={invoiceViewObj} isStatus={true} />
            {/* <InvoiceAddress invoiceViewObj={invoiceViewObj} /> */}
          </Grid>
          <Grid item xs={12}>
            <InvoiceServiceTable data={invoiceViewObj?.services} setCreditAmt={setCreditAmt} />
          </Grid>
          {invoice_add_item?.add && (
            <Grid item xs={12}>
              <AddInvoiceItem invType="cashEdit" />
            </Grid>
          )}
          <Grid item xs={12}>
            <Box sx={calcWrapper}>
              <Box className="calclbl">
                <Box>Gross Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.gross_amount)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Discount Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.discount_amount)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Total Before VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.net_before_vat)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Total VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.tax)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Citizen VAT Exemption</Box>
                <Box className="calcvalue">{invoiceViewObj?.cash_invoice_information?.citizen_vat_exemption}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Net Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.cash_invoice_information?.net_amount)}</Box>
              </Box>
              <Box className="calclbl">
                <Box>Available Credit</Box>
                <Box className="calcvalue">{availableCredit}</Box>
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
                    value={Number(getFixedAmount(creditAmt)).toString()}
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
                      dispatch(handleInvoiceStatus(true));
                      setPaidByCreditCompany(newValue);
                      if (newValue) setReceiptAmt(0);
                      else setReceiptAmt(invoiceViewObj?.cash_invoice_information?.receipt_amount);
                    }}
                    value={paidByCreditCompanyObj}
                    changehandler={(newValue) => {
                      dispatch(handleInvoiceStatus(true));
                      setPaidByCreditCompanyObj(newValue);
                      if (newValue?.name) {
                        dispatch(
                          handleInvActivityLogs({
                            check: 'addUpdate',
                            id: `credit_company_paid`,
                            newLog: `New Selected Company is ${newValue?.name}.`,
                          })
                        );
                      } else {
                        dispatch(
                          handleInvActivityLogs({
                            check: 'addUpdate',
                            id: `credit_company_paid`,
                            newLog: `Credit Company removed.`,
                          })
                        );
                      }
                    }}
                  />
                </Box>
              </Box>

              {!paidByCreditCompanyObj?.id && (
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
                          var isValue = parseFloat(value) || 0;
                          var newNet =
                            parseFloat(invoiceViewObj?.cash_invoice_information?.net_amount) -
                            (parseFloat(creditAmt) || 0);
                          if (isValue <= newNet) {
                            setReceiptAmt(value);
                            dispatch(handleInvoiceStatus(true));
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
                                newLog: `Receipt amount changed from ${logPurposeObj?.cash_invoice_information?.receipt_amount} to ${value}.`,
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
                          setPaymentMethod(newValue);
                          dispatch(handleInvoiceStatus(true));
                          dispatch(
                            handleInvActivityLogs({
                              check: 'addUpdate',
                              id: `payment_method`,
                              newLog: `Payment Method changed from ${logPurposeObj?.cash_invoice_information?.payment_method} to ${newValue}.`,
                            })
                          );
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

                      {/* <MuiAutoComplete
                        label=""
                        name="payment_method"
                        placeholder="Select Method"
                        list={paymentMethodsList}
                        isOptionEqualToValue={(option, value) => option === value}
                        inputValue={paymentMethod}
                        onInputChange={(newValue) => setPaymentMethod(newValue)}
                        value={paymentMethodObj}
                        changehandler={(newValue) => {
                          setPaymentMethodObj(newValue);
                          dispatch(handleInvoiceStatus(true));
                          dispatch(
                            handleInvActivityLogs({
                              check: 'addUpdate',
                              id: `payment_method`,
                              newLog: `Payment Method changed from ${logPurposeObj?.cash_invoice_information?.payment_method} to ${newValue}.`,
                            })
                          );
                        }}
                      /> */}
                    </Box>
                  </Box>
                  <Box className="calclbl">
                    <Box>Payment Reference</Box>
                    <Box className="calcvalue">
                      <TableTextField
                        size="small"
                        type="number"
                        width="100%"
                        height="auto"
                        value={paymentReference}
                        onChange={(e) => {
                          e.preventDefault();
                          setPaymentReference(e.target.value);
                          dispatch(handleInvoiceStatus(true));
                          dispatch(
                            handleInvActivityLogs({
                              check: 'addUpdate',
                              id: `payment_ref`,
                              newLog: `Payment reference ${e.target.value}`,
                            })
                          );
                        }}
                      />
                    </Box>
                  </Box>
                </>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} align="right">
            {!changeStatus && approve_invoice?.add ? (
              <Button
                variant="contained"
                type="button"
                id="move_forward"
                size="medium"
                sx={moveForwardStyle}
                onClick={() => {
                  handleInvoiceApprove();
                }}
              >
                save as Approve
              </Button>
            ) : (
              (changeStatus || draft_invoice?.edit) && (
                <Button
                  variant="contained"
                  type="button"
                  id="move_forward"
                  size="medium"
                  sx={moveForwardStyle}
                  onClick={() => {
                    handleInvoiceUpdate();
                  }}
                >
                  save as Draft
                </Button>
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
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  inputValue={invoiceComment}
                  changehandler={(newValue) => {
                    setInvoiceComment(newValue);
                    dispatch(handleInvoiceStatus(true));
                  }}
                />
                <InvoiceActivityLogs />
              </AccordionDetails>
            </Accordion>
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

export default UpdateCashInvoice;

const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  backgroundColor: '#fff',
  padding: '13px',
};

const calcWrapper = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  alignItems: 'flex-end',
  textAlign: 'right',
  lineHeight: '1.57143',
  fontSize: '1rem',
  fontWeight: '400',
  overflow: 'hidden',
  color: 'rgb(99, 115, 129)',

  '.calclbl': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  '.calcvalue': {
    width: '168px',
    fontWeight: '600',
    lineHeight: '1.57143',
    fontSize: '0.875rem',
    marginLeft: '3rem',
  },
};

{
  /* {changeStatus ? (
              <MuiSubmitBtn
                variant="contained"
                disabled={invoiceViewObj?.services?.length === 0}
                text={'save as draft'}
                onClick={() => handleInvoiceUpdate()}
              />
            ) : (
              <MuiSubmitBtn
                variant="contained"
                disabled={invoiceViewObj?.services?.length === 0}
                text={'save as Approve'}
                onClick={() => handleInvoiceApprove()}
              />
            )} */
}

{
  /* <Grid item xs={12} md={3}>
            <MuiDatePicker
              name="invoice_date"
              label={t('Invoice Date')}
              ispast={false}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */
}
