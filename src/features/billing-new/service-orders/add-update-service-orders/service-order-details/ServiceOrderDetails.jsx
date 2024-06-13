import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import {
  AmendServiceOrder,
  CreateServiceOrder,
  GetApprovedServiceOrderView,
  GetRefrralServiceOrder,
  GetSOStaff,
  GetSingleServiceOrder,
  GetUnallocatedPayments,
  SOStaffSp,
  UpdateServiceOrder,
} from '../../config/ServiceOrderApi';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { currentTime } from 'src/constants/helper';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ApptAssignedServices } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { useSelector } from 'react-redux';
import ServiceOrderActivityLogs from './ServiceOrderActivityLogs';
import ServiceOrderAssignedItemTable from './ServiceOrderAssignedItemTable';
import {
  handleFetchObj,
  handlePrintObjectServiceOrderView,
  handleSOReset,
  handleSOSelectedItems,
  handleServiceOrderStatus,
  handleUnallocateAmount,
} from '../../config/ServiceOrderSlice';
import ServiceOrderFooter from './ServiceOrderFooter';
import CustomerDetails from './CustomerDetails';
import PatientDetails from './PatientDetails';
import { toast } from 'react-toastify';
import ServiceOrderSideModal from '../service-order-side-modal';
import moment from 'moment';
import ServiceOrderAdvancePayment from './ServiceOrderAdvancePayment';
import { handleSplitPaymentMode } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import ServiceOrderAssignQtyModal from './ServiceOrderAssignQtyModal';

const ServiceOrderDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      customer_purchase_order: '',
      order_type: '',
      delivery_date: new Date(),
      create_date: new Date(),
      create_time: currentTime(),
      warehouses_id: '',
      patient_id: '',
      gender: '',
      country: '',
      iqama_id_no: '',
      bill_type: '',
      staff_id: '',
      sp: '',
      sub_sp: '',
      comment: '',
      cost_center_id: '',
      advance_amount: 0,
      receipt_amount: 0,
    },
  });
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const {
    serviceOrderStatus,
    selectedItemsList,
    footerTotalObj,
    singleServiceOrderObj,
    totalUnallocatedAmt,
    unallocatedPaymentList,
  } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList[0];

  const [show, setShow] = useState(false);
  const [bulkServiceModal, setBulkServiceModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isCheckedApptQty, setCheckedApptQty] = useState(false);

  const calcFunc = () => {
    var c_id = singleServiceOrderObj?.patient_information?.country_id || watch('patient_id')?.country_id;
    if (c_id) {
      if (!viewOnly) {
        // dispatch(
        //   handleSOSelectedItems({
        //     check: 'calc',
        //     c_id,
        //   })
        // );
      } else {
        // dispatch(
        //   handleSOSelectedItems({
        //     check: 'aproveCalc',
        //     c_id,
        //   })
        // );
      }
    }
  };

  // useEffect(() => {
  //   if (selectedItemsList?.length > 0) {
  //     calcFunc(selectedItemsList);
  //   }
  // }, [singleServiceOrderObj]);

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
            handleSOSelectedItems({
              check: 'calc',
              c_id: newObj?.patient_information?.country_id,
            })
          );
          dispatch(
            handleFetchObj({
              specialty_id: newObj?.specialty_id,
              sub_specialty_id: newObj?.sub_specialty_id,
              staff_id: newObj?.staff_information || '',
              patient_id: newObj?.patient_information || '',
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
          setValue('patient_id', newObj?.patient_information);
          setValue('iqama_id_no', newObj?.patient_information?.iqama_id_no);
          setValue('gender', newObj?.patient_information?.gender);
          setValue('country', newObj?.patient_information?.name);
          setValue('bill_type', newObj?.bill_type);
          setValue('receipt_amount', newObj?.cash_so_information?.receipt_amount);
          dispatch(
            handleUnallocateAmount({
              check: 'fillAllow',
              advanceAmt: newObj?.cash_so_information?.credit_applied,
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

          setValue('sp', {
            id: newObj?.speciality_information?.id,
            speciality_name: newObj?.speciality_information?.name,
          });
          setValue('sub_sp', newObj?.sub_speciality_information);
          setValue('staff_id', newObj?.staff_information);
        }
      });
  };

  const handleDraftSingleApi = (dId) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          dispatch(
            handleSOSelectedItems({
              check: 'calc',
              c_id: newObj?.patient_information?.country_id,
            })
          );
          dispatch(
            handleFetchObj({
              specialty_id: newObj?.specialty_id,
              sub_specialty_id: newObj?.sub_specialty_id,
              staff_id: newObj?.staff_information || '',
              patient_id: newObj?.patient_information || '',
            })
          );

          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());

          setValue('customer_id', newObj?.cash_customer);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          setValue('patient_id', newObj?.patient_information);
          setValue('iqama_id_no', newObj?.patient_information?.iqama_id_no);
          setValue('gender', newObj?.patient_information?.gender);
          setValue('country', newObj?.patient_information?.name);
          setValue('bill_type', newObj?.bill_type);
          setValue('receipt_amount', newObj?.cash_so_information?.receipt_amount);
          dispatch(
            handleUnallocateAmount({
              check: 'fillAllow',
              advanceAmt: newObj?.cash_so_information?.credit_applied,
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

          const body = {
            patient_id: newObj?.patient_information?.patient_id,
            invoice_id: '',
            service_order_id: id,
          };
          // setLoading(true);
          dispatch(GetUnallocatedPayments(body))
            .unwrap()
            .then(({ data }) => {
              console.log({ data }, 'data');
              // setLoading(false);
            });

          dispatch(GetSOStaff())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findDoc = data?.data?.find((i) => i?.id === newObj?.staff_id);
                setValue('staff_id', findDoc);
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
                      setValue('sp', findSp);
                      setValue('sub_sp', findSubSp);
                    }
                  });
              }
            });
        }
      });
  };

  const handleRefrralApi = (rId) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(GetRefrralServiceOrder(rId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          var spId = newObj?.speciality_information?.id;
          var subSpId = newObj?.sub_speciality_information?.id;
          var docId = newObj?.to_staff_information?.id;
          const mergedArr = [...newObj?.services, ...newObj?.packages];
          dispatch(
            handleSOSelectedItems({
              check: 'list',
              newList: mergedArr,
            })
          );
          dispatch(
            handleFetchObj({
              specialty_id: spId,
              sub_specialty_id: subSpId,
              staff_id: newObj?.to_staff_information || '',
              patient_id: newObj?.patient_information || '',
            })
          );

          var cdate = newObj?.referral_date?.split(' ')[0];
          var ctime = newObj?.referral_date?.split(' ')[1];
          // setValue('delivery_date', new Date(newObj?.delivery_date) || new Date());
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());

          setValue('customer_purchase_order', '');
          setValue('warehouses_id', '');
          setValue('patient_id', newObj?.patient_information);
          setValue('iqama_id_no', newObj?.patient_information?.iqama_id_no);
          setValue('gender', newObj?.patient_information?.gender);
          setValue('country', newObj?.patient_information?.name);
          setValue('bill_type', newObj?.bill_type);

          dispatch(GetSOStaff())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findDoc = data?.data?.find((i) => i?.id === docId);
                setValue('staff_id', findDoc);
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
                      setValue('sp', findSp);
                      setValue('sub_sp', findSubSp);
                    }
                  });
              }
            });
        }
      });
  };

  useEffect(() => {
    if (state?.fromStatus) {
      handleStateApi(state?.id);
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    reset();
    if (state?.id) {
      handleStateApi(state?.id);
    } else if (id || singleServiceOrderObj?.id) {
      handleDraftSingleApi(id || singleServiceOrderObj?.id);
    } else if (state?.refrral_so_id) {
      handleRefrralApi(state?.refrral_so_id);
    }
    setValue('order_type', 'Sales');
    setValue('customer_id', {
      id: 106,
      name: 'Cash',
    });
  }, [state, id, singleServiceOrderObj?.id]);

  // const fetchData = () => {
  //   const body = {
  //     specialty_id: singleServiceOrderObj?.specialty_id || watch('sp')?.id,
  //     sub_specialty_id: singleServiceOrderObj?.sub_specialty_id || watch('sub_sp')?.id,
  //     practitioner_id: singleServiceOrderObj?.staff_id || watch('staff_id')?.id,
  //   };
  //   dispatch(ApptAssignedServices(body))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         setShow(true);
  //       }
  //     });
  // };

  const handleAddserviceBtn = () => {
    dispatch(
      handleFetchObj({
        specialty_id: watch('sp')?.id,
        sub_specialty_id: watch('sub_sp')?.id,
        staff_id: {
          id: watch('staff_id'),
        },
        patient_id: watch('patient_id') || '',
      })
    );
    if (!watch('patient_id')?.id) return toast.warn('Please select patient first.');
    else if (!watch('staff_id')?.id) return toast.warn('Please select doctor first.');
    // else if (singleServiceOrderObj?.bill_type !== 'Cash') fetchData(); // need in insurance section
    else setShow(true);
  };

  const handleSelectedItems = () => {
    var billArr = [];
    var Apptdate = new Date(singleServiceOrderObj?.appt_class_information?.appointment_date) > new Date('2012-01-01');
    selectedItemsList?.map((i) => {
      var servicePkgObj = {
        id: singleServiceOrderObj?.status === 'Amend' ? i?.service_package_id : i?.id,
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
        vat: i?.vat,
        vat_exemption: i?.vat_exemption,
        net_amount: i?.net_amount,
        service_duration: i?.service_duration,
        tax: i?.tax_information?.precentage || i?.tax || '',
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        type: i?.type,
        approval: 'No',
        allow_bulk: false,
      };
      if (i?.type === 'Service') {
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
      } else {
        var pkgPrice = 0;
        var pkgNetAmt = 0;
        var pkgGross = 0;
        var pkgBeforeVat = 0;
        var pkgDiscAmt = 0;
        var pkgVatExmpt = 0;
        var pkgVatAmt = 0;
        var pkgServices = [];
        var orderTypeList = i?.services?.map((sI) => {
          var bStatus = false;
          if (id && Apptdate) {
            if (sI?.quantity === sI?.appt_qty || sI?.quantity <= 1) {
              bStatus = false;
            } else {
              bStatus = sI?.inventory_setting_information?.allow_bulk || false;
            }
          } else {
            bStatus = sI?.inventory_setting_information?.allow_bulk || false;
          }
          var innerServiceObj = {
            id: singleServiceOrderObj?.status === 'Amend' ? sI?.service_package_id : sI?.id,
            code: sI?.code,
            order_item_id: sI?.order_item_id,
            service_order_id: sI?.service_order_id,
            nphies_code: sI?.nphies_code,
            other_code: sI?.other_code || '',
            service_type: sI?.service_type,
            english_description: sI?.english_description,
            arabic_description: sI?.arabic_description,
            classification: sI?.classification_information?.name || sI?.classification,
            sub_classification: sI?.sub_classification_information?.name || sI?.sub_classification,
            price: sI?.price,
            gross_amount: sI?.gross_amount,
            discount: sI?.discount,
            discount_amount: sI?.discount_amount,
            before_vat: sI?.before_vat,
            vat: sI?.vat,
            vat_exemption: sI?.vat_exemption,
            net_amount: sI?.net_amount,
            service_duration: sI?.service_duration,
            tax: sI?.tax_information?.precentage || sI?.tax,
            no_of_session: sI?.no_of_session || '',
            quantity: sI?.quantity,
            type: sI?.type,
            approval: 'No',
            allow_bulk: bStatus,
            service_type: sI?.service_type,
            appt_qty: sI?.appt_qty || 0,
          };

          pkgServices.push(innerServiceObj);

          pkgPrice += sI?.price;
          pkgNetAmt += sI?.net_amount;
          pkgGross += sI?.gross_amount;
          pkgBeforeVat += sI?.before_vat;
          pkgDiscAmt += sI?.discount_amount;
          pkgVatExmpt += sI?.vat_exemption;
          pkgVatAmt += sI?.vat;

          return sI?.service_type;
        });
        const uniqueArray = [...new Set(orderTypeList)];
        servicePkgObj.id = singleServiceOrderObj?.status === 'Amend' ? i?.package_id : i?.id;
        servicePkgObj.order_package_id = i?.order_package_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.price = pkgPrice;
        servicePkgObj.net_amount = pkgNetAmt;
        servicePkgObj.gross_amount = pkgGross;
        servicePkgObj.before_vat = pkgBeforeVat;
        servicePkgObj.discount_amount = pkgDiscAmt;
        servicePkgObj.vat_exemption = pkgVatExmpt;
        servicePkgObj.vat = pkgVatAmt;
        servicePkgObj.services = pkgServices;
        servicePkgObj.start_date = i?.start_date || '';
        servicePkgObj.end_date = i?.end_date || '';
        servicePkgObj.service_type = uniqueArray?.toString();
      }
      billArr.push(servicePkgObj);
    });
    var mainOrderTypeList = billArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

    return { billArr, getUniqueOrderArr };
  };

  const handleServiceOrder = (type) => {
    if (selectedItemsList?.length <= 0) return toast.warn('Please select atleast one Item.');
    var advanceAmt = parseFloat(totalUnallocatedAmt) || 0;
    var netAmt = parseFloat(footerTotalObj?.net_amount) || 0;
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
    if (type === 'Approved' && singleServiceOrderObj?.appt_class_id && !isCheckedApptQty) {
      isBulkService = selectedItemsList?.find(
        (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
      );
    }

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

    if (!watch('sp')?.id) toast.warn('Please select speciality');
    else if (diffAmt < advanceAmt) toast.warn('Please adjust your advance amount');
    else if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else if (isBulkService?.id) {
      setBulkServiceModal(true);
      setCheckedApptQty(true);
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
        id: id || singleServiceOrderObj?.id,
        obj: {
          ins_credit_customer_id: '',
          cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
          patient_id: singleServiceOrderObj?.patient_id || watch('patient_id')?.id,
          patient_type: 'Cash',
          specialty_id: watch('sp')?.id,
          sub_specialty_id: watch('sub_sp')?.id,
          staff_id: watch('staff_id')?.id,
          bill_type: watch('bill_type'),
          business_unit_id: logedInBUObj?.id,
          comment: watch('comment') || '',
          activity_log: 'llllloooooogggggg',
          delivery_date: moment(new Date()).format('DD-MM-YYYY'),
          create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
          create_time: watch('create_time'),
          allow_bulk: logedInBUObj?.setting?.allow_bulk,
          customer_id: singleServiceOrderObj?.cash_customer?.id || watch('cash_customer')?.id,
          gross_amt: footerTotalObj?.gross_amount,
          discount_amt: footerTotalObj?.discount_amount,
          before_vat_amt: footerTotalObj?.before_vat,
          vat_amt: footerTotalObj?.vat,
          vat_exempt_amt: footerTotalObj?.citizen_vat_exemption,
          grand_total: footerTotalObj?.net_amount,
          quantity: footerTotalObj?.quantity,
          service_type: getUniqueOrderArr?.toString(),
          so_type: 'Cash',
          paid_status: paidStatus,
          pending_total: pendingAmt,
          paid_total: totalReceived,
          so_information: {
            net_before_vat: footerTotalObj?.before_vat,
            tax: footerTotalObj?.vat,
            citizen_vat_exemption: footerTotalObj?.citizen_vat_exemption,
            net_amount: footerTotalObj?.net_amount,
            credit_applied: advanceAmt,
            receipt_amount: receiptAmt,
            pending_amount: pendingAmt,
          },
          advance_amount: usedAdvance,
          payment_method: modeArr,
          bill_services: billArr,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: singleServiceOrderObj?.appt_class_id || '',
          type: singleServiceOrderObj?.type || '',
        },
      };
      if (singleServiceOrderObj?.id && singleServiceOrderObj?.status === 'Amend') {
        setLoading(true);
        body.obj.master_order_id = singleServiceOrderObj?.id;
        dispatch(AmendServiceOrder(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (approve_service_order?.add) {
                dispatch(handleServiceOrderStatus(false));
              } else {
                dispatch(handleServiceOrderStatus(true));
              }
              handleDraftSingleApi(data?.data);
              navigate(`/update-service-order/${data?.data}`);
            }
            setLoading(false);
          });
      } else if (id) {
        setLoading(true);
        dispatch(UpdateServiceOrder(body))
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
                  handleSOSelectedItems({
                    check: 'empty',
                  })
                );
                dispatch(
                  handleSplitPaymentMode({
                    check: 'empty',
                  })
                );
                dispatch(
                  handleSOReset({
                    check: 'reset',
                  })
                );
                handleStateApi(id);
                dispatch(handleServiceOrderStatus(false));
                navigate(`/view-service-order`, {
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
          patient_id: singleServiceOrderObj?.patient_id || watch('patient_id')?.id,
          patient_type: 'Cash',
          specialty_id: watch('sp')?.id,
          sub_specialty_id: watch('sub_sp')?.id,
          staff_id: watch('staff_id')?.id,
          bill_type: watch('bill_type'),
          business_unit_id: logedInBUObj?.id,
          comment: watch('comment') || '',
          delivery_date: moment(new Date()).format('DD-MM-YYYY'),
          create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
          create_time: watch('create_time'),
          allow_bulk: true,
          gross_amt: footerTotalObj?.gross_amount,
          discount_amt: footerTotalObj?.discount_amount,
          before_vat_amt: footerTotalObj?.before_vat,
          vat_amt: footerTotalObj?.vat,
          vat_exempt_amt: footerTotalObj?.citizen_vat_exemption,
          grand_total: footerTotalObj?.net_amount,
          quantity: footerTotalObj?.quantity,
          service_type: getUniqueOrderArr?.toString(),
          so_type: 'Cash',
          paid_status: paidStatus,
          pending_total: pendingAmt,
          paid_total: totalReceived,
          so_information: {
            net_before_vat: footerTotalObj?.before_vat,
            tax: footerTotalObj?.vat,
            citizen_vat_exemption: footerTotalObj?.citizen_vat_exemption,
            net_amount: footerTotalObj?.net_amount,
            credit_applied: advanceAmt,
            receipt_amount: receiptAmt,
            pending_amount: pendingAmt,
            // ins obj empty
            insurance_credit_receivable: 0,
            vat_on_insurance_credit_receivable: 0,
            net_insurance_credit_receivable: 0,
            coInsurance: 0,
            policy_id: '',
            coInsuranceMax: 0,
            class_id: '',
            insurance_id: '',
            credit_by_id: '',
            credit_company_id: '',
            credit_id: '',
            ins_credit_vat_exempt: '',
          },
          advance_amount: usedAdvance,
          payment_method: modeArr,
          bill_services: billArr,
          is_so: true,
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
              navigate(`/update-service-order/${data?.data}`);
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
          <PatientDetails control={control} setValue={setValue} watch={watch} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12}>
            <ServiceOrderAdvancePayment setValue={setValue} viewOnly={viewOnly} watch={watch} />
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
          <ServiceOrderAssignedItemTable
            tableData={selectedItemsList}
            c_id={singleServiceOrderObj?.patient_information?.country_id || watch('patient_id')?.country_id}
            billType={singleServiceOrderObj?.bill_type}
            viewOnly={viewOnly}
          />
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
        <Grid item xs={12} md={6} lg={8}></Grid>
        <Grid item xs={12} md={6} lg={4}>
          <ServiceOrderFooter
            tableData={selectedItemsList}
            singleObjData={singleServiceOrderObj}
            viewOnly={viewOnly}
            handleAdded={handleAdded}
            control={control}
            setValue={setValue}
            watch={watch}
          />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!serviceOrderStatus && approve_service_order?.add && id && singleServiceOrderObj?.id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                disabled={!singleServiceOrderObj?.id}
                text="save as approve"
                onClick={() => handleServiceOrder('Approved')}
              />
            ) : (
              (serviceOrderStatus || draft_service_order?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  // disabled={loading || !serviceOrderStatus}
                  disabled={loading}
                  text="save as draft"
                  onClick={() => handleServiceOrder('Draft')}
                />
              )
            )}
          </Grid>
        )}
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Accounting Dimentions</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField name="cost_center" disabled={viewOnly} label={t('Cost Center')} rows={3} />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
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
              <ServiceOrderActivityLogs />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
      {show && (
        <ServiceOrderSideModal
          open={show}
          close={() => setShow(false)}
          c_id={singleServiceOrderObj?.patient_information?.country_id || watch('patient_id')?.country_id}
          pType={singleServiceOrderObj?.bill_type || watch('patient_id')?.bill_type}
        />
      )}
      {bulkServiceModal && (
        <ServiceOrderAssignQtyModal
          open={bulkServiceModal}
          close={() => setBulkServiceModal(false)}
          tableData={selectedItemsList}
        />
      )}
    </>
  );
};
export default ServiceOrderDetails;
