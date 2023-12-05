import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { CreateInvoiceInOrder, CreateSOInvoice } from '../config/CreateInvoiceApi';
import { handleCreateInvTable } from '../config/CreateInvoiceSlice';
import { getFixedAmount } from 'src/constants/helper';
import { TableTextField } from 'src/features/Inventory/styles';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import InsuranceTop from './InsuranceTop';
import CreateInsuranceServiceTable from './CreateInsuranceServiceTable';
import { toast } from 'react-toastify';
import { useRef } from 'react';
import { moveForwardStyle } from '../cash-create/CreateCashInvoice';
import InvoiceDetailView from '../../blocks/invoice-blocks/InvoiceDetailView';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import MuiSelect from 'src/components/form/MuiSelect';
import InvioceSplitPaymentModal from '../InvioceSplitPaymentModal';

const CreateInsuranceInvoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef();
  const { hash } = useLocation();
  const hashID = hash?.split('#')[1];
  const { invoiceDataObj } = useSelector((state) => state.CreateInvoiceSlice);
  // console.log(invoiceDataObj);

  const classObj = invoiceDataObj?.insurance_creditor_info?.class_information;
  const policyObj = invoiceDataObj?.insurance_creditor_info?.policy_information;
  const creditCompanyObj = invoiceDataObj?.paitent_paid_company;

  const isPaidByCompany = classObj?.coinsurance_by_id
    ? classObj?.coinsurance_by_id
    : policyObj?.coinsurance_by_id
    ? policyObj?.coinsurance_by_id
    : creditCompanyObj?.id;

  const [creditAmt, setCreditAmt] = useState(0);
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
    if (hashID) {
      dispatch(CreateSOInvoice(hashID))
        .unwrap()
        .then(({ data }) => {
          dispatch(
            handleCreateInvTable({
              check: 'insuranceEdit',
            })
          );
        });
    }
  }, []);

  useEffect(() => {
    setReceiptAmt(invoiceDataObj?.receipt_amount);
    if (paymentMethod === 'Split Payment') {
      setSplitValue({
        sp_1: '',
        sp_1_amt: '',
        sp_2: '',
        sp_2_amt: '',
      });
    }
    setPaymentMethod('');
  }, [invoiceDataObj?.receipt_amount]);

  const handleUseCredit = (e) => {
    const { value } = e.target;
    const val = parseFloat(value) || 0;
    if (val >= 0) {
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
      receipt_amount: receiptAmt || 0,
      citizen_vat_exemption: invoiceDataObj?.citizen_vat_exemption,
      credit_applied: creditAmt || 0,
      credit_by_id: isPaidByCompany || null,
      payment_method: Number(receiptAmt) > 0 ? paymentMethod : '',
      payment_transaction_id: Number(receiptAmt) > 0 ? paymentReference : '',

      split_payment_method_one: splitValue?.sp_1,
      split_payment_method_two: splitValue?.sp_2,
      split_payment_method_one_amount: splitValue?.sp_1_amt,
      split_payment_method_two_amount: splitValue?.sp_2_amt,
      patient_share_not_approved_services: invoiceDataObj?.patient_share_not_approved_services,
      vat_on_unapproved_services: invoiceDataObj?.vat_on_unapproved_services,
      co_insurance: invoiceDataObj?.co_insurance,
      vat_on_co_insurance: invoiceDataObj?.vat_on_co_insurance,
      insurance_credit_receivable: invoiceDataObj?.performa_invoice_information?.insurance_receivable,
      vat_on_insurance_credit_receivable: invoiceDataObj?.performa_invoice_information?.vat_on_insurance_receivable,
      // invoiceDataObj?.performa_invoice_information?.vat_exemption_insurance_receivable,
      net_insurance_credit_receivable: invoiceDataObj?.performa_invoice_information?.net_insurance_receivable,

      coInsurance: invoiceDataObj?.insurance_creditor_info?.class_information?.coinsurance_patient_share,
      policy_id: invoiceDataObj?.insurance_creditor_info?.policy_id,
      coInsuranceMax: invoiceDataObj?.insurance_creditor_info?.class_information?.coinsurance_maximum,
      class_id: invoiceDataObj?.insurance_creditor_info?.class_id,
      insurance_id: invoiceDataObj?.insurance_creditor_info?.insurance_company_id,
    };
    const body = {
      appointment_id: invoiceDataObj?.id,
      patient_id: invoiceDataObj?.patient_id,
      staff_id: invoiceDataObj?.staff_id,
      sub_specialty_id: invoiceDataObj?.sub_specialty_id,
      patient_type: invoiceDataObj?.patient_type,
      patient_mrn: Number(invoiceDataObj?.patient_information?.patient_mrn),
      invoice_service: arr1,
      billing: arr2,
      invoice_information: invInfoObj,
      comment: invoiceComment || '',
      cash_customer_id: invoiceDataObj?.cash_customer?.id,
      ins_credit_customer_id: invoiceDataObj?.insurance_creditor_info?.insurance_company_information?.customer_id,
    };
    // console.log(body);

    dispatch(CreateInvoiceInOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/billings/0');
        }
      });
  };

  const handleInvoiceCreate = () => {
    if (isPaidByCompany || Number(receiptAmt) <= 0) createInvoice();
    else if (!paymentMethod) toast.warn('Select payment method.');
    else if (paymentMethod !== 'Cash' && !paymentReference) toast.warn('Please add payment reference.');
    else createInvoice();
  };

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/billings/0" />
          <HeadTitle>{t('Create Insurance Invoice')}</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {/* <InvoiceDetailView selectedItem={invoiceDataObj} isStatus={false} /> */}
            <InsuranceTop selectedItem={invoiceDataObj} isStatus={false} />
          </Grid>
          <Grid item xs={12}>
            <CreateInsuranceServiceTable data={invoiceDataObj?.services} setCreditAmt={setCreditAmt} />
          </Grid>
          {/* <Grid item xs={12}>
            <CreateInvoiceServicesSideModal invType="insuranceEdit" />
          </Grid> */}
          <Grid item xs={12} md={0} lg={0} xl={3}></Grid>
          <Grid item xs={12} md={6} lg={6} xl={6}>
            <Box sx={calcWrapper}>
              <Box className="calclbl">
                <Box className="calcTitle">Patient Share On Unapproved Services</Box>
                <Box className="calcvalue">
                  {getFixedAmount(invoiceDataObj?.patient_share_not_approved_services) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Vat on Unapproved services</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.vat_on_unapproved_services) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Co Insurance with VAT</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.co_insurance_with_vat) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Citizen VAT Exemption</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.citizen_vat_exemption) || 0}</Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Insurance Receivable</Box>
                <Box className="calcvalue">
                  {getFixedAmount(invoiceDataObj?.performa_invoice_information?.insurance_receivable) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">VAT on Insurance Receivable</Box>
                <Box className="calcvalue">
                  {getFixedAmount(invoiceDataObj?.performa_invoice_information?.vat_on_insurance_receivable) || 0}
                </Box>
              </Box>
              <Box className="calclbl">
                <Box className="calcTitle">Net Insurance Receivable</Box>
                <Box className="calcvalue">
                  {getFixedAmount(invoiceDataObj?.performa_invoice_information?.net_insurance_receivable) || 0}
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6} lg={6} xl={3}>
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
                <Box>Net Amount</Box>
                <Box className="calcvalue">{getFixedAmount(invoiceDataObj?.net_amount)}</Box>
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
                        type="number"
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
            {/* <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <Typography>Comments & Logs</Typography>
              </AccordionSummary>
              <AccordionDetails></AccordionDetails>
            </Accordion> */}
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

export default CreateInsuranceInvoice;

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
