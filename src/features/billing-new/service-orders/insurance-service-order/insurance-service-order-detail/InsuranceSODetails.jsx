import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import InsuranceSOCustomerDetail from './InsuranceSOCustomerDetail';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleFetchObj, handleServiceOrderStatus, handleUnallocateAmount } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InsuranceSOAssignedItemsTable from './InsuranceSOAssignedItemsTable';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import InsuranceSOSideModal from '../insurance-service-order-side-modal';
import { toast } from 'react-toastify';
import InsuranceSOFooterCalc from './InsuranceSOFooterCalc';
import moment from 'moment';
import { CreateInsSO, GetInsServiceOrder, InsSoView, UpdateInsSO } from '../config/ServiceOrderInsuranceApi';
import { handleSplitPaymentMode } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import { handleInsSOReset, handleInsSOSelectedItems } from '../config/ServiceOrderInsuranceSlice';
import { GetSOStaff, GetUnallocatedPayments, SOStaffSp } from '../../config/ServiceOrderApi';
import { SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import { currentTime } from 'src/constants/helper';
import ServiceOrderAdvancePayment from '../../cash-service-order/cash-service-order-detail/ServiceOrderAdvancePayment';

const InsuranceSODetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { insSelectedItems, insSOFooterObj, insSOObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { fetchObj, serviceOrderStatus, unallocatedPaymentList, totalUnallocatedAmt } = useSelector(
    (state) => state.ServiceOrderSlice
  );
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  // console.log({ insSelectedItems });

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      create_date: new Date(),
      delivery_date: new Date(),
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      receipt_amount: 0,
      order_type: '',
    },
  });

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleStateApi = (stId) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(InsSoView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          // dispatch(handlePrintObjectServiceOrderView(newObj));
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_id', newObj?.cusotmers?.cash_customer_information);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('receipt_amount', newObj?.cash_so_information?.receipt_amount);
          dispatch(
            handleUnallocateAmount({
              check: 'fillAllow',
              advanceAmt: newObj?.cash_so_information?.credit_applied,
            })
          );

          const spObj = {
            id: newObj?.speciality_information?.id,
            speciality_name: newObj?.speciality_information?.name,
          };

          dispatch(
            handleFetchObj({
              check: 'replaceObj',
              specialty_id: spObj,
              sub_specialty_id: newObj?.sub_speciality_information,
              staff_id: newObj?.staff_information || '',
              patient_id:
                { ...newObj?.patient_information, id: newObj?.patient_id, bill_type: newObj?.bill_type } || '',
            })
          );

          var pArr = [];
          newObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );
        }
      });
  };

  const handleDraftApi = (dId) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(GetInsServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const coInsMax = newObj?.patient_insurance_information?.coinsurance_maximum;
          const coInsPatientShare = newObj?.patient_insurance_information?.coinsurance_patient_share;

          dispatch(
            handleInsSOSelectedItems({
              check: 'calc',
              c_id: newObj?.patient_information?.country_id,
              coInsMax,
              coInsPatientShare,
            })
          );

          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('receipt_amount', newObj?.cash_so_information?.receipt_amount);
          dispatch(SinglePatientInsurance(newObj?.patient_information?.patient_id));

          var pArr = [];
          newObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );

          const body = {
            patient_id: newObj?.patient_id,
            invoice_id: '',
            service_order_id: id,
          };
          dispatch(GetUnallocatedPayments(body))
            .unwrap()
            .then(({ data }) => {
              dispatch(
                handleUnallocateAmount({
                  check: 'fillAllow',
                  advanceAmt: newObj?.cash_so_information?.credit_applied,
                })
              );
            });

          dispatch(GetSOStaff())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findDoc = data?.data?.find((i) => i?.id === newObj?.staff_id);
                dispatch(
                  SOStaffSp({
                    date: '',
                    practitioner_id: findDoc?.id,
                    allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
                  })
                )
                  .unwrap()
                  .then(({ data }) => {
                    if (data?.success && data?.data?.length > 0) {
                      const findSp = data?.data?.find((i) => i?.id === newObj?.specialty_id);
                      const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === newObj?.sub_specialty_id);

                      dispatch(
                        handleFetchObj({
                          check: 'replaceObj',
                          specialty_id: findSp,
                          sub_specialty_id: findSubSp,
                          staff_id: findDoc || '',
                          patient_id:
                            {
                              ...newObj?.patient_information,
                              id: newObj?.patient_id,
                              bill_type: newObj?.bill_type,
                            } || '',
                        })
                      );
                    }
                  });
              }
            });
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id && viewOnly) {
      handleStateApi(state?.id);
    }
    if ((id || insSOObj?.id) && !viewOnly) {
      handleDraftApi(id || insSOObj?.id);
    }
    setValue('order_type', 'Sales');
  }, [state, id, insSOObj?.id]);

  const handleAddserviceBtn = () => {
    if (!fetchObj?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!fetchObj?.staff_id?.id) return toast.warn('Please select doctor first.');
    else setShow(true);
  };

  const handleSelectedItems = () => {
    var billArr = [];
    var Apptdate = new Date(insSOObj?.appointment_information?.appointment_date) > new Date('2012-01-01');
    insSelectedItems?.map((i) => {
      var servicePkgObj = {
        // id: insSOObj?.status === 'Amend' ? i?.service_package_id : i?.id,
        id: i?.id,
        code: i?.code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
        english_description: i?.english_description,
        arabic_description: i?.arabic_description,
        classification: i?.classification_information?.name || i?.classification,
        sub_classification: i?.sub_classification_information?.name || i?.sub_classification,
        price: i?.price,
        gross_amount: i?.gross_amount,
        discount: i?.discount,
        discount_amount: i?.discount_amount,
        before_vat: i?.before_vat,
        vat: i?.vat_amount,
        vat_exemption: i?.vat_exemption,
        net_amount: i?.net_amount,
        service_duration: i?.service_duration,
        tax: i?.tax_information?.precentage || i?.tax || '',
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        type: i?.type,
        approval: i?.approval_status || '',
        allow_bulk: i?.inventory_setting_information?.allow_bulk || false,
        ins_credit_vat_exempt: i?.vat_exemption,
      };
      var bulkStatus = false;
      if (id && Apptdate) {
        if (i?.quantity === i?.appt_qty || i?.quantity <= 1) {
          bulkStatus = false;
        } else {
          bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
        }
      } else {
        bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
      }
      servicePkgObj.order_item_id = i?.order_item_id;
      servicePkgObj.service_order_id = i?.service_order_id;
      servicePkgObj.service_type = i?.service_type;
      servicePkgObj.allow_bulk = bulkStatus;
      servicePkgObj.appt_qty = i?.appt_qty || 0;
      billArr.push(servicePkgObj);
    });
    var mainOrderTypeList = billArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

    return { billArr, getUniqueOrderArr };
  };

  const handleInsSO = (type) => {
    if (insSelectedItems?.length <= 0) return toast.warn('Please select atleast one Item.');
    var advanceAmt = parseFloat(totalUnallocatedAmt) || 0;
    var netAmt = parseFloat(insSOFooterObj?.net_amount) || 0;
    var receiptAmt = parseFloat(watch('receipt_amount')) || 0;
    var diffAmt = netAmt - receiptAmt;
    var totalReceived = receiptAmt + advanceAmt;
    var pendingAmt = netAmt - totalReceived;
    var paidStatus =
      totalReceived === 0
        ? 'Unpaid'
        : totalReceived < netAmt
          ? 'Partially Paid'
          : totalReceived === netAmt
            ? 'Paid'
            : '';
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    var isBulkService = null;
    // if (type === 'Approved' && insSOObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = insSelectedItems?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }
    splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
        isFilled.push(true);
      } else {
        modeArr.push({
          id: i?.id || '',
          payment_mode_id: i?.mode_of_payment?.id,
          payment_method: i?.mode_of_payment?.mode,
          payment_transaction_id: i?.trans_id,
          amount: parseFloat(i?.amount),
        });
      }
      return i.mode_of_payment?.mode;
    });
    if (!fetchObj?.specialty_id?.id) toast.warn('Please select speciality');
    else if (diffAmt < advanceAmt) toast.warn('Please adjust your advance amount');
    else if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else if (isBulkService?.id) {
      // setBulkServiceModal(true);
      // setCheckedApptQty(true);
    } else {
      var { billArr, getUniqueOrderArr } = handleSelectedItems();
      var usedAdvance = [];
      unallocatedPaymentList?.map((item) => {
        if (Number(item?.allocate_amount) > 0) {
          usedAdvance.push({
            ...item,
            allocate_amount: parseFloat(item?.allocate_amount),
          });
        }
      });
      const body = {
        id: id || insSOObj?.id,
        obj: {
          ins_credit_customer_id: selectedPatientInsurance?.customer_id || '',
          cash_invoice_id: insSOObj?.cash_so_information?.id || '',
          performa_invoice_id: insSOObj?.insurance_so_information?.id || '',
          patient_id: fetchObj?.patient_id?.id || '',
          patient_type: 'Insurance',
          specialty_id: fetchObj?.specialty_id?.id || '',
          sub_specialty_id: fetchObj?.sub_specialty_id?.id || '',
          staff_id: fetchObj?.staff_id?.id || '',
          bill_type: 'Insurance',
          business_unit_id: logedInBUObj?.id || '',
          comment: watch('comment') || '',
          activity_log: 'llllloooooogggggg',
          delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
          create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
          create_time: watch('create_time'),
          allow_bulk: logedInBUObj?.setting?.allow_bulk,
          customer_id: insSOObj?.cash_customer?.id || watch('cash_customer')?.id || '',
          gross_amt: insSOFooterObj?.gross_amount,
          discount_amt: insSOFooterObj?.discount_amount,
          before_vat_amt: insSOFooterObj?.net_before_vat,
          vat_amt: insSOFooterObj?.tax,
          vat_exempt_amt: insSOFooterObj?.citizen_vat_exemption,
          grand_total: insSOFooterObj?.net_amount,
          quantity: insSOFooterObj?.quantity,
          service_type: getUniqueOrderArr?.toString() || '',
          so_type: 'Cash Insurance',
          paid_status: paidStatus || '',
          pending_total: pendingAmt,
          paid_total: totalReceived,
          so_information: {
            net_before_vat: insSOFooterObj?.net_before_vat,
            tax: insSOFooterObj?.tax,
            citizen_vat_exemption: insSOFooterObj?.citizen_vat_exemption,
            net_amount: insSOFooterObj?.net_amount,
            credit_applied: advanceAmt,
            receipt_amount: receiptAmt,
            pending_amount: pendingAmt,
            // ins obj
            insurance_credit_receivable: insSOFooterObj?.insurance_receivable,
            vat_on_insurance_credit_receivable: insSOFooterObj?.vat_on_insurance_receivable,
            net_insurance_credit_receivable: insSOFooterObj?.net_insurance_receivable,
            coInsurance: selectedPatientInsurance?.coinsurance_patient_share,
            coInsuranceMax: selectedPatientInsurance?.coinsurance_maximum,
            insurance_id: selectedPatientInsurance?.insurance_id,
            policy_id: selectedPatientInsurance?.policy_id,
            class_id: selectedPatientInsurance?.class_id,
            credit_by_id: '',
            credit_company_id: '',
            credit_id: '',
          },
          advance_use: usedAdvance,
          payment_method: modeArr,
          bill_services: billArr,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: insSOObj?.appt_class_id || '',
          type: insSOObj?.type || '',
        },
      };
      if (id) {
        setLoading(true);
        dispatch(UpdateInsSO(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (type === 'Draft') {
                handleDraftApi(id);
                if (approve_service_order?.add) {
                  dispatch(handleServiceOrderStatus(false));
                } else {
                  dispatch(handleServiceOrderStatus(true));
                }
              } else {
                dispatch(
                  handleInsSOSelectedItems({
                    check: 'empty',
                  })
                );
                dispatch(
                  handleSplitPaymentMode({
                    check: 'empty',
                  })
                );
                dispatch(
                  handleInsSOReset({
                    check: 'reset',
                  })
                );
                handleStateApi(id);
                dispatch(handleServiceOrderStatus(false));
                navigate(`/billing/view-service-order/${id}`, {
                  state: {
                    isView: true,
                    id: id,
                    status: 'To Deliver and Bill',
                  },
                });
              }
            }
            setLoading(false);
          });
      } else {
        const createBody = {
          patient_id: fetchObj?.patient_id?.id,
          patient_type: 'Insurance',
          specialty_id: fetchObj?.specialty_id?.id,
          sub_specialty_id: fetchObj?.sub_specialty_id?.id,
          staff_id: fetchObj?.staff_id?.id,
          bill_type: 'Insurance',
          business_unit_id: logedInBUObj?.id,
          comment: watch('comment') || '',
          delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
          create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
          create_time: watch('create_time'),
          allow_bulk: true,
          gross_amt: insSOFooterObj?.gross_amount,
          discount_amt: insSOFooterObj?.discount_amount,
          before_vat_amt: insSOFooterObj?.net_before_vat,
          vat_amt: insSOFooterObj?.tax,
          vat_exempt_amt: insSOFooterObj?.citizen_vat_exemption,
          grand_total: insSOFooterObj?.net_amount,
          quantity: insSOFooterObj?.quantity,
          service_type: getUniqueOrderArr?.toString(),
          so_type: 'Cash Insurance',
          paid_status: paidStatus,
          pending_total: pendingAmt,
          paid_total: totalReceived,
          so_information: {
            net_before_vat: insSOFooterObj?.net_before_vat,
            tax: insSOFooterObj?.tax,
            citizen_vat_exemption: insSOFooterObj?.citizen_vat_exemption,
            net_amount: insSOFooterObj?.net_amount,
            credit_applied: advanceAmt,
            receipt_amount: receiptAmt,
            pending_amount: pendingAmt,
            // ins obj
            insurance_credit_receivable: insSOFooterObj?.insurance_receivable,
            vat_on_insurance_credit_receivable: insSOFooterObj?.vat_on_insurance_receivable,
            net_insurance_credit_receivable: insSOFooterObj?.net_insurance_receivable,
            coInsurance: selectedPatientInsurance?.coinsurance_patient_share,
            coInsuranceMax: selectedPatientInsurance?.coinsurance_maximum,
            insurance_id: selectedPatientInsurance?.insurance_id,
            policy_id: selectedPatientInsurance?.policy_id,
            class_id: selectedPatientInsurance?.class_id,
            credit_by_id: '',
            credit_company_id: '',
            credit_id: '',
          },
          advance_use: usedAdvance,
          payment_method: modeArr,
          bill_services: billArr,
          is_so: true,
        };
        setLoading(true);
        dispatch(CreateInsSO(createBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (approve_service_order?.add) {
                dispatch(handleServiceOrderStatus(false));
              } else {
                dispatch(handleServiceOrderStatus(true));
              }
              handleDraftApi(data?.data);
              navigate(`/billing/update-service-order/${data?.data}`);
            }
            setLoading(false);
          });
      }
    }
  };

  const handleAdded = (value) => {
    dispatch(handleServiceOrderStatus(value));
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <InsuranceSOCustomerDetail control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12}>
            <ServiceOrderAdvancePayment setValue={setValue} viewOnly={viewOnly} />
          </Grid>
        )}
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="warehouses_id"
            label={t('Warehouse')}
            disabled={viewOnly}
            changehandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <InsuranceSOAssignedItemsTable tableData={insSelectedItems} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12}>
          {!viewOnly && service_order_add_item?.add && (
            <MuiSubmitBtn
              text="Add Item"
              variant="text"
              type="button"
              width="7rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddserviceBtn()}
            />
          )}
        </Grid>
        <InsuranceSOFooterCalc
          viewOnly={viewOnly}
          handleAdded={handleAdded}
          control={control}
          setValue={setValue}
          watch={watch}
        />
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!serviceOrderStatus && approve_service_order?.add && id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                // disabled={!insSOObj?.id}
                text="save as approve"
                onClick={() => handleInsSO('Approved')}
              />
            ) : (
              (serviceOrderStatus || draft_service_order?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  // disabled={loading || !serviceOrderStatus}
                  disabled={loading}
                  text="save as draft"
                  onClick={() => handleInsSO('Draft')}
                />
              )
            )}
          </Grid>
        )}
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                disabled={viewOnly}
                multiline={true}
                changehandler={() => {
                  dispatch(handleServiceOrderStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
              {/* <ServiceOrderActivityLogs /> */}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
      {show && <InsuranceSOSideModal open={show} close={() => setShow(false)} />}
    </>
  );
};

export default InsuranceSODetails;
