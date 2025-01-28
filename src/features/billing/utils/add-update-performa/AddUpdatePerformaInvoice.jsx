import { Accordion, AccordionDetails, AccordionSummary, Grid, Typography } from '@mui/material';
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
  ApproveInvoice,
  CreatePerformaTaxInvoice,
  EditInvoiceInDraft,
  GetInsPolicy,
  GetPerformaInvoicesOrServices,
  PerformaCustomers,
  ViewPerformaTaxInvoice,
} from '../../config/BillingApi';
import { handleInvActivityLogs, handlePerformaInvoice, handlePerformaStatus } from '../../config/BillingSlice';
import { currentTime, getDateFormate, getToday } from 'src/constants/helper';
import { useForm } from 'react-hook-form';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import DeleteIcon from '@mui/icons-material/Delete';
import PerformaCustomerView from './PerformaCustomerView';
import PerformaSideModal from './performa-side-modal/PerformaSideModal';
import PerformaInvoicesTable from './PerformaInvoicesTable';
import PerformaInvoiceFooter from './PerformaInvoiceFooter';
import PerformaActivityLogs from './PerformaActivityLogs';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';

const AddupdatePerformaInvoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchDataRef = useRef(false);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      performa_code: '',
      customer_id: '',
      show_time_date: false,
      posting_date: getToday(),
      posting_time: currentTime(),
      performaComment: '',
    },
  });
  const {
    performaCustomersList,
    PerformaCalcItemsList,
    singlePerformInvoice,
    PerformaInvIdsArr,
    PerformaInvoiceTotal,
    performaStatus,
    invActivityLogArr,
  } = useSelector((state) => state?.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  // console.log(singlePerformInvoice);

  const [filteredList, setFilteredList] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState([]);

  const handleChangeToDraftStatus = () => dispatch(handlePerformaStatus(true));

  const handleCustomer = (newValue) => {
    setSelectedPolicy([]);
    dispatch(GetInsPolicy(newValue?.id));
    if (newValue?.id) {
      const body = {
        invoice_id: id || '',
        customer_id: newValue?.id,
        type: newValue?.company_type,
        patient_id: '',
        staff_id: '',
        start_date: '',
        end_date: '',
      };

      dispatch(GetPerformaInvoicesOrServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setFilteredList(data?.data);
          }
        });
    }
  };

  useEffect(() => {
    dispatch(handlePerformaStatus(false));
    dispatch(
      handlePerformaInvoice({
        check: 'clear_table',
      })
    );
    if (performaCustomersList?.length === 0) dispatch(PerformaCustomers());

    if (id && !fetchDataRef.current) {
      fetchDataRef.current = true;
      dispatch(ViewPerformaTaxInvoice(id))
        .unwrap()
        .then(({ data: { data } }) => {
          var dateSplit = data?.create_date?.split(' ');
          var newCustomerObj = data?.insurance_company_information || data?.credit_company_information;

          setValue('posting_date', dateSplit[0]);
          setValue('posting_time', dateSplit[1]);
          setValue('performa_code', data?.draft_number);
          setValue('customer_id', newCustomerObj);
          handleCustomer(newCustomerObj);
        });
    }
  }, []);

  useEffect(() => {
    if (!id) {
      dispatch(RandomGeneratedCode('invoice_draft_number'))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) setValue('performa_code', data?.data?.code);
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

  const handleTableClear = () => {
    dispatch(
      handlePerformaInvoice({
        check: 'clear_table',
      })
    );

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `clear_list`,
          newLog: `Performa Invoice List Cleared`,
        })
      );
    }
  };

  const handlePerformaDraft = (data) => {
    const activity_log = [];
    const customerType = data?.customer_id?.company_type;
    invActivityLogArr?.map((item) => {
      activity_log.push(item?.newLog);
    });

    if (id) {
      const prevArr = singlePerformInvoice?.invoice_ids.filter((item) => !PerformaInvIdsArr.includes(item));
      const body = {
        id,
        obj: {
          appointment_id: '',
          patient_id: '',
          staff_id: '',
          sub_specialty_id: '',
          bill_type: customerType,
          invoice_type: id ? singlePerformInvoice?.invoice_type : 'Performa',
          insurance_company_id: (customerType === 'Insurance' && data?.customer_id?.id) || '',
          credit_company_id: (customerType === 'Creditor' && data?.customer_id?.id) || '',
          performa_invoice_id: singlePerformInvoice?.performa_invoice_information?.id || '',
          credit_invoice_id: singlePerformInvoice?.credit_invoice_information?.id || '',
          policy_id: '',
          class_id: '',
          invoice_ids: PerformaInvIdsArr,
          previous_invoice_ids: prevArr,
          comment: watch('performaComment') || '',
          invoice_date: data?.posting_date ? getDateFormate(new Date(data?.posting_date)) : '',
          invoice_time: data?.posting_time,
          invoice_service: PerformaCalcItemsList,

          price: PerformaInvoiceTotal?.price,
          gross_amount: PerformaInvoiceTotal?.gross_amount,
          discount_amount: PerformaInvoiceTotal?.discount_amount,
          net_before_vat: PerformaInvoiceTotal?.net_before_vat,
          tax: PerformaInvoiceTotal?.tax,
          net_amount: PerformaInvoiceTotal?.net_amount,
          co_insurance: PerformaInvoiceTotal?.co_insurance,
          vat_on_co_insurance: PerformaInvoiceTotal?.vat_on_co_insurance,
          citizen_vat_exemption: PerformaInvoiceTotal?.citizen_vat_exemption,
          insurance_credit_receivable: PerformaInvoiceTotal?.insurance_credit_receivable,
          vat_on_insurance_credit_receivable: PerformaInvoiceTotal?.vat_on_insurance_credit_receivable,
          vat_exemption_insurance_credit_receivable: PerformaInvoiceTotal?.vat_exemption_insurance_credit_receivable,
          net_insurance_credit_receivable: PerformaInvoiceTotal?.net_insurance_credit_receivable,
          activity_log: activity_log,
          cash_customer_id: '',
          ins_credit_customer_id: data?.customer_id?.customer_id || '',
          patient_type: '',
          pair_to: '',
        },
      };
      dispatch(EditInvoiceInDraft(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleInvActivityLogs({
                check: 'stash',
              })
            );
            navigate('/billing');
          }
        });
    } else {
      const body = {
        appointment_id: '',
        patient_id: '',
        staff_id: '',
        sub_specialty_id: '',
        bill_type: customerType,
        invoice_type: id ? singlePerformInvoice?.invoice_type : 'Performa',
        insurance_company_id: (customerType === 'Insurance' && data?.customer_id?.id) || '',
        credit_company_id: (customerType === 'Creditor' && data?.customer_id?.id) || '',
        policy_id: '',
        class_id: '',
        invoice_ids: PerformaInvIdsArr,
        comment: watch('performaComment') || '',
        invoice_date: data?.posting_date ? getDateFormate(new Date(data?.posting_date)) : '',
        invoice_time: data?.posting_time,
        invoice_service: PerformaCalcItemsList,
        invoice_information: PerformaInvoiceTotal,
        cash_customer_id: '',
        ins_credit_customer_id: data?.customer_id?.customer_id || '',
      };
      dispatch(CreatePerformaTaxInvoice(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/billing');
          }
        });
    }
  };

  const handlePerformaApprove = () => {
    const body = {
      invoiceIds: [id],
      comment: watch('performaComment') || '',
      activity_log: [],
    };
    dispatch(ApproveInvoice(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) navigate('/billing');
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
        onSubmit={handleSubmit((data) => handlePerformaDraft(data))}
      >
        <Grid item xs={12} md={7}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="performa_code"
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
                name="customer_id"
                label={t('Customer')}
                placeholder="search customers..."
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={performaCustomersList}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => {
                  handleChangeToDraftStatus();
                  if (id) {
                    dispatch(
                      handleInvActivityLogs({
                        check: 'addUpdate',
                        id: `customer_Name_id`,
                        newLog: `Customer Changed from ${singlePerformInvoice?.insurance_company_information?.name} to ${newValue?.name} `,
                      })
                    );
                  }
                  handleCustomer(newValue);
                  dispatch(
                    handlePerformaInvoice({
                      check: 'clear_table',
                    })
                  );
                }}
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
                          singlePerformInvoice?.create_date
                            ? getDateFormate(new Date(singlePerformInvoice?.create_date))
                            : ''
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
                        newLog: `Created Time Changed from ${singlePerformInvoice?.posting_time || ''} to ${newValue} `,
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
          <PerformaCustomerView selectedCustomer={watch('customer_id')} />
        </Grid>
        <Grid item xs={12}>
          <PerformaInvoicesTable />
        </Grid>
        <Grid item xs={12} display="flex">
          {watch('customer_id')?.id && (
            <PerformaSideModal
              isCompany={watch('customer_id')}
              filteredList={filteredList}
              setFilteredList={setFilteredList}
              selectedPolicy={selectedPolicy}
              setSelectedPolicy={setSelectedPolicy}
            />
          )}
          {PerformaCalcItemsList?.length > 0 && (
            <MuiSubmitBtn
              variant="text"
              textSize="1rem"
              marginLeft="0px"
              width="7rem"
              type="button"
              startIcon={<DeleteIcon />}
              text={t('Clear')}
              onClick={() => handleTableClear()}
            />
          )}
        </Grid>
        {PerformaCalcItemsList?.length > 0 && <PerformaInvoiceFooter isCompany={watch('customer_id')} />}
        <Grid item xs={12} align="right">
          {!performaStatus && approve_invoice?.add && id ? (
            <MuiSubmitBtn
              type="button"
              variant="contained"
              width="9rem"
              text="Save as approve"
              onClick={() => handlePerformaApprove()}
            />
          ) : (
            (performaStatus || draft_invoice?.edit) && (
              <MuiSubmitBtn
                type="submit"
                variant="contained"
                width="9rem"
                text="save as draft"
                disabled={!watch('customer_id')?.id || PerformaInvIdsArr?.length === 0}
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
                name="performaComment"
                label={t('Comment')}
                rows={3}
                multiline={true}
                changehandler={(newValue) => {
                  handleChangeToDraftStatus();
                  setValue('performaComment', newValue);
                }}
              />
              <PerformaActivityLogs />
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdatePerformaInvoice;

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
