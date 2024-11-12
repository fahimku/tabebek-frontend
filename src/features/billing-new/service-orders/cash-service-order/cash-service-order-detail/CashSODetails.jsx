import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { GetCashCustomers, GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';
import { useLocation, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { currentTime } from 'src/constants/helper';
import { t } from 'i18next';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import ServiceOrderActivityLogs from '../../components/ServiceOrderActivityLogs';
import {
  handlePrintObjectServiceOrderView,
  handleSOPatient,
  handleServiceOrderStatus,
} from '../../config/ServiceOrderSlice';
import CustomerDetails from './CustomerDetails';
import SOPatientDetail from '../../components/SOPatientDetail';
import {
  EmptyLogs,
  handleCashMultiStaffServices,
  handlePractitioners,
  handleSOSelectedItems,
  setSOLoading,
} from '../config/CashServiceOrderSlice';
import { GetApprovedServiceOrderView, GetSingleServiceOrder } from '../config/CashServiceOrderApi';
import CashSOSingleDetail from '../cash-so-single-detail';
import CashSOMultiDetails from '../cash-so-multi-detail';
import { toast } from 'react-toastify';

const CashSODetails = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      customer_purchase_order: '',
      order_type: '',
      delivery_date: new Date(),
      create_date: new Date(),
      expiry_date: new Date(),
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      cost_center_id: '',
    },
  });
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  // console.log({ singleServiceOrderObj });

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
          setValue('create_date', new Date(cdate) || new Date());
          setValue('expiry_date', newObj?.expiry_date || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_id', newObj?.cusotmers[0]?.customer_information);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('comment', '');

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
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
                if (i?.staff_id == docItem?.staff_id) {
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
              dispatch(
                handleCashMultiStaffServices({
                  check: 'REPLACE_ARR',
                  value: finalList,
                  fValue,
                })
              );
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
              handlePractitioners({
                check: 'REPLACE_ARR',
                value: doctorList,
              })
            );

            var fValue = {
              quantity: newObj?.quantity,
              gross_amount: newObj?.gross_amt,
              discount_amount: newObj?.discount_amt,
              before_vat: newObj?.before_vat_amt,
              vat: newObj?.vat_amt,
              citizen_vat_exemption: newObj?.vat_exempt_amt,
              net_amount: newObj?.cash_so_information?.net_amount,
            };
            console.log({ fValue });

            dispatch(
              handleSOSelectedItems({
                check: 'list',
                newList: newObj?.bill_services,
                fValue,
              })
            );
          }
        }
        dispatch(setSOLoading(false));
      });
  };

  const handleIsSingleData = (newObj) => {
    dispatch(GetSOStaff())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var doctorList = [];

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
                    handlePractitioners({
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
                      });
                    } else {
                      var pArr = [];
                      i?.services?.map((pItem) => {
                        pArr.push({
                          ...pItem,
                          max_discount: pItem?.discount,
                          max_discount_amount: pItem?.discount_amount,
                          discount: pItem?.implement_discount,
                          discount_amount: pItem?.implement_discount_amount,
                        });
                      });
                      billArr.push({
                        ...i,
                        services: pArr,
                      });
                    }
                  });

                  dispatch(
                    handleSOSelectedItems({
                      check: 'list',
                      newList: billArr,
                      fValue: null,
                    })
                  );
                  dispatch(
                    handleSOSelectedItems({
                      check: 'calc',
                      c_id: newObj?.patient_information?.country_id,
                    })
                  );
                  dispatch(setSOLoading(false));
                  if (approve_service_order?.add && !state?.isAmendSO) {
                    dispatch(handleServiceOrderStatus(false));
                  } else {
                    dispatch(handleServiceOrderStatus(true));
                  }
                } else {
                  dispatch(setSOLoading(false));
                  toast.error('Something went wrong.');
                }
              });
          });
        } else {
          dispatch(setSOLoading(false));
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
                            max_discount: pItem?.discount,
                            max_discount_amount: pItem?.discount_amount,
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
                  dispatch(
                    handleCashMultiStaffServices({
                      check: 'REPLACE_ARR',
                      value: finalList,
                      fValue: null,
                    })
                  );
                  dispatch(
                    handleCashMultiStaffServices({
                      check: 'CASH_MULTI_CALC',
                      c_id: newObj?.patient_information?.country_id,
                    })
                  );
                }
              });
          });
          if (state?.isAmendSO) dispatch(EmptyLogs());
          if (state?.isAmendSO) {
            dispatch(handleServiceOrderStatus(true));
          } else {
            if (approve_service_order?.add && !state?.isAmendSO) {
              dispatch(handleServiceOrderStatus(false));
            } else {
              dispatch(handleServiceOrderStatus(true));
            }
          }
          dispatch(setSOLoading(false));
        } else {
          dispatch(setSOLoading(false));
          if (approve_service_order?.add) {
            dispatch(handleServiceOrderStatus(false));
          } else {
            dispatch(handleServiceOrderStatus(true));
          }
        }
      });
  };

  const handleSODraft = (dId) => {
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || new Date());
          setValue('expiry_date', newObj?.expiry_date || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_id', newObj?.cash_customer_information);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');

          if (state?.isAmendSO) dispatch(EmptyLogs());
          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            handleIsMultipleData(newObj);
          } else {
            handleIsSingleData(newObj);
          }
        } else {
          dispatch(setSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  useEffect(() => {
    reset();
    if (state?.fromStatus) {
      handleSOView(id);
    }
    if (state?.isAmendSO && (id || singleServiceOrderObj?.id)) {
      handleSODraft(id || singleServiceOrderObj?.id);
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (viewOnly && id) {
      // console.log(state?.status);
      handleSOView(id);
    } else if ((id || singleServiceOrderObj?.id) && state?.status === 'Draft') {
      // console.log(2);
      handleSODraft(id || singleServiceOrderObj?.id);
    } else if (id && !state?.status) {
      // console.log(1);
      handleSODraft(id || singleServiceOrderObj?.id);
    } else {
      dispatch(GetCashCustomers())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('customer_id', data?.data);
          }
        });
    }

    // if (state?.refrral_so_id) {
    //   handleRefrralApi(state?.refrral_so_id);
    // }
    setValue('order_type', 'Sales');
    // setValue('customer_id', {
    //   id: 106,
    //   name: 'Cash',
    // });
  }, [state, id, singleServiceOrderObj?.id]);

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} />
        </Grid>
        {soPatient?.is_multiple ? (
          <CashSOMultiDetails
            control={control}
            watch={watch}
            handleSODraft={handleSODraft}
            handleSOView={handleSOView}
          />
        ) : soPatient?.is_group ? (
          <CashSOSingleDetail
            control={control}
            watch={watch}
            setValue={setValue}
            handleSODraft={handleSODraft}
            handleSOView={handleSOView}
          />
        ) : (
          <CashSOSingleDetail
            control={control}
            watch={watch}
            setValue={setValue}
            handleSODraft={handleSODraft}
            handleSOView={handleSOView}
          />
        )}
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>{t('accounting_dimentions')}</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField name="cost_center" disabled={viewOnly} label={t('Cost Center')} rows={3} />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>{t('comments_and_logs')}</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!viewOnly && (
                <MuiTextField
                  name="comment"
                  label={t('comment')}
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
              )}
              <ServiceOrderActivityLogs logsData={singleServiceOrderObj?.service_order_log} />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};
