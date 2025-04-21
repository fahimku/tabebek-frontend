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
import SOPatientDetail from '../../components/SOPatientDetail';
import {
  EmptyLogs,
  handleCashMultiStaffServices,
  handleCashSOReset,
  setSOLoading,
} from '../config/CashServiceOrderSlice';
import {
  GetApprovedServiceOrderView,
  GetRefrralServiceOrder,
  GetSingleServiceOrder,
} from '../config/CashServiceOrderApi';
import CashSOMultiDetails from '../cash-so-multi-detail';
import { toast } from 'react-toastify';
import { provider_types } from 'src/services/shared/SharedObjects';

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
      expiry_date: null,
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      referral_id: '',
      cost_center_id: '',
    },
  });
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;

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
          setValue('create_time', ctime || '');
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
                    type: newObj?.patient_information?.id_type,
                    referred_by_information: newObj?.patient_referral?.referred_by_information,
                  } || '',
                so_type: newObj?.so_section,
              },
            })
          );
          var finalList = [];

          newObj?.practitioners?.map((docItem) => {
            const dType = provider_types?.find((i) => i?.value === docItem?.type);
            const findSp = {
              ...docItem?.speciality_information,
              speciality_name: docItem?.speciality_information?.name,
            };
            const billArr = [];
            newObj?.bill_services?.forEach((i) => {
              if (i?.type === 'Package' && i?.staff_id?.length > 0) {
                billArr.push(i);
              } else if (i?.type === 'Service' && i?.staff_id == docItem?.staff_id) {
                billArr.push(i);
              }
            });
            var obj = {
              staff_id: docItem?.staff_information || '',
              staff_type: dType,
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
                type: newObj?.patient_information?.id_type,
                check: 'REPLACE_ARR',
                value: finalList,
                fValue,
              })
            );
          });
        }
        dispatch(setSOLoading(false));
      });
  };

  const handleReferralApi = (rId) => {
    dispatch(GetRefrralServiceOrder(rId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var newObj = data?.data;

          var cdate = newObj?.referral_date?.split(' ')[0];
          var ctime = newObj?.referral_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || null);
          setValue('expiry_date', null);
          setValue('create_time', ctime || currentTime());
          // setValue('customer_id', newObj?.cusotmers[0]?.customer_information);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('comment', '');
          newObj?.referral_id && setValue('referral_id', newObj?.referral_id || '');

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                    type: newObj?.patient_information?.id_type,
                    referred_by_information: newObj?.patient_referral?.referred_by_information,
                  } || '',
                so_type: 'Single',
              },
            })
          );

          dispatch(GetSOStaff())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findDoc = data?.data?.find((i) => i?.id === newObj?.to_staff_information?.id);
                const dType = provider_types[0];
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
                      const findSp = data?.data?.find((i) => i?.id === newObj?.from_speciality_information?.id);
                      const findSubSp = findSp?.sub_specialities[0];

                      var obj = {
                        staff_id: findDoc || '',
                        staff_type: dType,
                        specialty_id: findSp,
                        sub_specialty_id: findSubSp,
                        spList: data?.data,
                        srAndPkgList: newObj?.services,
                      };

                      dispatch(
                        handleCashMultiStaffServices({
                          check: 'REPLACE_ARR',
                          type: newObj?.patient_information?.id_type,
                          value: [obj],
                          fValue: null,
                        })
                      );
                      dispatch(
                        handleCashMultiStaffServices({
                          check: 'CASH_MULTI_CALC',
                          c_id: newObj?.patient_information?.country_id,
                          type: newObj?.patient_information?.id_type,
                        })
                      );
                    }
                  });
              }
            });

          // let totalQuantity = 0;
          // let totalGrossAmount = 0;
          // let totalBeforeVat = 0;
          // let totalVat = 0;
          // let totalVatExemption = 0;

          // if (newObj?.services?.length > 0) {
          //   newObj.services.forEach((service) => {
          //     const grossAmount = service.price * service.quantity;
          //     const discountTotal = service.discount_amount * service.quantity;
          //     const beforeVat = grossAmount - discountTotal;
          //     const vat = beforeVat * (service.tax_information.precentage / 100);
          //     const isVatExempt = newObj?.patient_information?.id_type === 'ID';
          //     totalQuantity += service.quantity;
          //     totalGrossAmount += grossAmount;
          //     totalBeforeVat += beforeVat;
          //     totalVat += vat;
          //     totalVatExemption += isVatExempt ? vat : 0;
          //   });
          // }

          // newObj = {
          //   ...newObj,
          //   quantity: totalQuantity,
          //   gross_amount: totalGrossAmount,
          //   before_vat: totalBeforeVat,
          //   vat: totalVat,
          //   vat_exemption: totalVatExemption,
          //   tax: 15,
          //   net_amount: totalBeforeVat + totalVat,
          // };

          // var finalList = [];
          // const findSp = {
          //   ...newObj?.speciality_information,
          //   speciality_name: newObj?.speciality_information?.name,
          // };
          // const billArr = [];
          // newObj?.services?.forEach((service) => {
          //   const gross_amount = service.price * service.quantity;
          //   const discountTotal = service.discount_amount * service.quantity;
          //   const before_vat = gross_amount - discountTotal;
          //   const vat = before_vat * (service.tax_information.precentage / 100);
          //   const isVatExempt = newObj?.patient_information?.id_type === 'ID';

          //   const modifiedService = {
          //     ...service,
          //     gross_amount: gross_amount,
          //     before_vat: before_vat,
          //     vat: vat,
          //     vat_exemption: isVatExempt ? vat : 0,
          //     tax: 15,
          //     bill_type: 'Cash',
          //     net_amount: isVatExempt ? before_vat : before_vat + vat,
          //   };

          //   billArr.push(modifiedService);
          // });

          // var obj = {
          //   staff_id: newObj?.to_staff_information || '',
          //   staff_type: {
          //     id: 1,
          //     title: 'Primary provider',
          //     value: 'primary',
          //   },
          //   specialty_id: findSp,
          //   sub_specialty_id: newObj?.sub_speciality_information,
          //   spList: [],
          //   srAndPkgList: billArr,
          // };

          // finalList = [...finalList, obj];
          // var fValue = {
          //   quantity: newObj?.quantity || 0,
          //   gross_amount: newObj?.gross_amount || 0,
          //   discount_amount: newObj?.discount_amount || 0,
          //   before_vat: newObj?.before_vat || 0,
          //   vat: newObj?.vat || 0,
          //   citizen_vat_exemption: newObj?.vat_exemption || 0,
          //   net_amount: newObj?.net_amount || 0,
          // };
          // dispatch(
          //   handleCashMultiStaffServices({
          //     check: 'REPLACE_ARR',
          //     type: newObj?.patient_information?.id_type,
          //     value: finalList,
          //     fValue,
          //   })
          // );
        }
        // console.log(newObj);
        dispatch(setSOLoading(false));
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
            const dType = provider_types?.find((i) => i?.value === docItem?.type);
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
                            // max_discount: pItem?.discount,
                            // max_discount_amount: pItem?.discount_amount,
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
                    staff_type: dType,
                    specialty_id: findSp,
                    sub_specialty_id: findSubSp,
                    spList: data?.data,
                    srAndPkgList: billArr,
                  };

                  finalList = [...finalList, obj];
                  dispatch(
                    handleCashMultiStaffServices({
                      type: newObj?.patient_information?.id_type,

                      check: 'REPLACE_ARR',
                      value: finalList,
                      fValue: null,
                    })
                  );
                  dispatch(
                    handleCashMultiStaffServices({
                      check: 'CASH_MULTI_CALC',
                      c_id: newObj?.patient_information?.country_id,
                      type: newObj?.patient_information?.id_type,
                    })
                  );
                  dispatch(setSOLoading(false));
                } else {
                  dispatch(setSOLoading(false));
                }
              });
          });
          if (state?.isAmendSO) dispatch(EmptyLogs());
        } else {
          dispatch(setSOLoading(false));
        }
      });
  };

  const handleSODraft = (dId) => {
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          console.log({ newObj });
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || null);
          setValue('expiry_date', newObj?.expiry_date || null);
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
                    type: newObj?.patient_information?.id_type,
                    referred_by_information: newObj?.patient_referral?.referred_by_information,
                  } || '',
                so_type: newObj?.so_section,
              },
            })
          );

          handleIsMultipleData(newObj);
        } else {
          dispatch(setSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  useEffect(() => {
    reset();
    if (state?.fromStatus) {
      dispatch(handleCashSOReset());
      handleSOView(id);
    }
    if (state?.isAmendSO && (id || singleServiceOrderObj?.id)) {
      dispatch(handleCashSOReset());
      handleSODraft(id || singleServiceOrderObj?.id);
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (viewOnly && id) {
      // console.log(state?.status);
      dispatch(handleCashSOReset());
      handleSOView(id);
    } else if ((id || singleServiceOrderObj?.id) && state?.status === 'Draft') {
      // console.log(2);
      dispatch(handleCashSOReset());
      handleSODraft(id || singleServiceOrderObj?.id);
    } else if (state?.refrral_so_id) {
      handleReferralApi(state?.refrral_so_id);
      dispatch(GetCashCustomers())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('customer_id', data?.data);
          }
        });
    } else if (id && !state?.status) {
      // console.log(1);
      dispatch(handleCashSOReset());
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
  }, [state]);

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} />
        </Grid>
        <CashSOMultiDetails
          control={control}
          watch={watch}
          setValue={setValue}
          handleSODraft={handleSODraft}
          handleSOView={handleSOView}
        />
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
                  changehandler={() => dispatch(handleServiceOrderStatus(true))}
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
