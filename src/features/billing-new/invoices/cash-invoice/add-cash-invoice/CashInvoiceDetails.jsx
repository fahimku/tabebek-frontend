import { Grid } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddCashInvoiceAssignedItemTable from './AddCashInvoiceAssignedItemTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import AddCashInvoiceFooter from './AddCashInvoiceFooter';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { currentTime, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import CashInvoiceAccountDimentions from '../CashInvoiceAccountDimentions';
import CashInvoiceActivityLogs from '../CashInvoiceActivityLogs';
import {
  AppearDraftInv,
  ApproveDraftCashInvoice,
  CreateCashInvoice,
  GetCIAdvancePayments,
  GetServiceOrderInvData,
  InvDeliveryNotesItems,
  UpdateDraftCashInvoice,
} from '../config/CashInvoiceApi';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import {
  handleAppointmentData,
  handleBillPackageService,
} from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import BillingServicesPackagesModal from 'src/features/schedules/pages/appointments/components/utils/blocks/billing-services-packages-modal/BillingServicesPackagesModal';
import { ApptAssignedServices } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import CashInvoicePatient from './CashInvoicePatient';
import CashInvoiceCustomer from './CashInvoiceCustomer';
import { handleCIAdvance, handleCashInvoiceStatus, handleIsDeliveryNote } from '../config/CashInvoiceSlice';
import CashInvoiceAdvancePayment from './CashInvoiceAdvancePayment';
import { toast } from 'react-toastify';
import { BranchPaymentModes } from 'src/features/billing-new/payments/config/BillsPaymentApi';
import { GenerateInvoicePdf, InvoiceDateTime } from '../../config/InvoiceApi';
import { handleSplitPaymentMode } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import moment from 'moment';

const CashInvoiceDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_id: '',
      invoice_time: currentTime(),
      invoice_date: getToday(),
      warehouses_id: '',
      patient_id: '',
      patient_gender: '',
      bill_type: '',
      patient_country: '',
      patient_IqamaID: '',
      staff_id: '',
      comment: '',
      cost_center_id: '',
      receipt_amount: 0,
      payment_mode_id: '',
      advance_amount: 0,
      payment_transaction_id: '',
    },
  });
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);
  const { cashInvoiceStatus, ciAdvancePaymentsList, isDeliveryNote, SOInvData } = useSelector(
    (state) => state.CashInvoiceSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    draft_invoice,
    approve_invoice,
    invoice_service_qty,
    invoice_service_description,
    invoice_service_discount,
    invoice_service_delete,
    invoice_add_item,
    invoice_add_service,
    invoice_add_package,
    invoice_print,
    invoice_paid_credit_company,
  } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList[0];

  const [singleObjData, setSingleObjData] = useState(null);
  const [servicePkgMainArr, setServicePkgMainArr] = useState([]);
  const [totalObj, setTotalObj] = useState(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  const apiBody = {
    appointment_id: state?.appointment_id || singleObjData?.appointment_information?.id,
    business_unit_id: state?.business_unit_id || singleObjData?.business_unit_id,
    bill_type: state?.bill_type || singleObjData?.invoice_type,
    practitioner_id: state?.practitioner_id || singleObjData?.staff_id,
    patient_id: state?.patient_id || singleObjData?.patient_id,
    gender: state?.gender || singleObjData?.patient_information?.gender,
    type: state?.aptType || singleObjData?.type,
  };

  const handleCIAdvnaceAmt = (pId) => {
    const body = {
      patient_id: pId,
      invoice_id: id,
    };
    setLoading(true);
    dispatch(GetCIAdvancePayments(body))
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
  };

  const calcFunc = useCallback(
    (arr) => {
      var c_id = singleObjData?.patient_information?.country_id;
      if (c_id) {
        const { newArr, footerObj } = cashItemsCalculation(arr, c_id);
        setTotalObj(footerObj);
        setServicePkgMainArr(newArr);
        // setBtnLoading(false);
      }
    },
    [singlePackageServicesList, singleObjData]
  );

  useEffect(() => {
    setBtnLoading(true);
    calcFunc(singlePackageServicesList);
  }, [singlePackageServicesList, singleObjData]);

  const GetSingleDrftInv = (id) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(AppearDraftInv(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          setSingleObjData(newObj);
          var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.middle_name || ''} ${newObj?.patient_information?.family_name || ''}`;
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          setValue('customer_id', newObj?.cash_customer?.name);
          setValue('patient_id', pName);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('patient_country', newObj?.patient_information?.name);
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('staff_id', newObj?.staff_information?.name);
          setValue('business_unit_id', newObj?.business_unit_information?.name);
          setValue('advance_amount', newObj?.cash_invoice_information?.credit_applied);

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

          // table listing
          dispatch(handleBillPackageService({ check: 'list', newList: newObj?.services }));
          // for add new item service , package
          dispatch(
            handleAppointmentData({
              check: 'fill',
              newObj: {
                specialty_id: newObj?.specialty_id,
                sub_specialty_id: newObj?.sub_specialty_id,
                staff_id: newObj?.staff_information || '',
                patient_id: newObj?.patient_information || '',
              },
            })
          );
          // for loading advance payments
          // handleCIAdvnaceAmt(newObj?.patient_id);
          dispatch(
            GetCIAdvancePayments({
              patient_id: newObj?.patient_id,
              invoice_id: id,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                newObj?.services?.forEach((item, index) => {
                  const indx = data?.data?.findIndex((i) => i?.service_order_id === item?.service_order_id);
                  if (data?.data[indx]?.service_order_id) {
                    dispatch(
                      handleCIAdvance({
                        check: 'list',
                        newList: [data?.data[indx]],
                      })
                    );
                  }
                });
              }
            });
        }
      });
  };

  const GetViewInv = (id) => {
    const body = {
      invoiceid: id,
      apiType: 'print-branch-invoice',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const buInfo = JSON.parse(newObj?.invoice_information?.business_unit_info || null);
          setSingleObjData(newObj);
          var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.middle_name || ''} ${newObj?.patient_information?.family_name || ''}`;
          setValue('customer_id', newObj?.cash_customer?.name);
          setValue('invoice_date', newObj?.invoice_date || getToday());
          setValue('invoice_time', newObj?.invoice_time || currentTime());
          setValue('patient_id', pName);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('patient_country', newObj?.patient_information?.name);
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('staff_id', newObj?.staff_information?.name);
          setValue('business_unit_id', buInfo?.name);
          setValue('advance_amount', newObj?.cash_invoice_information?.credit_applied);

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

          // table listing
          dispatch(handleBillPackageService({ check: 'list', newList: newObj?.services }));
          // for add new item service , package
          dispatch(
            handleAppointmentData({
              check: 'fill',
              newObj: {
                specialty_id: newObj?.specialty_id,
                sub_specialty_id: newObj?.sub_specialty_id,
                staff_id: newObj?.staff_information || '',
                patient_id: newObj?.patient_information || '',
              },
            })
          );
          // for loading advance payments
          handleCIAdvnaceAmt(newObj?.patient_id);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.section_type === 'Calendar') {
      setBtnLoading(true);
      dispatch(
        handleSplitPaymentMode({
          check: 'empty',
        })
      );
      dispatch(InvDeliveryNotesItems(apiBody?.appointment_id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const newObj = data?.data;
            var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
              newObj?.patient_information?.first_name || ''
            } ${newObj?.patient_information?.middle_name || ''} ${newObj?.patient_information?.family_name || ''}`;
            setValue('customer_id', newObj?.cash_customer?.name);
            setValue('patient_id', pName);
            setValue('patient_gender', newObj?.patient_information?.gender);
            setValue('patient_country', newObj?.patient_information?.name);
            setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);

            setValue('staff_id', newObj?.staff_information?.name);
            setValue('business_unit_id', newObj?.business_unit_information?.name);
            var newList = newObj?.services?.map((i) => {
              return {
                ...i,
                quantity: 1,
              };
            });
            dispatch(handleBillPackageService({ check: 'list', newList: newList }));
            dispatch(
              handleAppointmentData({
                check: 'fill',
                newObj: {
                  specialty_id: newObj?.specialty_id,
                  sub_specialty_id: newObj?.sub_specialty_id,
                  staff_id: newObj?.staff_information || '',
                  patient_id: newObj?.patient_information || '',
                },
              })
            );
            setSingleObjData(newObj);
            dispatch(
              GetCIAdvancePayments({
                patient_id: newObj?.patient_id,
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  var c_id = newObj?.patient_information?.country_id;
                  const { newArr, footerObj } = cashItemsCalculation(newList, c_id);

                  newList?.forEach((item, index) => {
                    const indx = data?.data?.findIndex((i) => i?.service_order_id === item?.service_order_id);
                    if (data?.data[indx]?.service_order_id) {
                      Object.freeze(data?.data[indx]);
                      var newValue = { ...data?.data[indx] };
                      newValue.allocate_amount =
                        data?.data[indx]?.unallocated_amount < footerObj?.net_amount
                          ? data?.data[indx]?.unallocated_amount
                          : footerObj?.net_amount;
                      dispatch(
                        handleCIAdvance({
                          check: 'list',
                          newList: [newValue],
                        })
                      );
                    }
                  });
                }
              });
          }
        });
    } else if (state?.appointment_id) {
      dispatch(
        handleSplitPaymentMode({
          check: 'empty',
        })
      );
      dispatch(GetServiceOrderInvData(apiBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const newObj = data?.data;
            var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
              newObj?.patient_information?.first_name || ''
            } ${newObj?.patient_information?.middle_name || ''} ${newObj?.patient_information?.family_name || ''}`;
            setValue('customer_id', newObj?.cash_customer?.name);
            setValue('patient_id', pName);
            setValue('patient_gender', newObj?.patient_information?.gender);
            setValue('patient_country', newObj?.patient_information?.name);
            setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);

            setValue('staff_id', newObj?.staff_information?.name);
            setValue('business_unit_id', newObj?.business_unit_information?.name);
            dispatch(handleBillPackageService({ check: 'list', newList: newObj?.services }));
            dispatch(
              handleAppointmentData({
                check: 'fill',
                newObj: {
                  specialty_id: newObj?.specialty_id,
                  sub_specialty_id: newObj?.sub_specialty_id,
                  staff_id: newObj?.staff_information || '',
                  patient_id: newObj?.patient_information || '',
                },
              })
            );
            setSingleObjData(newObj);
            dispatch(
              GetCIAdvancePayments({
                patient_id: newObj?.patient_id,
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  newObj?.services?.forEach((item, index) => {
                    const findIdx = data?.data?.findIndex((i) => i?.service_order_id === item?.service_order_id);
                    if (data?.data[findIdx]?.service_order_id) {
                      dispatch(
                        handleCIAdvance({
                          check: 'allowAmt',
                          newValue: data?.data[findIdx]?.unallocated_amount,
                          index: data?.data[findIdx],
                        })
                      );
                    }
                  });
                }
              });
          }
        });
    } else {
      GetSingleDrftInv(id);
      // if (viewOnly) {
      // GetViewInv(id);
      // } else {
      //   GetSingleDrftInv(id);
      // }
    }
  }, []);

  const fetchData = () => {
    const body = {
      specialty_id: singleObjData?.specialty_id,
      sub_specialty_id: singleObjData?.sub_specialty_id,
      practitioner_id: singleObjData?.staff_id,
    };
    dispatch(ApptAssignedServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setShow(true);
        }
      });
  };

  const handleAddserviceBtn = () => {
    if (singleObjData?.patient_type !== 'Cash') fetchData();
    else setShow(true);
  };

  const handleCreateCashInvoice = (type) => {
    var advanceAmt = getFixedAmount(watch('advance_amount')) || 0;
    var netAmt = getFixedAmount(totalObj?.net_amount) || 0;
    var receiptAmt = getFixedAmount(watch('receipt_amount')) || 0;
    var diffAmt = netAmt - receiptAmt;
    var totalReceived = receiptAmt + advanceAmt;
    var pendingAmt = netAmt - totalReceived;

    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    // var isDuplicate = false;
    var valueArr = splitPaymentJson?.map((i) => {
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
    // isDuplicate = valueArr.some((item, idx) => valueArr.indexOf(item) != idx);
    // console.log(diffAmt , advanceAmt)

    if (diffAmt < advanceAmt) toast.warn('please adjust your advance amount');
    else if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    // else if (isDuplicate && receiptAmt > 0) toast.warn('Duplicate mode of payment.');
    else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else {
      var usedAdvance = [];
      var soArr = [];
      var invServiceArr = [];
      servicePkgMainArr?.map((i) => {
        if (i?.service_order_id) {
          soArr.push({ ...i, delivery_note_id: i?.delivery_note_id || '' });
        } else {
          if (i?.type === 'Service') {
            invServiceArr.push({
              id: i?.id,
              type: i?.type,
              code: i?.code,
              invoice_item_id: i?.invoice_item_id,
              nphies_code: i?.nphies_code,
              other_code: i?.other_code || '',
              english_description: i?.english_description,
              arabic_description: i?.arabic_description,
              classification: i?.classification_information?.name,
              sub_classification: i?.sub_classification_information?.name,
              service_type: i?.service_type,
              quantity: i?.quantity,
              price: i?.price,
              gross_amount: i?.gross_amount,
              discount: i?.discount,
              discount_amount: i?.discount_amount,
              before_vat: i?.before_vat,
              vat: i?.vat,
              vat_exemption: i?.vat_exemption,
              net_amount: i?.net_amount,
              tax: i?.tax,
              service_duration: i?.service_duration,
              no_of_session: i?.no_of_session,
              approval: 'No',
              approval_status: false,
              bulk_status: i?.bulk_status,
              delivery_note_id: i?.delivery_note_id || '',
              allow_bulk: i?.inventory_setting_information?.bulk_status || false,
            });
          } else {
            var pkgServices = [];
            var orderTypeList = i?.services?.map((sI) => {
              pkgServices.push({
                id: sI?.id,
                code: sI?.code,
                invoice_item_id: sI?.invoice_item_id,
                nphies_code: sI?.nphies_code,
                other_code: sI?.other_code || '',
                service_type: sI?.service_type,
                english_description: sI?.english_description,
                arabic_description: sI?.arabic_description,
                classification: sI?.classification_information?.name,
                sub_classification: sI?.sub_classification_information?.name,
                quantity: sI?.quantity,
                price: sI?.price,
                gross_amount: sI?.gross_amount,
                discount: sI?.discount,
                discount_amount: sI?.discount_amount,
                before_vat: sI?.before_vat,
                vat: sI?.vat,
                vat_exemption: sI?.vat_exemption,
                net_amount: sI?.net_amount,
                service_duration: sI?.service_duration || '',
                tax: sI?.tax || '',
                no_of_session: sI?.no_of_session || '',
                type: sI?.type || '',
                approval: 'No',
                bulk_status: sI?.bulk_status,
                allow_bulk: true,
              });
              return sI?.service_type;
            });
            const uniqueArray = [...new Set(orderTypeList)];

            invServiceArr.push({
              id: i?.id,
              type: i?.type,
              code: i?.code,
              invoice_package_id: i?.invoice_package_id,
              nphies_code: i?.nphies_code,
              other_code: i?.other_code || '',
              english_description: i?.english_description,
              arabic_description: i?.arabic_description,
              classification: i?.classification_information?.name,
              sub_classification: i?.sub_classification_information?.name,
              service_type: uniqueArray?.toString(),
              quantity: i?.quantity,
              price: i?.price,
              gross_amount: i?.gross_amount,
              discount_amount: i?.discount_amount,
              before_vat: i?.before_vat,
              vat: i?.vat,
              vat_exemption: i?.vat_exemption,
              net_amount: i?.net_amount,
              tax: i?.tax,
              approval: 'No',
              approval_status: false,
              start_date: i?.start_date,
              end_date: i?.end_date,
              bulk_status: i?.inventory_setting_information?.bulk_status,
              services: pkgServices,
            });
          }
        }
      });

      ciAdvancePaymentsList?.map((item) => {
        if (Number(item?.allocate_amount) > 0) {
          usedAdvance.push({
            id: item?.id,
            branch_receipt_id: item?.branch_receipt_id || '',
            brach_invoice_id: item?.brach_invoice_id || '',
            allocate_amount: parseFloat(item?.allocate_amount),
            section: item?.section,
          });
        }
      });
      const body = {
        id,
        obj: {
          appointment_id: singleObjData?.id || '',
          patient_id: singleObjData?.patient_id || '',
          staff_id: singleObjData?.staff_id || '',
          sub_specialty_id: singleObjData?.sub_specialty_id || '',
          patient_type: 'Cash',
          patient_mrn: singleObjData?.patient_information?.patient_mrn || '',
          invoice_date: getDateFormate(watch('invoice_date') || getToday()),
          invoice_time: watch('invoice_time'),
          service_order_services: soArr,
          invoice_service: invServiceArr,
          billing: [],
          cash_customer_id: singleObjData?.cash_customer?.id,
          ins_credit_customer_id: '',
          cash_invoice_id: singleObjData?.cash_invoice_information?.id,
          invoice_information: {
            gross_amount: totalObj?.gross_amount,
            discount_amount: totalObj?.discount_amount,
            net_before_vat: totalObj?.before_vat,
            tax: totalObj?.vat,
            net_amount: getFixedAmount(netAmt),
            receipt_amount: receiptAmt,
            pending_amount: getFixedAmount(pendingAmt),
            citizen_vat_exemption: totalObj?.citizen_vat_exemption,
            credit_applied: advanceAmt,
            credit_by_id: null,
          },
          comment: watch('comment'),
          payment_method: modeArr,
          activity_log: '',
          status: type,
          advance_amount: usedAdvance,
          allow_bulk: logedInBUObj?.setting?.allow_bulk,
          type: state?.aptType || singleObjData?.type,
        },
      };
      // console.log(body);
      setBtnLoading(true);
      if (state?.appointment_id) {
        dispatch(CreateCashInvoice(body?.obj))
          .unwrap()
          .then(({ data }) => {
            setBtnLoading(false);
            if (data?.success) {
              if (approve_invoice?.add) {
                dispatch(handleCashInvoiceStatus(false));
              } else {
                dispatch(handleCashInvoiceStatus(true));
              }
              GetSingleDrftInv(data?.data?.id);
              navigate(`/invoice/cash-invoice/${data?.data?.id}`);
            }
          });
      } else {
        if (type === 'Draft') {
          body.obj.appointment_id = singleObjData?.appointment_information?.id;
          dispatch(UpdateDraftCashInvoice(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                setSingleObjData(null);
                if (approve_invoice?.add) {
                  dispatch(handleCashInvoiceStatus(false));
                } else {
                  dispatch(handleCashInvoiceStatus(true));
                }
                GetSingleDrftInv(id);
              }
            });
        } else if (singleObjData?.cash_invoice_information?.id) {
          body.obj.appointment_id = singleObjData?.appointment_information?.id;
          dispatch(ApproveDraftCashInvoice(body))
            .unwrap()
            .then(({ data }) => {
              setSingleObjData(null);
              setBtnLoading(false);
              if (data?.success) {
                handleReset();
                navigate('/billings/2');
              }
            });
        }
      }
    }
  };

  const handleReset = () => {
    dispatch(handleCIAdvance());
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
  };

  const handleAdded = (value) => {
    dispatch(handleCashInvoiceStatus(value));
  };

  const handleImportDeliveryNote = () => {
    dispatch(InvDeliveryNotesItems(apiBody))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          if (data?.data?.services?.length > 0) {
            dispatch(handleIsDeliveryNote(true));
            // table listing
            dispatch(handleBillPackageService({ check: 'list', newList: data?.data?.services }));
          } else {
            toast.warn('There is no delivery note against this order.');
          }
        }
      });
  };

  // const isDraftDisable = () => {
  //   return !watch('receipt_amount') >= 0 && !singleObjData?.id;
  // };
  // useEffect(() => {
  //   isDraftDisable();
  // }, [watch('receipt_amount')]);

  const handleApprovedSave = () => {
    dispatch(
      InvoiceDateTime({
        invoice_id: id,
        invoice_date: moment(watch('invoice_date')).format('DD-MM-YYYY'),
        invoice_time: watch('invoice_time'),
      })
    );
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <CashInvoicePatient control={control} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CashInvoiceCustomer control={control} watch={watch} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12}>
          <CashInvoiceAccountDimentions viewOnly={viewOnly} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12}>
            <CashInvoiceAdvancePayment
              setValue={setValue}
              viewOnly={viewOnly}
              handleCIAdvnaceAmt={handleCIAdvnaceAmt}
              loading={loading}
              pId={singleObjData?.patient_id}
            />
          </Grid>
        )}
        {/* {!viewOnly && state?.section_type !== 'Calendar' && (
          <Grid item xs={12}>
            <MuiSubmitBtn
              text="Get from Delivery Notes"
              variant="outlined"
              type="button"
              width="13rem"
              height="2.3rem"
              onClick={() => handleImportDeliveryNote()}
            />
          </Grid>
        )} */}
        {state?.section_type === 'Calendar' && singleObjData?.services[0]?.package_information?.code && (
          <Grid item xs={12}>
            <HeadTitle>
              {`PKG - ${singleObjData?.services[0]?.package_information?.code || ''} [ ${
                singleObjData?.services[0]?.package_information?.english_description || ''
              } ]`}
            </HeadTitle>
          </Grid>
        )}
        <Grid item xs={12}>
          <AddCashInvoiceAssignedItemTable
            tableData={servicePkgMainArr}
            calcFunc={calcFunc}
            billType={singleObjData?.patient_type}
            viewOnly={viewOnly}
            setValue={setValue}
          />
        </Grid>
        {/* <Grid item xs={12}>
          {!viewOnly && !isDeliveryNote && invoice_add_item?.add && (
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
        </Grid> */}
        <Grid item xs={12} md={6} lg={8}></Grid>
        <Grid item xs={12} md={6} lg={4}>
          <AddCashInvoiceFooter
            totalObj={totalObj}
            control={control}
            watch={watch}
            setValue={setValue}
            buID={singleObjData?.business_unit_id}
            viewOnly={viewOnly}
            handleAdded={handleAdded}
            setBtnLoading={setBtnLoading}
          />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!cashInvoiceStatus && approve_invoice?.add && id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                disabled={
                  !singleObjData?.cash_invoice_information?.id ||
                  !singleObjData?.id ||
                  !SOInvData?.cash_invoice_information?.id
                }
                text="Save as approve"
                onClick={() => handleCreateCashInvoice('Approved')}
              />
            ) : (
              (cashInvoiceStatus || draft_invoice?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  disabled={btnLoading}
                  text="save as draft"
                  onClick={() => handleCreateCashInvoice('Draft')}
                />
              )
            )}
          </Grid>
        )}
        {viewOnly && (
          <Grid item xs={12} align="right">
            <MuiSubmitBtn variant="contained" width="9rem" text="save" onClick={() => handleApprovedSave()} />
          </Grid>
        )}
        <Grid item xs={12}>
          <CashInvoiceActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
      {show && (
        <BillingServicesPackagesModal
          open={show}
          close={() => setShow(false)}
          pType={singleObjData?.patient_type}
          isAdded={handleAdded}
        />
      )}
    </>
  );
};

export default CashInvoiceDetails;
