import React, { useEffect, useState } from 'react';
import { Box, Button, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import { ApproveInvoice, EditInvoiceInDraft, SingleInvoiceView } from '../config/BillingApi';
import GoBack from 'src/components/ui/GoBack';
import { TableTextField } from 'src/features/Inventory/styles';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleInvActivityLogs, handleInvoiceStatus } from '../config/BillingSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import InvoiceInsuranceAddress from '../blocks/invoice-blocks/insurance-invoice/InvoiceInsuranceAddress';
import InvoiceInsuranceServiceTable from '../blocks/invoice-blocks/insurance-invoice/InvoiceInsuranceServiceTable';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { useRef } from 'react';
import InvoiceActivityLogs from '../blocks/invoice-blocks/cash-invoice/InvoiceActivityLogs';
import { moveForwardStyle } from '../create-invoice/cash-create/CreateCashInvoice';
import InvoiceDetailView from '../blocks/invoice-blocks/InvoiceDetailView';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import MuiSelect from 'src/components/form/MuiSelect';
import InvioceSplitPaymentModal from '../create-invoice/InvioceSplitPaymentModal';

const UpdateInsuranceInvoice = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const { invoiceViewObj, logPurposeObj, changeStatus, invActivityLogArr } = useSelector((state) => state.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { cash_invoice_information, performa_invoice_information, insurance_company_information } = invoiceViewObj;
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  // console.log(invoiceViewObj)

  const classObj = invoiceViewObj?.insurance_creditor_info?.class_information;
  const policyObj = invoiceViewObj?.insurance_creditor_info?.policy_information;
  const creditCompanyObj = invoiceViewObj?.paitent_paid_company;

  const isPaidByCompany = classObj?.coinsurance_by_id
    ? classObj?.coinsurance_by_id
    : policyObj?.coinsurance_by_id
    ? policyObj?.coinsurance_by_id
    : creditCompanyObj?.id;

  const [creditAmt, setCreditAmt] = useState(0);
  const [availableCredit, setAvailableCredit] = useState(0);
  const [receiptAmt, setReceiptAmt] = useState(0);
  const [paymentReference, setPaymentReference] = useState(null);
  const [invoiceComment, setInvoiceComment] = useState('');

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

          setAvailableCredit(newAdvance);
          setCreditAmt(data?.cash_invoice_information?.credit_applied);
          setReceiptAmt(data?.cash_invoice_information?.receipt_amount);
          setPaymentMethod(data?.cash_invoice_information?.payment_method || '');
          setPaymentReference(data?.cash_invoice_information?.payment_transaction_id || '');

          setSplitValue({
            sp_1: data?.cash_invoice_information?.split_payment_method_one,
            sp_1_amt: data?.cash_invoice_information?.split_payment_method_one_amount,
            sp_2: data?.cash_invoice_information?.split_payment_method_two,
            sp_2_amt: data?.cash_invoice_information?.split_payment_method_two_amount,
          });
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
      // console.log(availableAmt)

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
    var newArr = [];
    invActivityLogArr?.map((item) => {
      activity_log.push(item?.newLog);
    });
    invoiceViewObj?.services?.map((item) => {
      newArr.push({
        id: item?.selectType === 'new' ? '' : item?.id,
        service_code: item?.service_code,
        other_code: item?.other_code,
        service_description_english: item?.service_description_english,
        service_description_arabic: item?.service_description_arabic,
        service_type: item?.service_type,
        classification: item?.classification,
        price: item?.price,
        discount: item?.discount,
        discount_amount: item?.discount_amount,
        net_amount: item?.net_amount,
        tax: item?.tax,
        no_of_session: item?.no_of_session,
        service_duration: item?.service_duration,
        quantity: item?.quantity,
        gross_amount: item?.gross_amount,
        vat_amount: item?.vat_amount,
        approval_id: item?.approval_id,
        approval_qty: item?.approval_qty,
        approval_unit_price: item?.approval_unit_price,
        approval_gross_price: item?.approval_gross_price,
        max_discount: item?.max_discount,
        patient_share: item?.deductible_co_insurance_amount,
        credit_insurance_share: item?.deductible_credit_insurance_amount,
      });
    });

    const body = {
      id: invoiceViewObj?.id,
      obj: {
        invoice_service: newArr,
        cash_invoice_id: invoiceViewObj?.cash_invoice_information?.id,
        patient_id: invoiceViewObj?.patient_information?.patient_id,
        credit_by_id: isPaidByCompany || null,
        gross_amount: invoiceViewObj?.gross_amount,
        discount_amount: invoiceViewObj?.discount_amount,
        net_before_vat: invoiceViewObj?.net_before_vat,
        tax: invoiceViewObj?.tax,
        citizen_vat_exemption: invoiceViewObj?.cash_invoice_information?.citizen_vat_exemption,
        net_amount: invoiceViewObj?.cash_invoice_information?.net_amount,
        credit_applied: creditAmt || 0,
        receipt_amount: receiptAmt || 0,
        payment_method: Number(receiptAmt) > 0 ? paymentMethod : '',
        payment_transaction_id: Number(receiptAmt) > 0 ? paymentReference : '',

        split_payment_method_one: splitValue?.sp_1,
        split_payment_method_two: splitValue?.sp_2,
        split_payment_method_one_amount: splitValue?.sp_1_amt,
        split_payment_method_two_amount: splitValue?.sp_2_amt,

        patient_share_not_approved_services: '',
        vat_on_unapproved_services: '',
        invoice_type: invoiceViewObj?.invoice_type,
        credit_invoice_id: invoiceViewObj?.credit_invoice_information,
        performa_invoice_id: invoiceViewObj?.performa_invoice_information?.id,
        insurance_id: invoiceViewObj?.insurance_company_information?.id,
        policy_id: invoiceViewObj?.policy_information?.id,
        class_id: invoiceViewObj?.class_information?.id,
        co_insurance: invoiceViewObj?.cash_invoice_information?.co_insurance,
        vat_on_co_insurance: invoiceViewObj?.cash_invoice_information?.vat_on_co_insurance,
        insurance_credit_receivable: invoiceViewObj?.performa_invoice_information?.insurance_receivable,
        vat_on_insurance_credit_receivable: invoiceViewObj?.performa_invoice_information?.vat_on_insurance_receivable,
        net_insurance_credit_receivable: invoiceViewObj?.performa_invoice_information?.net_insurance_receivable,
        coInsurance: invoiceViewObj?.class_information?.coinsurance_patient_share,
        coInsuranceMax: invoiceViewObj?.class_information?.coinsurance_maximum,
        comment: invoiceComment || '',
        activity_log: activity_log,
        cash_customer_id: invoiceViewObj?.cash_customer?.id,
        ins_credit_customer_id: invoiceViewObj?.insurance_company_information?.customer_id,
      },
    };

    // console.log(body);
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
    var isTrue =
      getFixedAmount(creditAmt) + getFixedAmount(receiptAmt) <= invoiceViewObj?.cash_invoice_information?.net_amount;

    if (isPaidByCompany) updateInvoice();
    else if (!isTrue) toast.warn('Please enter valid receipt amount or use credit.');
    else if (Number(receiptAmt) <= 0) updateInvoice();
    else if (!paymentMethod) toast.warn('Select payment method.');
    else if (paymentMethod !== 'Cash' && !paymentReference) toast.warn('Please add payment reference.');
    else updateInvoice();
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
          <HeadTitle>Update Insurance Invoice</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <InvoiceDetailView selectedItem={invoiceViewObj} isStatus={true} />
            {/* <InvoiceInsuranceAddress invoiceViewObj={invoiceViewObj} /> */}
          </Grid>
          <Grid item xs={12}>
            <InvoiceInsuranceServiceTable data={invoiceViewObj?.services} />
          </Grid>
          {/* <Grid item xs={12}>
            <AddInvoiceItem />
          </Grid> */}
          <Grid item xs={12} md={0} lg={0} xl={3}></Grid>
          <Grid item xs={12} md={6} lg={6} xl={6}>
            <Box sx={calcWrapper}>
              <Box className="calclbl">
                <Box className="calcTitle">Patient Share On Unapproved Services</Box>
                <Box className="calcvalue">
                  {getFixedAmount(cash_invoice_information?.patient_share_not_approved_services) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Vat on Unapproved services</Box>
                <Box className="calcvalue">
                  {getFixedAmount(cash_invoice_information?.vat_on_unapproved_services) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Co Insurance with VAT</Box>
                <Box className="calcvalue">{getFixedAmount(cash_invoice_information?.co_insurance_with_vat) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Citizen VAT Exemption</Box>
                <Box className="calcvalue">{getFixedAmount(cash_invoice_information?.citizen_vat_exemption) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Insurance Receivable</Box>
                <Box className="calcvalue">
                  {getFixedAmount(performa_invoice_information?.insurance_receivable) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">VAT on Insurance Receivable</Box>
                <Box className="calcvalue">
                  {getFixedAmount(performa_invoice_information?.vat_on_insurance_receivable) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Net Insurance Receivable</Box>
                <Box className="calcvalue">
                  {getFixedAmount(performa_invoice_information?.net_insurance_receivable) || 0}
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6} lg={6} xl={3}>
            <Box sx={calcWrapper}>
              <Box className="calclbl">
                <Box className="calcTitle">Gross Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.gross_amount) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Discount Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.discount_amount) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Total Before VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.net_before_vat) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Total VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceViewObj?.tax) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Net Amount</Box>
                <Box className="calcvalue">{getFixedAmount(cash_invoice_information?.net_amount) || 0}</Box>
              </Box>

              {isPaidByCompany && (
                <Box className="calclbl">
                  <Box className="calcTitle">Co insurance By</Box>
                  <Box className="calcvalue">
                    {classObj?.coinsurance_by_id
                      ? classObj?.class_name
                      : policyObj?.coinsurance_by_id
                      ? policyObj?.policy_holder_name
                      : creditCompanyObj?.name}
                  </Box>
                </Box>
              )}

              {!isPaidByCompany && (
                <>
                  <Box className="calclbl">
                    <Box className="calcTitle">Care Points</Box>
                    <Box className="calcvalue">-</Box>
                  </Box>
                  <Box className="calclbl">
                    <Box className="calcTitle">Available Credit</Box>
                    <Box className="calcvalue">{availableCredit || 0}</Box>
                  </Box>
                  <Box className="calclbl">
                    <Box className="calcTitle">Use Credit</Box>
                    <Box className="calcvalue">
                      <TableTextField
                        size="small"
                        type="number"
                        width="100%"
                        height="auto"
                        textAlign="right"
                        disabled={parseInt(cash_invoice_information?.net_amount) < 0}
                        value={creditAmt}
                        onChange={(e) => handleUseCredit(e)}
                      />
                    </Box>
                  </Box>
                  <Box className="calclbl">
                    <Box className="calcTitle">Receipt Amount</Box>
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
                    <Box className="calcTitle">Payment Method</Box>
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
                    </Box>
                  </Box>
                  <Box className="calclbl">
                    <Box className="calcTitle">Payment Reference</Box>
                    <Box className="calcvalue">
                      <TableTextField
                        size="small"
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

export default UpdateInsuranceInvoice;

const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  backgroundColor: '#fff',
  padding: '13px',
};

const calcWrapper = {
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
  alignItems: 'flex-end',
  textAlign: 'right',
  lineHeight: '1.57143',
  fontSize: '1rem',
  fontWeight: '400',
  overflow: 'auto',
  color: 'rgb(99, 115, 129)',

  '.calcTitle': {
    width: '15rem',
  },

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
    marginLeft: '1rem',
  },
};