export default CashSODetails;
// const handleRefrralApi = (rId) => {
//   dispatch(GetRefrralServiceOrder(rId))
//     .unwrap()
//     .then(({ data }) => {
//       if (data?.success) {
//         const newObj = data?.data;
//         var docId = newObj?.to_staff_information?.id;
//         const mergedArr = [...newObj?.services, ...newObj?.packages];
//         dispatch(
//           handleSOSelectedItems({
//             check: 'list',
//             newList: mergedArr,
//           })
//         );

//         var cdate = newObj?.referral_date?.split(' ')[0];
//         var ctime = newObj?.referral_date?.split(' ')[1];
//         // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
//         setValue('create_date', new Date(cdate) || new Date());
//         setValue('create_time', ctime || currentTime());

//         setValue('customer_purchase_order', '');
//         setValue('warehouses_id', '');

//         dispatch(
//           handleSOPatient({
//             check: 'REPLACE_OBJ',
//             value: {
//               patient_id:
//                 {
//                   ...newObj?.patient_information,
//                   id: newObj?.patient_id,
//                   bill_type: newObj?.bill_type,
//                 } || '',
//               is_group: false,
//               is_multiple: false,
//             },
//           })
//         );

//         dispatch(GetSOStaff())
//           .unwrap()
//           .then(({ data }) => {
//             if (data?.success) {
//               var doctorList = [];

//               newObj?.practitioners?.map((docItem) => {
//                 const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);
//                 dispatch(
//                   SOStaffSp({
//                     date: '',
//                     practitioner_id: findDoc?.id,
//                     allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
//                   })
//                 )
//                   .unwrap()
//                   .then(({ data }) => {
//                     if (data?.success && data?.data?.length > 0) {
//                       const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
//                       const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
//                       var obj = {
//                         staff_id: findDoc || '',
//                         staff_type: null,
//                         specialty_id: findSp,
//                         sub_specialty_id: findSubSp,
//                         spList: data?.data,
//                       };
//                       doctorList = [...doctorList, obj];
//                       dispatch(
//                         handlePractitioners({
//                           check: 'REPLACE_ARR',
//                           value: doctorList,
//                         })
//                       );
//                     }
//                   });
//               });
//             }
//           });
//       }
//     });
// };
