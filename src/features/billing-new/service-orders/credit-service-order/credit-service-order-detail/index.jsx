import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CreditCustomerDetails from './CreditCustomerDetails';
import CreditSOAssignedItemsTable from './BkpCreditSOAssignedItemsTable';
import { useSelector } from 'react-redux';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import {
  handleFetchObj,
  handlePrintObjectServiceOrderView,
  handleServiceOrderStatus,
  handleSOPatient,
  handleUnallocateAmount,
} from '../../config/ServiceOrderSlice';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import CreditSOSideModal from '../credit-service-order-side-modal';
import CreditSOFooterCalc from './CreditSOFooterCalc';
import { useDispatch } from 'react-redux';
import {
  CreateServiceOrder,
  CreditUpdateServiceOrder,
  GetApprovedServiceOrderView,
  GetCreditSingleServiceOrder,
} from '../config/CreditServiceOrderApi';
import moment from 'moment';
import { handleSplitPaymentMode } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import {
  handleCreditMultiPractitioners,
  handleCreditPractitioners,
  handleCreditSOReset,
  handleCreditSOSelectedItems,
} from '../config/CreditServiceOrderSlice';
import { PatientCredit } from 'src/features/patients/config/PatientApi';
import { GetSOStaff, GetSingleServiceOrder, GetUnallocatedPayments, SOStaffSp } from '../../config/ServiceOrderApi';
import { currentTime } from 'src/constants/helper';
import CreditSOPractitioners from './CreditSOPractitioners';
import CreditSOMultiPractitioners from './CreditSOMultiPractitioners';
import { setSOLoading } from '../../cash-service-order/config/CashServiceOrderSlice';

