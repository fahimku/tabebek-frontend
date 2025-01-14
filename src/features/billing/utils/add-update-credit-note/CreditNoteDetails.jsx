import { Accordion, AccordionDetails, AccordionSummary, Box, CircularProgress, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import GoBack from 'src/components/ui/GoBack';
import { currentTime, debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import PatientViewOnCreditNote from './PatientViewOnCreditNote';
import PerformaSkeleton from '../../billing-skeletons/PerformaSkeleton';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleCreditNoteCalc, handleCreditNoteStatus, handleNoteInvoiceList } from '../../config/BillingSlice';
import { GetBUPaymentTerms } from 'src/features/insurance/pages/insurance/config/InsuranceApi';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  CreateCreditNote,
  GetSearchPatients,
  CreditNoteInvoices,
  PatientCreditNoteInvoices,
  SingleCreditNote,
  EditCreditNote,
  ApproveCreditNote,
  CreditNoteFromInvoice,
} from '../../config/BillingApi';
import CreditNoteActivityLogs from './CreditNoteActivityLogs';
import CreditNoteServices from './CreditNoteServices';
import CreditNoteServicesFooter from './CreditNoteServicesFooter';
import CreditNotePatientDetails from './CreditNotePatientDetails';
import { ServiceOrderPatients } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';
import { fPatientName } from 'src/utils/formatPatientName';
import Label from 'src/components/Label';

const CreditNoteDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const patientRef = useRef(false);
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      patient_id: '',
      search_invoice: '',
      show_time_date: false,
      posting_date: getToday(),
      posting_time: currentTime(),
      payment_terms: '',
      due_date: getToday(),
      description: '',
      creditNoteComment: '',
      creditNoteReason: '',
    },
  });
  const { printCreditNoteData, co_insurance_with_vat, creditNoteStatus } = useSelector((state) => state.BillingSlice);
  const { serviceOrderPatientList } = useSelector((state) => state?.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_credit_note_draft, billing_approve_credit_note, billing_credit_note_date_time } =
    roleHasPermissionList;

  const [CNInvoicesList, setCNInvoicesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isList, setIsList] = useState(false);
  const [paymentTermsList, setPaymentTermsList] = useState([]);

  var isTrue = printCreditNoteData?.services?.every((item) => !item?.checkbox_status);

  const handleStatusToDraft = () => dispatch(handleCreditNoteStatus(true));

  const handleCalculateTotal = () => {
    switch (printCreditNoteData?.actual_type) {
      case 'Cash':
        dispatch(
          handleCreditNoteCalc({
            check: 'cash_total',
          })
        );
        break;
      case 'Insurance':
        dispatch(
          handleCreditNoteCalc({
            check: 'insurance_total',
            id,
          })
        );
        break;
      case 'Credit':
        dispatch(
          handleCreditNoteCalc({
            check: 'credit_total',
            id,
          })
        );
        break;
    }
  };

  useEffect(() => {
    if (!watch('patient_id')) {
      dispatch(handleNoteInvoiceList());
    }
  }, [watch('patient_id')]);

  useEffect(() => {
    dispatch(handleCreditNoteStatus(false));
    if (!id) {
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

  const GetSingleCreditNote = (id) => {
    dispatch(SingleCreditNote(id))
      .unwrap()
      .then(({ data: { data } }) => {
        var dateSplit = data?.create_date?.split(' ');
        const pName = `${data?.patient_information?.patient_mrn || ''} - ${
          data?.patient_information?.first_name || ''
        } ${data?.patient_information?.family_name || ''} ${data?.family_name || ''}`;
        var newPObj = {
          ...data?.patient_information,
          name: pName,
        };
        patientRef.current = newPObj;
        setValue('patient_id', newPObj);
        setValue('search_invoice', data?.invoice_information);
        setValue('posting_date', dateSplit ? dateSplit[0] : getToday());
        setValue('posting_time', dateSplit ? dateSplit[1] : currentTime());
        setValue('payment_terms', data?.payment_term_information);
        setValue('due_date', data?.due_date);
        setValue('description', data?.description || '');
        handleCalculateTotal();
      });
  };
  // console.log(printCreditNoteData);
  useEffect(() => {
    if (state?.isInvoiceCredit) {
      setIsList(true);

      dispatch(CreditNoteFromInvoice(state?.invId))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // console.log(data);
            const dObj = data?.data;
            setIsList(false);
            const name = `${dObj?.patient_information?.patient_mrn} - ${dObj?.patient_information?.first_name} ${dObj?.patient_information?.family_name}`;
            patientRef.current = {
              ...dObj?.patient_information,
              name,
            };
            setValue('patient_id', {
              ...dObj?.patient_information,
              name,
            });
            setValue('search_invoice', dObj?.invoice_info);
            handleCalculateTotal();
          }
        });
    } else if (id) {
      if (fetchRef.current) return;
      fetchRef.current = true;
      GetSingleCreditNote(id);
    }
    if (paymentTermsList?.length === 0) {
      dispatch(GetBUPaymentTerms())
        .unwrap()
        .then(({ data: { data } }) => {
          setPaymentTermsList(data);
        });
    }
  }, []);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(ServiceOrderPatients(patientRef.current))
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
    handleStatusToDraft();
    setValue('search_invoice', '');
    setCNInvoicesList([]);
    dispatch(handleNoteInvoiceList());
    if (newValue) {
      dispatch(PatientCreditNoteInvoices(newValue?.id))
        .unwrap()
        .then(({ data }) => {
          setCNInvoicesList(data?.data);
        });
    }
  };

  const handleInvoiceChange = (newValue) => {
    handleStatusToDraft();
    if (newValue?.id) {
      setIsList(true);
      dispatch(handleNoteInvoiceList());
      dispatch(CreditNoteInvoices(newValue?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsList(false);
            handleCalculateTotal();
          }
        });
    } else {
      dispatch(handleNoteInvoiceList());
    }
  };

  const handleCreditNote = () => {
    let newArr = [];
    var netAmount = printCreditNoteData?.net_amount;
    var pendingAmt = 0;
    var mainPendingAmt = 0;
    var mainReceiptAmt = 0;
    var insCreditId =
      printCreditNoteData?.actual_type === 'Insurance'
        ? printCreditNoteData?.insurance_company_information?.customer_id
        : printCreditNoteData?.credit_company_information?.customer_id;

    if (id) {
      pendingAmt = printCreditNoteData?.invoice_calculation?.pending_amount;
    } else {
      pendingAmt = printCreditNoteData?.pending_amount || printCreditNoteData?.cash_invoice_information?.pending_amount;
    }

    if (pendingAmt >= netAmount) {
      mainPendingAmt = netAmount;
    } else {
      mainPendingAmt = pendingAmt;
      mainReceiptAmt = netAmount - pendingAmt;
    }

    printCreditNoteData?.services?.map((item) => {
      if (item?.checkbox_status) {
        newArr?.push({
          id: item?.id,
          unit_price: item?.unit_price,
          quantity: item?.refund_qty,
          gross_amt: item?.gross_amount,
          discount: item?.discount,
          discount_amount: item?.discount_amount,
          before_vat_amt: item?.net_before_vat,
          deductible_co_insurance_amount: item?.deductible_co_insurance_amount,
          deductible_credit_insurance_amount: item?.deductible_credit_insurance_amount,
          vat: item?.vat,
          vat_amount: item?.vat_amount,
          net_amount: item?.net_amount,
          invoice_type: item?.invoice_type,
          bulk_id: item?.bulk_id || '',
          approval_id: item?.approval_id,
          type: item?.credit_services ? 'Update' : 'Create',
        });
      }
    });

    const body = {
      id,
      obj: {
        id: id ? printCreditNoteData?.brach_invoice_id : printCreditNoteData?.id,
        cash_credit_note_id: printCreditNoteData?.cash_invoice_information?.id,
        payment_term: watch('payment_terms')?.id || '',
        due_date: getDateFormate(new Date(watch('due_date'))) || '',
        description: watch('description') || '',
        invoice_type: printCreditNoteData?.invoice_type || '',
        patient_id: watch('patient_id')?.id,
        credit_note_date: getDateFormate(new Date(watch('posting_date'))) || '',
        credit_note_time: watch('posting_time'),
        actual_type: printCreditNoteData?.actual_type || '',
        gross_amount: printCreditNoteData?.gross_amount,
        discount_amount: printCreditNoteData?.discount_amount,
        net_before_vat: printCreditNoteData?.net_before_vat,
        vat: printCreditNoteData?.vat,
        citizen_vat_exemption: printCreditNoteData?.citizen_vat_exemption,
        net_amount: printCreditNoteData?.net_amount,
        receipt_amount: mainReceiptAmt,
        pending_amount: mainPendingAmt,
        coinsurance_by_id: printCreditNoteData?.coinsurance_by_id || '',
        comment: watch('creditNoteComment') || '',
        credit_note_reason: watch('creditNoteReason') || '',
        services: newArr,
        // if type = insurance or credit
        credit_credit_note_id: printCreditNoteData?.credit_invoice_information?.id,
        insurance_credit_note_id: printCreditNoteData?.performa_invoice_information?.id,
        patient_share_not_approved_services: printCreditNoteData?.patient_share_not_approved_services || '',
        vat_on_unapproved_services: printCreditNoteData?.vat_on_unapproved_services || '',
        co_insurance: printCreditNoteData?.co_insurance || '',
        vat_on_co_insurance: printCreditNoteData?.vat_on_co_insurance || '',
        co_insurance_with_vat: co_insurance_with_vat || '',
        insurance_credit_receivable: printCreditNoteData?.insurance_credit_receivable || '',
        vat_on_insurance_credit_receivable: printCreditNoteData?.vat_on_insurance_credit_receivable || '',
        citizen_vat_exemption_insurance_credit_receivable:
          printCreditNoteData?.citizen_vat_exemption_insurance_credit_receivable || '',
        net_insurance_credit_receivable: printCreditNoteData?.net_insurance_credit_receivable || '',
        insurance_company_id: printCreditNoteData?.insurance_company_id || '',
        credit_company_id: printCreditNoteData?.credit_company_id || '',
        activity_log: [],
        cash_customer_id: printCreditNoteData?.cash_customer?.id,
        ins_credit_customer_id: insCreditId || '',
      },
    };

    if (id) {
      dispatch(EditCreditNote(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (billing_approve_credit_note?.add) {
              dispatch(handleCreditNoteStatus(false));
            } else {
              dispatch(handleCreditNoteStatus(true));
            }
            GetSingleCreditNote(id);
            // setValue('search_invoice', '');
            // setCNInvoicesList([]);
            // dispatch(handleNoteInvoiceList());
            // navigate('/billing');
          }
        });
    } else {
      dispatch(CreateCreditNote(body.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (billing_approve_credit_note?.add) {
              dispatch(handleCreditNoteStatus(false));
            } else {
              dispatch(handleCreditNoteStatus(true));
            }
            GetSingleCreditNote(data?.data?.id);
            navigate(`/billing/credit-note/update-credit-note/${data?.data?.id}`);
            // setValue('search_invoice', '');
            // setCNInvoicesList([]);
            // dispatch(handleNoteInvoiceList());
          }
        });
    }
  };

  const handleCreditNoteApprove = () => {
    const body = {
      creditNoteIds: [id],
      comment: 'Approved this credit note',
      activity_log: 'Final',
    };
    dispatch(ApproveCreditNote(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) navigate('/billing/credit-notes');
      });
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleCreditNote(data))}
      >
        <Grid item xs={12} md={7}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Patient')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                ref={patientRef}
                name="patient_id"
                label={t('patient_name')}
                disabled={viewOnly}
                isRequired={true}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                placeholder="Search patient by name/ MRN/ Phone/ ID"
                list={serviceOrderPatientList || []}
                getOptionDisabled={(option) => option?.patient_settings?.in_active || false}
                getOptionLabel={(option) => fPatientName(option)}
                onInputChange={(newValue) => {
                  patientRef.current = newValue;
                }}
                renderOption={(props, option, { inputValue }) => {
                  return (
                    <li {...props} key={option?.id}>
                      <div>
                        <div>
                          {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''}
                          {option?.family_name || ''}
                        </div>
                        <div>
                          {option?.iqama_id_no || ''} | {option?.phone || ''}
                          {option?.patient_settings?.in_active && (
                            <Label variant="outlined" color="error" className="lableStyle">
                              Inactive
                            </Label>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                }}
                changehandler={(newValue) => handlePatient(newValue)}
                handleKeyDown={(e) => handlePatientSearch(e)}
                endIcon={loading && <CircularProgress color="inherit" size={20} />}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <CreditNotePatientDetails pInfo={watch('patient_id')} />
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="search_invoice"
                label="Invoice"
                placeholder="search invoices"
                isRequired={true}
                disabled={!watch('patient_id')?.id || viewOnly}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                list={CNInvoicesList}
                getOptionLabel={(option) =>
                  option?.create_date
                    ? `${option?.invoice_number ? 'INV' : 'PERFORMA'}-${
                        option?.invoice_number || option?.performa_number
                      }, DATE:${getDateFormate(new Date(option?.create_date))}`
                    : ''
                }
                changehandler={(newValue) => handleInvoiceChange(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            {/* <Grid item xs={12}>
              <MuiTextField
                name="description"
                label={t('Description')}
                type="textarea"
                disabled={viewOnly}
                multiline={true}
                rows={3}
                changehandler={() => {
                  handleStatusToDraft();
                }}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}
          </Grid>
        </Grid>
        <Grid item xs={12} md={5}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Customer')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField name="customer" disabled={true} label={t('Name')} inputValue="Cash" />
            </Grid>

            <PermissionsGate access={billing_credit_note_date_time?.add}>
              <Grid item xs={12} md={6}>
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
                handleChange={() => handleStatusToDraft()}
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
                changehandler={() => handleStatusToDraft()}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiTextField
                name="creditNoteReason"
                label={t('Reason')}
                rows={3}
                isRequired={true}
                disabled={viewOnly}
                multiline={true}
                control={control}
                rules={{
                  required: true,
                }}
                changehandler={(newValue) => {
                  handleStatusToDraft();
                  setValue('creditNoteReason', newValue);
                }}
              />
            </Grid>
            {/* <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="payment_terms"
                label={t('Payment Terms')}
                placeholder="search terms"
                disabled={viewOnly}
                isRequired={true}
                list={paymentTermsList}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option?.payment_term || ''}
                changehandler={() => {
                  handleStatusToDraft();
                }}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiDatePicker
                name="due_date"
                label={t('Due Date')}
                readOnly={viewOnly}
                isRequired={true}
                inputFormat="dd-MM-yyyy"
                handleChange={() => {
                  handleStatusToDraft();
                }}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid> */}
          </Grid>
        </Grid>
        <Grid item xs={12}>
          {isList ? <PerformaSkeleton /> : <CreditNoteServices handleCalculateTotal={handleCalculateTotal} />}
        </Grid>
        <CreditNoteServicesFooter />

        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!creditNoteStatus && billing_approve_credit_note?.add && id ? (
              <MuiSubmitBtn
                type="button"
                variant="contained"
                width="9rem"
                text="Save as approve"
                onClick={() => handleCreditNoteApprove()}
              />
            ) : (
              (creditNoteStatus || billing_credit_note_draft?.add) && (
                <MuiSubmitBtn
                  type="submit"
                  variant="contained"
                  width="9rem"
                  disabled={!watch('patient_id')?.id || isTrue}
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
                name="creditNoteComment"
                label={t('Comment')}
                rows={3}
                disabled={viewOnly}
                multiline={true}
                control={control}
                rules={{
                  required: false,
                }}
                changehandler={(newValue) => {
                  handleStatusToDraft();
                  setValue('creditNoteComment', newValue);
                }}
              />
              <CreditNoteActivityLogs />
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
    </>
  );
};

export default CreditNoteDetails;

{
  /* <PatientViewOnCreditNote viewObj={watch('patient_id')} /> */
}
