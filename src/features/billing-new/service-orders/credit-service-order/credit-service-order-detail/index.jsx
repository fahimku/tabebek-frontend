import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation, useParams } from 'react-router-dom';
import CreditCustomerDetails from './CreditCustomerDetails';
import { useSelector } from 'react-redux';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import {
  handlePrintObjectServiceOrderView,
  handleServiceOrderStatus,
  handleSOPatient,
} from '../../config/ServiceOrderSlice';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { GetApprovedServiceOrderView, GetCreditSingleServiceOrder } from '../config/CreditServiceOrderApi';
import {
  handleCreditPractitioners,
  handleCreditSOSelectedItems,
  setSOCreditLoading,
} from '../config/CreditServiceOrderSlice';
import { PatientCredit } from 'src/features/patients/config/PatientApi';
import { GetCashCustomers, GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';
import { currentTime } from 'src/constants/helper';
import CreditSOMultiPractitioners from './CreditSOMultiPractitioners';
import CreditSOSingleDetail from '../credit-so-single-detail';
import ServiceOrderActivityLogs from '../../components/ServiceOrderActivityLogs';

const CreditServiceOrderMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { id } = useParams();
  const { singleCreditSOObj } = useSelector((state) => state.CreditServiceOrderSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_service_order } = roleHasPermissionList;
  const { control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      customer_purchase_order: '',
      order_type: '',
      delivery_date: new Date(),
      create_date: new Date(),
      expiry_date: null,
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      cost_center_id: '',
    },
  });

  const handleSOView = (stId) => {
    dispatch(GetApprovedServiceOrderView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          dispatch(handlePrintObjectServiceOrderView(newObj));

          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || null);
          setValue('expiry_date', newObj?.expiry_date || null);
          setValue('create_time', ctime || currentTime());
          setValue('customer_id', newObj?.bill_type === 'Cash' ? { name: 'Cash' } : newObj?.credit_information);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('comment', '');
          dispatch(PatientCredit(newObj?.patient_id));

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                    type: newObj?.patient_information?.id_type

                  } || '',
                so_type: newObj?.so_section,
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            var finalList = [];
            newObj?.practitioners?.map((docItem) => {
              const findSp = {
                ...docItem?.speciality_information,
                speciality_name: docItem?.speciality_information?.name,
              };
              const billArr = [];
              newObj?.bill_services?.forEach((i) => {
                if (i?.staff_id == docItem?.staff_id || i?.staff_id?.length > 0) {
                  billArr.push(i);
                }
              });
              var obj = {
                staff_id: docItem?.staff_information || '',
                staff_type: null,
                specialty_id: findSp,
                sub_specialty_id: docItem?.sub_speciality_information,
                spList: [],
                srAndPkgList: billArr,
              };

              finalList = [...finalList, obj];
              var fValue = {
                quantity: newObj?.quantity,
                gross_amount: newObj?.gross_amt,
                discount_amount: newObj?.discount_amt,
                before_vat: newObj?.before_vat_amt,
                vat: newObj?.vat_amt,
                citizen_vat_exemption: newObj?.vat_exempt_amt,
                net_amount: newObj?.cash_so_information?.net_amount,
              };
              // dispatch(
              //   handleCashMultiStaffServices({
              //     check: 'REPLACE_ARR',
              //     value: finalList,
              //     fValue,
              //   })
              // );
            });
          } else {
            var doctorList = [];
            newObj?.practitioners?.map((docItem) => {
              var obj = {
                staff_id: docItem?.staff_information || '',
                staff_type: docItem?.type || '',
                specialty_id: {
                  ...docItem?.speciality_information,
                  speciality_name: docItem?.speciality_information?.name,
                },
                sub_specialty_id: docItem?.sub_speciality_information,
                spList: [],
              };
              doctorList.push(obj);
            });
            dispatch(
              handleCreditPractitioners({
                check: 'REPLACE_ARR',
                value: doctorList,
              })
            );

            var fValue = {
              quantity: newObj?.quantity,
              gross_amount: newObj?.gross_amt,
              discount_amount: newObj?.discount_amt,
              before_vat: newObj?.before_vat_amt,
              citizen_vat_exemption: newObj?.vat_exempt_amt,
              net_before_vat: newObj?.before_vat_amt,
              net_amount: newObj?.cash_so_information?.net_amount,
              tax: newObj?.vat_amt,
              // cash_invoice_information
              citizen_vat_exemption: newObj?.cash_so_information?.citizen_vat_exemption,
              co_insurance_with_vat: newObj?.cash_so_information?.co_insurance_with_vat,
              co_insurance: newObj?.cash_so_information?.co_insurance,
              vat_on_co_insurance: newObj?.cash_so_information?.vat_on_co_insurance,
              // credit invoice info
              credit_receivable: newObj?.creidt_so_information?.credit_receivable,
              vat_on_credit_receivable: newObj?.creidt_so_information?.vat_on_credit_receivable,
              vat_exemption_credit_receivable: newObj?.creidt_so_information?.vat_exemption_credit_receivable,
              net_credit_receivable: newObj?.creidt_so_information?.net_credit_receivable,
            };

            dispatch(
              handleCreditSOSelectedItems({
                check: 'list',
                newList: newObj?.bill_services,
                fValue,
              })
            );
          }
        }
        dispatch(setSOCreditLoading(false));
      });
  };

  const handleIsSingleData = (newObj) => {
    dispatch(GetSOStaff())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var doctorList = [];
          var docIds = newObj?.practitioners?.map((i) => i?.staff_id);

          newObj?.practitioners?.map((docItem) => {
            const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);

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
                  const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
                  const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
                  var obj = {
                    staff_id: findDoc || '',
                    staff_type: null,
                    specialty_id: findSp,
                    sub_specialty_id: findSubSp,
                    spList: data?.data,
                  };
                  doctorList = [...doctorList, obj];

                  dispatch(
                    handleCreditPractitioners({
                      check: 'REPLACE_ARR',
                      value: doctorList,
                    })
                  );

                  var billArr = [];
                  newObj?.bill_services?.forEach((i) => {
                    if (i?.type === 'Service') {
                      billArr.push({
                        ...i,
                        discount: i?.implement_discount,
                        discount_amount: i?.implement_discount_amount,
                        staff_id: docIds,
                      });
                    } else {
                      var pArr = [];
                      i?.services?.map((pItem) => {
                        pArr.push({
                          ...pItem,
                          discount: pItem?.implement_discount,
                          discount_amount: pItem?.implement_discount_amount,
                          staff_id: docIds,
                        });
                      });
                      billArr.push({
                        ...i,
                        services: pArr,
                        staff_id: docIds,
                      });
                    }
                  });

                  dispatch(
                    handleCreditSOSelectedItems({
                      check: 'list',
                      newList: billArr,
                      fValue: null,
                    })
                  );

                  dispatch(
                    handleCreditSOSelectedItems({
                      check: 'calc',
                      c_id: newObj?.patient_information?.country_id,
                      coInsMax: newObj?.credit_customer_information?.maximum_payable,
                      coInsPatientShare: newObj?.credit_customer_information?.patient_share,
                      type: soPatient?.patient_id?.id_type,
                    })
                  );

                  dispatch(setSOCreditLoading(false));
                  if (approve_service_order?.add && !state?.isAmendSO) {
                    dispatch(handleServiceOrderStatus(false));
                  } else {
                    dispatch(handleServiceOrderStatus(true));
                  }
                } else {
                  dispatch(setSOCreditLoading(false));
                  toast.error('Something went wrong.');
                }
              });
          });
        } else {
          dispatch(setSOCreditLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  const handleIsMultipleData = (newObj) => {
    dispatch(GetSOStaff())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var finalList = [];

          newObj?.practitioners?.map((docItem) => {
            const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);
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
                  const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
                  const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
                  const billArr = [];
                  newObj?.bill_services?.forEach((i) => {
                    if (
                      i?.staff_id == findDoc?.id ||
                      (i?.services?.length > 0 && i?.services[0]?.staff_id == findDoc?.id)
                    ) {
                      if (i?.type === 'Service') {
                        billArr.push({
                          ...i,
                          discount: i?.implement_discount,
                          discount_amount: i?.implement_discount_amount,
                        });
                      } else {
                        var pArr = [];
                        i?.services?.map((pItem) => {
                          pArr.push({
                            ...pItem,
                            discount: pItem?.implement_discount,
                            discount_amount: pItem?.implement_discount_amount,
                          });
                        });
                        billArr.push({
                          ...i,
                          services: pArr,
                        });
                      }
                    }
                  });
                  var obj = {
                    staff_id: findDoc || '',
                    staff_type: null,
                    specialty_id: findSp,
                    sub_specialty_id: findSubSp,
                    spList: data?.data,
                    srAndPkgList: billArr,
                  };

                  finalList = [...finalList, obj];
                  // dispatch(
                  //   handleCreditMultiDocServices({
                  //     check: 'REPLACE_ARR',
                  //     value: finalList,
                  //     fValue: null,
                  //   })
                  // );
                  // dispatch(
                  //   handleCashMultiStaffServices({
                  //     check: 'CASH_MULTI_CALC',
                  //     c_id: newObj?.patient_information?.country_id,
                  //   })
                  // );
                }
              });
          });
          dispatch(setSOCreditLoading(false));
          if (approve_service_order?.add) {
            dispatch(handleServiceOrderStatus(false));
          } else {
            dispatch(handleServiceOrderStatus(true));
          }
        } else {
          dispatch(setSOCreditLoading(false));
          if (approve_service_order?.add) {
            dispatch(handleServiceOrderStatus(false));
          } else {
            dispatch(handleServiceOrderStatus(true));
          }
        }
      });
  };

  const handleSODraft = (dId) => {
    dispatch(GetCreditSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || null);
          setValue('expiry_date', newObj?.expiry_date || null);
          setValue('create_time', ctime || currentTime());
          setValue('customer_purchase_order', '');
          // setValue('order_type', '');
          setValue('warehouses_id', '');
          dispatch(PatientCredit(newObj?.patient_id));

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                    type: newObj?.patient_information?.id_type

                  } || '',
                so_type: newObj?.so_section,
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            handleIsMultipleData(newObj);
          } else {
            handleIsSingleData(newObj);
          }
        } else {
          dispatch(setSOCreditLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  // console.log({ state });

  useEffect(() => {
    reset();
    if (state?.fromStatus) {
      handleSOView(id);
    }
    if (state?.isAmendSO) {
      handleSODraft(id || singleCreditSOObj?.id);
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id && viewOnly) {
      handleSOView(id);
    } else if ((id || singleCreditSOObj?.id) && state?.status === 'Draft') {
      handleSODraft(id || singleCreditSOObj?.id);
    } else if (id && !state?.status) {
      // console.log(1);
      handleSODraft(id || singleCreditSOObj?.id);
    } else {
      dispatch(GetCashCustomers());
    }
    setValue('order_type', 'Sales');
  }, [state, id, singleCreditSOObj?.id]);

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
          <CreditCustomerDetails control={control} viewOnly={viewOnly} watch={watch} setValue={setValue} />
        </Grid>
        {soPatient?.so_type === 'Single' && (
          <CreditSOSingleDetail
            control={control}
            watch={watch}
            setValue={setValue}
            handleSODraft={handleSODraft}
            handleSOView={handleSOView}
          />
        )}
        {soPatient?.so_type === 'Multiple' && (
          <Grid item xs={12}>
            <CreditSOMultiPractitioners />
          </Grid>
        )}
      </Grid>

      <Grid item xs={12} mt={2}>
        <AccordionStyle>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
            <HeadTitle>Comments & Logs</HeadTitle>
          </AccordionSummary>
          <AccordionDetails>
            {!viewOnly && (
              <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                multiline={true}
                changehandler={() => {
                  dispatch(handleServiceOrderStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            )}
            <ServiceOrderActivityLogs logsData={singleCreditSOObj?.service_order_log} />
          </AccordionDetails>
        </AccordionStyle>
      </Grid>
    </>
  );
};

export default CreditServiceOrderMain;