const CreditServiceOrderMain = () => {
  const { state } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const viewOnly = state?.isView;
  const { id } = useParams();
  const { creditSelectedItems, creditSOFooterObj, multiPractitionerList, practitionerList } = useSelector(
    (state) => state.CreditServiceOrderSlice
  );
  const { fetchObj, serviceOrderStatus, unallocatedPaymentList, singleServiceOrderObj, soPatient } = useSelector(
    (state) => state?.ServiceOrderSlice
  );
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      create_time: currentTime(),
    },
  });

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAddserviceBtn = () => {
    if (!soPatient?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!practitionerList[0]?.staff_id?.id) return toast.warn('Please select doctor first.');
    // else if (!fetchObj?.staff_id?.id) return toast.warn('Please select doctor first.');
    else {
      setShow(true);
    }
  };

  const handleStateApi = (stId) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(GetApprovedServiceOrderView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          dispatch(
            handleCreditSOSelectedItems({
              check: 'calc',
              c_id: newObj?.patient_information?.country_id,
            })
          );

          dispatch(handlePrintObjectServiceOrderView(newObj));
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_id', newObj?.cusotmers?.cash_customer_information);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('comment', '');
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
                {
                  ...newObj?.patient_information,
                  id: newObj?.patient_id,
                  bill_type: newObj?.bill_type,
                } || '',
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

          dispatch(
            handleCreditSOSelectedItems({
              check: 'calc',
              c_id: newObj?.patient_information?.country_id,
              coInsMax: data?.data?.coinsurance_max,
              coInsPatientShare: data?.data?.coinsurance_patient_share,
            })
          );
        }
      });
  };

  // const handleDraftSingleApi = (dId) => {
  //   console.log('hello comme here', dId);
  //   dispatch(
  //     handleSplitPaymentMode({
  //       check: 'empty',
  //     })
  //   );
  //   dispatch(GetSingleServiceOrder(dId))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         const newObj = data?.data;
  //         console.log('newObj', newObj);

  //         dispatch(
  //           handleCreditSOSelectedItems({
  //             check: 'calc',
  //             c_id: newObj?.patient_information?.country_id,
  //           })
  //         );

  //         var cdate = newObj?.create_date?.split(' ')[0];
  //         var ctime = newObj?.create_date?.split(' ')[1];
  //         setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
  //         setValue('create_date', new Date(cdate) || new Date());
  //         setValue('create_time', ctime || currentTime());

  //         setValue('customer_id', newObj?.cash_customer);
  //         setValue('customer_purchase_order', newObj?.customer_purchase_order);
  //         setValue('order_type', '');

  //         setValue('warehouses_id', newObj?.warehouses_id);
  //         setValue('receipt_amount', newObj?.cash_so_information?.receipt_amount);

  //         var pArr = [];
  //         newObj?.payment_method?.map((i) => {
  //           pArr.push({
  //             id: i?.id,
  //             mode_of_payment: i?.mode_information,
  //             amount: i?.amount,
  //             trans_id: i?.payment_transaction_id,
  //           });
  //         });
  //         dispatch(
  //           handleSplitPaymentMode({
  //             check: 'list',
  //             newArr: pArr,
  //           })
  //         );

  //         // const body = {
  //         //   patient_id: newObj?.patient_id,
  //         //   invoice_id: '',
  //         //   service_order_id: id,
  //         // };
  //         // dispatch(GetUnallocatedPayments(body))
  //         //   .unwrap()
  //         //   .then(({ data }) => {
  //         //     dispatch(
  //         //       handleUnallocateAmount({
  //         //         check: 'fillAllow',
  //         //         advanceAmt: newObj?.cash_so_information?.credit_applied,
  //         //       })
  //         //     );
  //         //   });

  //         dispatch(GetSOStaff())
  //           .unwrap()
  //           .then(({ data }) => {
  //             if (data?.success) {
  //               const findDoc = data?.data?.find((i) => i?.id === newObj?.staff_id);

  //               dispatch(
  //                 SOStaffSp({
  //                   date: '',
  //                   practitioner_id: findDoc?.id,
  //                   allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
  //                 })
  //               )
  //                 .unwrap()
  //                 .then(({ data }) => {
  //                   if (data?.success && data?.data?.length > 0) {
  //                     const findSp = data?.data?.find((i) => i?.id === newObj?.specialty_id);
  //                     const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === newObj?.sub_specialty_id);

  //                     dispatch(
  //                       handleFetchObj({
  //                         check: 'replaceObj',
  //                         specialty_id: findSp,
  //                         sub_specialty_id: findSubSp,
  //                         staff_id: findDoc || '',
  //                         patient_id:
  //                           {
  //                             ...newObj?.patient_information,
  //                             bill_type: newObj?.bill_type,
  //                             id: newObj?.patient_id,
  //                           } || '',
  //                       })
  //                     );
  //                     dispatch(PatientCredit(newObj?.patient_information?.patient_id))
  //                       .unwrap()
  //                       .then(({ data }) => {
  //                         if (data.success) {
  //                           newObj?.bill_services.length > 0 &&
  //                             newObj?.bill_services.map((item) => {
  //                               dispatch(
  //                                 handleCreditSOSelectedItems({
  //                                   check: 'addService',
  //                                   item,
  //                                 })
  //                               );
  //                               dispatch(
  //                                 handleCreditSOSelectedItems({
  //                                   check: 'calc',
  //                                   c_id: newObj?.patient_information?.country_id,
  //                                   coInsMax: data?.data?.maximum_payable,
  //                                   coInsPatientShare: data?.data?.patient_share,
  //                                 })
  //                               );
  //                             });
  //                         }
  //                       });
  //                   }
  //                 });
  //             }
  //           });
  //       }
  //     });
  // };
  const handleIsSingleData = (newObj) => {
    // dispatch(
    //   handleSOSelectedItems({
    //     check: 'calc',
    //     c_id: newObj?.patient_information?.country_id,
    //   })
    // );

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
                    handleCreditPractitioners({
                      check: 'REPLACE_ARR',
                      value: doctorList,
                    })
                  );

                  var billArr = [];
                  newObj?.bill_services?.forEach((i) => {
                    billArr.push({
                      ...i,
                      discount: i?.implement_discount,
                      discount_amount: i?.implement_discount_amount,
                    });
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
                      isDamt: false,
                      coInsMax: newObj?.patient_credit_information?.maximum_payable,
                      coInsPatientShare: newObj?.patient_credit_information?.patient_share,
                    })
                  );

                  dispatch(setSOLoading(false));
                  if (approve_service_order?.add) {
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

  const handleIsGroupData = (newObj) => {};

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
                      billArr.push({
                        ...i,
                        discount: i?.implement_discount,
                        discount_amount: i?.implement_discount_amount,
                      });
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
                      isDamt: false,
                    })
                  );
                }
              });
          });
          dispatch(setSOLoading(false));
          if (approve_service_order?.add) {
            dispatch(handleServiceOrderStatus(false));
          } else {
            dispatch(handleServiceOrderStatus(true));
          }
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

  const handleDraftSingleApi = (dId) => {
    dispatch(GetCreditSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_id', newObj?.cash_customer);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          console.log('newObj', newObj);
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

          dispatch(PatientCredit(newObj?.patient_id))
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                if (newObj?.so_section === 'Multiple') {
                  handleIsMultipleData(newObj);
                } else {
                  handleIsSingleData(newObj);
                }
              }
            });
        } else {
          dispatch(setSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id && viewOnly) {
      console.log('hello singleServiceOrderObj')
      handleStateApi(id);
    }
    if ((id || singleServiceOrderObj?.id) && !viewOnly) {
      console.log('hello ')
      handleDraftSingleApi(id || singleServiceOrderObj?.id);
    }
    setValue('order_type', 'Sales');
  }, []);

  const handleSelectedItems = () => {
    var billArr = [];
    // var Apptdate = new Date(singleServiceOrderObj?.appt_class_information?.appointment_date) > new Date('2012-01-01');
    var Apptdate = new Date() > new Date('2012-01-01');
    creditSelectedItems?.map((i) => {
      var servicePkgObj = {
        // id: singleServiceOrderObj?.status === 'Amend' ? i?.service_package_id : i?.id,
        id: i?.id,
        code: i?.code,
        staff_id: i?.staff_id,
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

  const handleCreditSO = (type) => {
    if (creditSelectedItems?.length <= 0) return toast.warn('Please select at least one Item.');
    var advanceAmt = parseFloat(0) || 0;
    var netAmt = parseFloat(creditSOFooterObj?.net_amount) || 0;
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

    // if (type === 'Approved' && singleServiceOrderObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = insSelectedItems?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }
    // splitPaymentJson?.map((i) => {
    //   if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
    //     isFilled.push(true);
    //   } else {
    //     modeArr.push({
    //       id: i?.id || '',
    //       payment_mode_id: i?.mode_of_payment?.id,
    //       payment_method: i?.mode_of_payment?.mode,
    //       payment_transaction_id: i?.trans_id,
    //       amount: parseFloat(i?.amount),
    //     });
    //   }
    //   return i.mode_of_payment?.mode;
    // });

    // else if (diffAmt < advanceAmt) toast.warn('Please adjust your advance amount');
    // else if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    // else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    // else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    // else if (isBulkService?.id) {
    //   // setBulkServiceModal(true);
    //   // setCheckedApptQty(true);
    // }
    //  else {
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
    let staffArr = [];
    practitionerList?.map((i) => {
      staffArr.push({
        staff_id: i?.staff_id?.id,
        specialty_id: i?.specialty_id?.id,
        sub_specialty_id: i?.sub_specialty_id?.id,
        type: i?.staff_type?.value || '',
      });
    });
    const body = {
      id: id || singleServiceOrderObj?.id,
      obj: {
        ins_credit_customer_id: '',
        cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
        patient_id: soPatient?.patient_id?.id,
        patient_type: 'Credit',
        practitioners: staffArr,

        specialty_id: fetchObj?.specialty_id?.id,
        sub_specialty_id: fetchObj?.sub_specialty_id?.id,
        staff_id: fetchObj?.staff_id?.id,
        bill_type: 'Credit',
        business_unit_id: logedInBUObj?.id,
        comment: watch('comment') || '',
        activity_log: '',
        create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
        delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
        create_time: watch('create_time'),
        allow_bulk: logedInBUObj?.setting?.allow_bulk,
        customer_id: singleServiceOrderObj?.cash_customer?.id || watch('cash_customer')?.id,
        gross_amt: creditSOFooterObj?.gross_amount,
        discount_amt: creditSOFooterObj?.discount_amount,
        before_vat_amt: creditSOFooterObj?.net_before_vat,
        vat_amt: creditSOFooterObj?.vat || 0,
        vat_exempt_amt: creditSOFooterObj?.citizen_vat_exemption,
        grand_total: creditSOFooterObj?.net_amount,
        quantity: creditSOFooterObj?.quantity,
        service_type: getUniqueOrderArr?.toString(),
        so_type: 'Cash Credit',
        paid_status: paidStatus,
        pending_total: pendingAmt,
        paid_total: totalReceived,
        credit_invoice_id: singleServiceOrderObj?.creidt_so_information?.id,
        so_section: staffArr?.length > 1 ? 'Group' : 'Single',
        so_information: {
          net_before_vat: creditSOFooterObj?.net_before_vat,
          tax: creditSOFooterObj?.vat || 0,
          citizen_vat_exemption: creditSOFooterObj?.citizen_vat_exemption,
          net_amount: creditSOFooterObj?.net_amount,
          credit_applied: advanceAmt,
          receipt_amount: receiptAmt,
          pending_amount: pendingAmt,

          citizen_vat_exemption_insurance_credit_receivable: creditSOFooterObj?.vat_exemption_credit_receivable,
          // ins obj
          insurance_credit_receivable: creditSOFooterObj?.credit_receivable,
          vat_on_insurance_credit_receivable: creditSOFooterObj?.vat_on_credit_receivable,
          net_insurance_credit_receivable: creditSOFooterObj?.net_credit_receivable,
          coInsurance: selectedPatientCredit?.patient_share,
          coInsuranceMax: selectedPatientCredit?.maximum_payable,
          credit_id: selectedPatientCredit?.credit_id,

          policy_id: '',
          class_id: '',
          insurance_id: '',
          credit_by_id: '',
          credit_company_id: '',
        },
        advance_use: usedAdvance,
        payment_method: modeArr,
        bill_services: billArr,
        status: type,
        cost_center_id: watch('cost_center_id') || '',
        warehouses_id: watch('warehouses_id') || '',
        appt_class_id: singleServiceOrderObj?.appt_class_id || '',
        type: singleServiceOrderObj?.type || '',
      },
    };
    if (id) {
      console.log('come hrere -->', id);
      setLoading(true);
      dispatch(CreditUpdateServiceOrder(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (type === 'Draft') {
              handleDraftSingleApi(id);
              if (approve_service_order?.add) {
                dispatch(handleServiceOrderStatus(false));
              } else {
                dispatch(handleServiceOrderStatus(true));
              }
            } else {
              dispatch(
                handleCreditSOSelectedItems({
                  check: 'empty',
                })
              );
              // dispatch(
              //   handleSplitPaymentMode({
              //     check: 'empty',
              //   })
              // );
              dispatch(handleCreditSOReset());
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
      let staffArr = [];
      practitionerList?.map((i) => {
        staffArr.push({
          staff_id: i?.staff_id?.id,
          specialty_id: i?.specialty_id?.id,
          sub_specialty_id: i?.sub_specialty_id?.id,
          type: i?.staff_type?.value || '',
        });
      });
      const createBody = {
        patient_id: soPatient?.patient_id?.id,
        patient_type: 'Credit',
        practitioners: staffArr,
        specialty_id: '',
        chief_complaints: [],
        diagnosis: [],
        sub_specialty_id: '',
        staff_id: '',
        // so_section: 'Group',
        so_section: staffArr?.length > 1 ? 'Group' : 'Single',
        // so_section: '',
        bill_type: 'Credit',
        cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
        business_unit_id: logedInBUObj?.id,
        comment: watch('comment') || '',
        // delivery_date: moment(new Date()).format('DD-MM-YYYY'),
        delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
        create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
        create_time: watch('create_time'),
        allow_bulk: true,
        gross_amt: creditSOFooterObj?.gross_amount || 0,
        discount_amt: creditSOFooterObj?.discount_amount || 0,
        before_vat_amt: creditSOFooterObj?.net_before_vat || 0,
        vat_amt: creditSOFooterObj?.tax || 0,
        vat_exempt_amt: creditSOFooterObj?.citizen_vat_exemption || 0,
        grand_total: creditSOFooterObj?.net_amount,
        quantity: creditSOFooterObj?.quantity,
        service_type: getUniqueOrderArr?.toString(),
        so_type: 'Cash Credit',
        paid_status: paidStatus,
        pending_total: pendingAmt,
        paid_total: totalReceived,
        so_information: {
          net_before_vat: creditSOFooterObj?.net_before_vat,
          tax: creditSOFooterObj?.tax,
          citizen_vat_exemption: creditSOFooterObj?.citizen_vat_exemption,
          net_amount: creditSOFooterObj?.net_amount,
          credit_applied: advanceAmt,
          receipt_amount: receiptAmt,
          pending_amount: pendingAmt,
          citizen_vat_exemption_insurance_credit_receivable: creditSOFooterObj?.vat_exemption_credit_receivable,
          // credit obj
          insurance_credit_receivable: creditSOFooterObj?.credit_receivable,
          vat_on_insurance_credit_receivable: creditSOFooterObj?.vat_on_credit_receivable,
          net_insurance_credit_receivable: creditSOFooterObj?.net_credit_receivable,
          coInsurance: selectedPatientCredit?.patient_share,
          coInsuranceMax: selectedPatientCredit?.maximum_payable,
          credit_id: selectedPatientCredit?.credit_id,
          insurance_id: '',
          policy_id: '',
          class_id: '',
          credit_by_id: '',
          credit_company_id: '',
        },
        advance_use: usedAdvance,
        payment_method: modeArr,
        bill_services: billArr,
        // is_so: true,
      };
      setLoading(true);
      dispatch(CreateServiceOrder(createBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (approve_service_order?.add) {
              dispatch(handleServiceOrderStatus(false));
            } else {
              dispatch(handleServiceOrderStatus(true));
            }
            handleDraftSingleApi(data?.data);
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
                billType: 'Credit',
              },
            });
          }
          setLoading(false);
        });
    }
    // }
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
          <CreditCustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>

        {!soPatient.is_multiple ? (
          <>
            <Grid item xs={12} lg={6}>
              <CreditSOPractitioners />
            </Grid>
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
              <CreditSOAssignedItemsTable tableData={creditSelectedItems} viewOnly={viewOnly} />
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
                  onClick={() => {
                    handleAddserviceBtn();
                  }}
                />
              )}
            </Grid>
          </>
        ) : (
          <Grid item xs={12}>
            <CreditSOMultiPractitioners {...{ multiPractitionerList }} />
          </Grid>
        )}

        <CreditSOFooterCalc
          viewOnly={viewOnly}
          handleAdded={handleAdded}
          control={control}
          setValue={setValue}
          watch={watch}
        />
      </Grid>

      {!viewOnly && (
        <Grid item xs={12} align="right" mt={2}>
          {!serviceOrderStatus && approve_service_order?.add && id ? (
            <MuiSubmitBtn
              variant="contained"
              width="9rem"
              // disabled={!singleServiceOrderObj?.id}
              text="save as approve"
              onClick={() => handleCreditSO('Approved')}
            />
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                // disabled={loading || !serviceOrderStatus}
                // disabled={loading}
                text="save as draft"
                onClick={() => handleCreditSO('Draft')}
              />
            )
          )}
        </Grid>
      )}
      <Grid item xs={12} mt={2}>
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
      {show && <CreditSOSideModal open={show} close={() => setShow(false)} />}

      {/* {bulkServiceModal && (
        <ServiceOrderAssignQtyModal
          open={bulkServiceModal}
          close={() => setBulkServiceModal(false)}
          tableData={selectedItemsList}
        />
      )} */}
    </>
  );
};

export default CreditServiceOrderMain;
