import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashItemsCalculation, invoiceCreditItemsCalc, invoiceInsuranceItemsCalc } from 'src/utils/billingCalculations';
import { cashInvGE, creditInvGE, handleProductGL, insuranceInvGE } from '../utils';

const CashInvoiceSlice = createSlice({
  name: 'cashInvoice',
  initialState: {
    SOInvData: null,
    cashInvoiceStatus: false,
    ciAdvancePaymentsList: [],
    selectedInvServices: [],
    allInvServices: [],
    invFooterObj: null,
    isInvLoading: false,
    invPaymentConnections: [],
    invSOConnections: [],
    invCreditConnections: [],
    invAdvanceConnections: [],
    invApptConnections: [],
    invAprlConnections: [],
    invZatcaArr: [],
    invLinkedTrancObj: null,
    invCustomers: [],
    invLedger: [],
    invBranchWarehouseList: [],
    productValutionObj: null,
  },
  reducers: {
    emptyInvLogs: (state, { payload }) => {
      state.SOInvData.invoice_log = [];
    },
    setInvCustomers: (state, { payload }) => {
      state.invCustomers = payload;
    },
    setInvLoading: (state, { payload }) => {
      state.isInvLoading = payload;
    },
    handleCashInvoiceStatus: (state, { payload }) => {
      state.cashInvoiceStatus = payload;
    },
    handleCIAdvance: (state, { payload }) => {
      var arr = [...state.ciAdvancePaymentsList];
      if (payload?.check === 'allowAmt') {
        if (arr[payload.index]) {
          arr[payload.index].allocate_amount = payload?.newValue;
          state.ciAdvancePaymentsList = arr;
        }
      } else if (payload?.check === 'list') {
        state.ciAdvancePaymentsList = payload?.newList;
      } else {
        state.ciAdvancePaymentsList = [];
      }
    },
    handleInvGE: (state, { payload }) => {
      if (payload?.check === 'Acc') {
        var arr = [...state.invLedger];
        arr[payload?.index].account_id = payload?.newValue;
      } else if (payload?.check === 'list') {
        state.invLedger = payload?.newValue;
      }
    },
    handleInvPkgServices: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.selectedInvServices];
        const sIndex = arr.findIndex((item) => !item?.service_order_id && item?.code === payload?.item?.code);
        //&& item?.type === 'Service'
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
            discount_type: '%',
          });
        }
        state.selectedInvServices = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.selectedInvServices];
        const pIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          state?.servicesFromPackagesList?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity, discount_type: '%' });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
          });
        }
        state.selectedInvServices = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.selectedInvServices];

        arr[payload?.index].quantity = Number(payload?.value);
        state.selectedInvServices = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.selectedInvServices];

        arr[payload?.index].warehouse_id = Number(payload?.value);
        state.selectedInvServices = arr;
      } else if (payload?.check === 'discType') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].discount_type = payload?.value;
        state.selectedInvServices = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].discount = payload?.value;
        state.selectedInvServices = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.selectedInvServices = arr;
      } else if (payload?.check === 'invWarehouse') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].warehouse_id = payload?.value;
        state.selectedInvServices = arr;
      } else if (payload?.check === 'updateListWarehouse') {
        var arr = [...(state?.selectedInvServices || [])];
        arr?.map((item, index) => {
          if (item?.type === 'Product') {
            const findone = item?.product_warehouse?.find((i) => i?.warehouse_id == payload?.value?.id);
            arr[index].warehouse_id = findone;
            arr[index].quantity = findone?.product_quantity;
          }
        });
        state.selectedInvServices = arr;
      } else if (payload?.check === 'stockLPrice') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].stock_ledger_price = payload?.value;
        state.selectedInvServices = arr;
      } else if (payload?.check === 'calc') {
        var arr = [...state?.selectedInvServices];
        if (payload?.billType === 'Cash') {
          const { newArr, footerObj } = cashItemsCalculation(arr, payload?.type);
          state.selectedInvServices = newArr;
          state.invFooterObj = footerObj;
          var pArr = [];
          // if (payload?.id) {
          //   const { glList } = handleProductGL(newArr);
          //   const { ledgerEntries } = cashInvGE(state.SOInvData?.cusotmers, footerObj);
          //   pArr = glList;
          //   state.invLedger = [...pArr, ...ledgerEntries];
          // } else {
          //   const { glList } = handleProductGL(newArr);
          //   const { ledgerEntries } = cashInvGE(state.SOInvData?.cusotmers, footerObj);
          //   pArr = glList;
          //   state.invLedger = [...pArr, ...ledgerEntries];
          // }
          const { glList } = handleProductGL(newArr);
          const { ledgerEntries } = cashInvGE(state.SOInvData?.cusotmers, footerObj);
          // pArr = glList;
          state.invLedger = [...glList, ...ledgerEntries];
        } else if (payload?.billType === 'Credit') {
          var coInsMax = payload?.co_ins_max || 0;
          var coInsPatientShare = payload?.co_ins_patient_share || 0;
          var coInsWithVat = 0;
          var net_credit_receivable = 0;
          const {
            newArr,
            totalGrossAmount,
            totalDiscountAmount,
            totalBeforeVat,
            totalVatAmount,
            totalPatientShare,
            totalVatExmpt,
            totalQty,

            totalCreditReceivable,
            totalCreditVatExmpt,
            totalCreditReceivableVat,
            totalPatientVat,
          } = invoiceCreditItemsCalc(arr, coInsPatientShare, coInsMax, payload?.type);

          coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
          net_credit_receivable = totalCreditReceivable + (totalCreditReceivableVat - totalCreditVatExmpt);
          // console.log({
          //   totalCreditReceivable,
          //   totalCreditReceivableVat,
          //   totalCreditVatExmpt,
          // });

          const footerObj = {
            ...state.invFooterObj,
            gross_amount: totalGrossAmount,
            discount_amount: totalDiscountAmount,
            before_vat: totalBeforeVat,
            vat: totalVatAmount,
            // cash_invoice_information
            citizen_vat_exemption: totalVatExmpt,
            net_amount: coInsWithVat,
            quantity: totalQty,
            co_insurance_with_vat: coInsWithVat,
            co_insurance: totalPatientShare,
            vat_on_co_insurance: totalPatientVat,
            // credit invoice info
            insurance_credit_receivable: totalCreditReceivable,
            vat_on_insurance_credit_receivable: totalCreditReceivableVat,
            citizen_vat_exemption_insurance_credit_receivable: totalCreditVatExmpt,
            net_insurance_credit_receivable: net_credit_receivable,
          };
          state.invFooterObj = footerObj;
          state.selectedInvServices = newArr;
          const { ledgerEntries } = creditInvGE(state.SOInvData?.cusotmers, footerObj);
          state.invLedger = ledgerEntries;
        } else if (payload?.billType === 'Insurance') {
          var coInsMax = payload?.co_ins_max || 0;
          var coInsPatientShare = payload?.co_ins_patient_share || 0;
          var coInsWithVat = 0;
          var netInsReceivable = 0;
          const {
            newArr,
            totalGrossAmount,
            totalDiscountAmount,
            totalBeforeVat,
            totalVatAmount,
            totalVatExmpt,
            totalQty,

            totalPatientShare,
            totalPatientVat,
            totalInsuranceReceivable,
            totalInsuranceReceivableVat,
          } = invoiceInsuranceItemsCalc(arr, coInsPatientShare, coInsMax, payload?.type);
          // console.log({arr,
          //   totalGrossAmount,
          //   totalDiscountAmount,
          //   totalBeforeVat,
          //   totalVatAmount,
          //   totalVatExmpt,
          //   totalQty,

          //   totalPatientShare,
          //   totalPatientVat,
          //   totalInsuranceReceivable,
          //   totalInsuranceReceivableVat,
          // });

          coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
          netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;
          // console.log({
          //   totalPatientShare,
          //   totalPatientVat,
          //   totalVatExmpt,
          // });
          const footerObj = {
            ...state.invFooterObj,
            gross_amount: totalGrossAmount,
            discount_amount: totalDiscountAmount,
            before_vat: totalBeforeVat,
            vat: totalVatAmount,
            // cash_invoice_information
            citizen_vat_exemption: totalVatExmpt,
            net_amount: coInsWithVat,
            quantity: totalQty,
            co_insurance: totalPatientShare,
            co_insurance_with_vat: coInsWithVat,
            vat_on_co_insurance: totalPatientVat,
            // credit invoice info
            insurance_credit_receivable: totalInsuranceReceivable,
            vat_on_insurance_credit_receivable: totalInsuranceReceivableVat,
            citizen_vat_exemption_insurance_credit_receivable: 0,
            net_insurance_credit_receivable: netInsReceivable,
          };
          state.invFooterObj = footerObj;
          state.selectedInvServices = newArr;
          const { ledgerEntries } = insuranceInvGE(state.SOInvData?.cusotmers, footerObj);
          state.invLedger = ledgerEntries;
        }
        // console.log(newArr, footerObj, current(state?.selectedInvServices));
      } else if (payload?.check === 'remove') {
        var arr = [...state?.selectedInvServices];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.selectedInvServices = newArr;
      } else if (payload?.check === 'empty') {
        state.selectedInvServices = [];
        state.invFooterObj = null;
      } else if (payload?.check === 'list') {
        state.selectedInvServices = payload?.newList;
        state.invFooterObj = payload?.newObj;
        state.invLedger = payload?.ledgerList || [];
      } else if (payload?.check === 'onlyList') {
        state.selectedInvServices = payload?.newList;
      }
    },
    handleInvConnections: (state, { payload }) => {
      if (payload?.check === 'unlink_inv_receipt') {
        state.invPaymentConnections = state.invPaymentConnections?.filter((i) => i?.id !== payload?.id);
      } else if (payload?.check === 'unlink_inv_advance') {
        state.invAdvanceConnections = state.invAdvanceConnections?.filter((i) => i?.settle_id !== payload?.id);
      } else if (payload?.check === 'empty') {
        state.invPaymentConnections = [];
        state.invSOConnections = [];
        state.invCreditConnections = [];
        state.invAdvanceConnections = [];
        state.invApptConnections = [];
        state.invAprlConnections = [];
        state.invZatcaArr = [];
      }
    },
    handleInvLinkedTranc: (state, { payload }) => {
      if (payload?.check === 'linkTrancObj') {
        state.invLinkedTrancObj = payload.newObj;
      } else if (payload?.check === 'reset') {
        state.invLinkedTrancObj = null;
      }
    },
  },
  extraReducers: {
    ['cashInvoice/GetServiceOrderInvData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
        var sArr = data?.data?.services?.filter((i) => i?.bill_type === data?.data?.bill_type);
        var productArr = [];
        if (data?.data?.products?.length > 0) {
          data?.data?.products?.forEach((i) => {
            var whouse = i?.product_warehouse?.length > 0 ? i?.product_warehouse[0] : null;
            productArr.push({
              ...i,
              // unit_type: i?.unit_type_information,
              warehouse_id: whouse,
              type: 'Product',
              stock_ledger_price: whouse?.valuation_price || 0,
              tax: i?.vat,
              vat: i?.vat_amount,
            });
          });
        }

        state.selectedInvServices = [...sArr, ...productArr];
        state.allInvServices = [...sArr, ...productArr];
      }
    },
    ['cashInvoice/CreateCashInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/UpdateDraftCashInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/ApproveDraftCashInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/AppearDraftInv/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
        var productArr = [];
        if (data?.data?.products?.length > 0) {
          data?.data?.products?.forEach((i) => {
            var whouse =
              i?.product_warehouse?.length > 0
                ? i?.product_warehouse?.find((j) => j?.warehouse_id === i?.warehouse_id)
                : null;
            productArr.push({
              ...i,
              // unit_type: i?.unit_type_information,
              warehouse_id: whouse,
              stock_ledger_price: whouse?.valuation_price || 0,
              tax: i?.vat,
              vat: i?.vat_amount,
            });
          });
        }
        state.selectedInvServices = [...data?.data?.services, ...productArr];
        state.allInvServices = [...data?.data?.services, ...productArr];
      }
    },
    ['cashInvoice/ViewInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
        // var productArr = [];
        // if (data?.data?.products?.length > 0) {
        //   data?.data?.products?.forEach((i) => {
        //     productArr.push({
        //       ...i,
        //       warehouse_id: i?.warehouse_information,
        //       stock_ledger_price: 0,
        //       tax: i?.vat,
        //       vat: i?.vat_amount,
        //     });
        //   });
        // }
        // state.selectedInvServices = [...data?.data?.services, ...productArr];
        // state.allInvServices = [...data?.data?.services, ...productArr];
      }
    },
    ['cashInvoice/GetCIAdvancePayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.ciAdvancePaymentsList = data?.data;
      }
    },
    ['cashInvoice/InvDeliveryNotesItems/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // previous one
        // state.SOInvData = data?.data;
        // var customerObj = data?.data?.customer_information?.find(
        //   (i) => i?.bill_type === data?.data?.patient_information?.bill_type
        // );
        // state.selectedInvServices = data?.data?.services?.filter((i) => i?.bill_type === customerObj?.bill_type);
        // state.allInvServices = data?.data?.services;

        // new one
        state.SOInvData = data?.data;
        state.selectedInvServices = data?.data?.services?.filter(
          (i) => i?.bill_type === data?.data?.patient_information?.bill_type
        );
        state.allInvServices = data?.data?.services;
      }
    },
    ['cashInvoice/GetPaymentConnections/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.paymentConnections = data?.data;
      }
    },
    ['cashInvoice/InvAdvanceUnlink/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/InvPaymentUnlink/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/GetInvConnections/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invPaymentConnections = data?.rec_conn;
        state.invSOConnections = data?.so_conn;
        state.invCreditConnections = data?.credit_note_conn;
        state.invAdvanceConnections = data?.advance_conn;
        state.invApptConnections = data?.appt_conn;
        state.invAprlConnections = data?.approval_conn;
        state.invZatcaArr = data?.zatca_conn;
      }
    },
    ['cashInvoice/CancelInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/GetInvBranchWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invBranchWarehouseList = data?.data;
      }
    },
    ['cashInvoice/GetProductValutionMethod/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.productValutionObj = data?.data;
      }
    },
  },
});

export const {
  emptyInvLogs,
  setInvCustomers,
  setInvLoading,
  handleInvGE,
  handleCashInvoiceStatus,
  handleCIAdvance,
  handleInvPkgServices,
  handleInvConnections,
  handleInvLinkedTranc,
} = CashInvoiceSlice.actions;

export default CashInvoiceSlice.reducer;
