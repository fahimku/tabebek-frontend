import { createSlice, current } from '@reduxjs/toolkit';
import { serviceOrderInsCalc } from '../utils';
import { toast } from 'react-toastify';
import { addOrReplace } from 'src/utils/removeDuplicateValue';
import { insSingleFooterCalc } from '../insurance-so-multi-detail';

const staffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
};
const insMultiStaffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
  srAndPkgList: [],
};

const ServiceOrderInsuranceSlice = createSlice({
  name: 'SOInsurance',
  initialState: {
    insSOCustomer: [],
    insSelectedItems: [],
    soInsuranceServices: [],
    soInsurancePackages: [],
    filterChiefComplaintData: [],
    insSOFooterObj: null,
    insSOObj: null,
    insStaffList: [staffObj],
    soInsLoading: false,
    insSOLogsArr: [],
    provisionalDiagnosisArr: [],
    insDocsWithItems: [insMultiStaffObj],
    aprGLen: 0,
    ispendingApproval: false,
    insPkgDetails: {
      availed_sess: 0,
      availed_amt: 0,
      balance_amt: 0,
      amtnew: 0,
      pendingTotal: 0,
      recPaid: 0,
      invAvailedSess: 0,
    },
  },
  reducers: {
    handleInsuranceProvisionalDiagnosis: (state, { payload }) => {
      const { check, value } = payload;
      if (check === 'add') {
        state.provisionalDiagnosisArr = [...state.provisionalDiagnosisArr, value];
      } else if (check === 'remove') {
        const newArr = state.provisionalDiagnosisArr?.filter((item) => item?.icd_code !== value?.icd_code);
        state.provisionalDiagnosisArr = newArr;
      } else if (check === 'list') {
        state.provisionalDiagnosisArr = value;
      } else if (check === 'reset') {
        state.provisionalDiagnosisArr = [];
      }
    },
    setInsSOLoading: (state, { payload }) => {
      state.soInsLoading = payload;
    },
    handleSOStaffList: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.insStaffList[payload?.index].staff_id = payload?.staff_id || null;
        state.insStaffList[payload?.index].staff_type = payload?.staff_type || null;
        state.insStaffList[payload?.index].spList = payload?.list || [];
        state.insStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.insStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.insStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.insStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'STAFF_TYPE') {
        state.insStaffList[payload?.index].staff_type = payload?.staff_type || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.insStaffList = [...state.insStaffList, staffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.insStaffList = state.insStaffList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'REPLACE_ARR') {
        state.insStaffList = payload?.value;
      }
    },
    handleInsSOSelectedItems: (state, { payload }) => {
      const logArr = [...state.insSOLogsArr];
      if (payload?.check === 'addService') {
        var arr = [...(state?.insSelectedItems || [])];
        const sIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.item?.code && item?.bill_type === payload?.bill_type && item?.type === 'Service'
        );
        if (sIndex > -1) {
          arr[sIndex].quantity = arr[sIndex].quantity + 1;
          state.insSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `Changed service SER-${payload?.item?.code} value of quantity from ${state.insSOObj?.bill_services[sIndex]?.quantity} to ${arr[sIndex].quantity}`,
          });
        } else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
            diagnosis: [],
            vat_exemption: 0,
            before_vat: 0,
            bill_type: payload?.bill_type,
            discount_type: payload?.item?.discount_type || '%',
          });
          state.insSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `New Service SER-${payload?.item?.code} added`,
          });
        }
        state.insSelectedItems = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...(state?.insSelectedItems || [])];
        const pIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.item?.code && item?.bill_type === payload?.bill_type && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity = arr[pIndex].quantity + 1;
          state.insSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `Changed Package PKG-${payload?.item?.code} value of quantity from ${state.insSOObj?.bill_services[pIndex]?.quantity} to ${arr[pIndex].quantity}`,
          });
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({
              ...si,
              actual_quantity: si?.quantity,
              appt_qty: 0,
              discount_type: si?.discount_type || '%',
            });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
            diagnosis: [],
            bill_type: payload?.bill_type,
          });
          state.insSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `New Package PKG-${payload?.item?.code} added`,
          });
        }
        state.insSelectedItems = arr;
      } else if (payload?.check === 'price') {
        var arr = [...(state?.insSelectedItems || [])];
        arr[payload?.index].price = payload?.value;
        state.insSelectedItems = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...(state?.insSelectedItems || [])];
        arr[payload?.index].quantity = Number(payload?.value);
        state.insSelectedItems = arr;
      } else if (payload?.check === 'discType') {
        var arr = [...(state?.insSelectedItems || [])];
        arr[payload?.index].discount_type = payload?.value;
        state.insSelectedItems = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...(state?.insSelectedItems || [])];
        arr[payload?.index].discount = payload?.value;
        state.insSelectedItems = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...(state?.insSelectedItems || [])];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.insSelectedItems = arr;
      } else if (payload?.check === 'innerDiscType') {
        var serviceArr = [...state?.insSelectedItems[payload?.pkgIndex].services];

        serviceArr[payload.index].discount_type = payload.value;

        state.insSelectedItems[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discInnerPercent') {
        var serviceArr = [...state?.insSelectedItems[payload?.pkgIndex].services];

        serviceArr[payload.index].discount = payload.value;

        state.insSelectedItems[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discInnerAmt') {
        var serviceArr = [...state?.insSelectedItems[payload?.pkgIndex].services];
        serviceArr[payload.index].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(serviceArr[payload.index]?.price || 0) * Number(serviceArr[payload.index]?.quantity || 0));
        serviceArr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.insSelectedItems[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'calc') {
        const arr = [...state.insSelectedItems];
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        // console.log(c_id, coInsPatientShare, coInsMax);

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
        } = serviceOrderInsCalc(arr, c_id, coInsPatientShare, coInsMax);
        // console.log({
        //   newArr,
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

        var coInsWithVat = totalPatientShare + totalPatientVat;
        var netAmt = coInsWithVat - totalPatientVat;
        var netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;

        state.insSOFooterObj = {
          ...state.insSOFooterObj,
          gross_amount: parseFloat(totalGrossAmount),
          discount_amount: parseFloat(totalDiscountAmount),
          net_before_vat: parseFloat(totalBeforeVat),
          tax: parseFloat(totalVatAmount),
          // ..................
          citizen_vat_exemption: payload?.type === 'ID' ? parseFloat(totalVatExmpt) : 0,
          net_amount: parseFloat(netAmt),
          quantity: totalQty,
          receipt_amount: parseFloat(netAmt),
          co_insurance_with_vat: parseFloat(coInsWithVat),
          co_insurance: parseFloat(totalPatientShare),
          vat_on_co_insurance: parseFloat(totalPatientVat),
          //...................
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          insurance_receivable: parseFloat(totalInsuranceReceivable),
          vat_on_insurance_receivable: parseFloat(totalInsuranceReceivableVat),
          net_insurance_receivable: parseFloat(netInsReceivable),
          coinsurance_patient_share: coInsPatientShare || '',
          coinsurance_maximum: coInsMax || '',
        };
        state.insSelectedItems = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...(state?.insSelectedItems || [])];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.insSelectedItems = newArr;
      } else if (payload?.check === 'empty') {
        state.insSOFooterObj = null;
        state.insSelectedItems = [];
        state.insStaffList = [staffObj];
      } else if (payload?.check === 'list') {
        state.insSelectedItems = payload?.newList;
        state.insSOFooterObj = payload?.fValue;
      } else {
        console.log('something went wrong.');
      }
    },
    handleInsSOItemsWithDocs: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.insDocsWithItems[payload?.index].staff_id = payload?.staff_id || null;
        state.insDocsWithItems[payload?.index].staff_type = payload?.staff_type || null;
        state.insDocsWithItems[payload?.index].spList = payload?.list || [];
        state.insDocsWithItems[payload?.index].specialty_id = payload?.sp || null;
        state.insDocsWithItems[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.insDocsWithItems[payload?.index].specialty_id = payload?.sp || null;
        state.insDocsWithItems[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.insDocsWithItems = [...state.insDocsWithItems, insMultiStaffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.insDocsWithItems = state.insDocsWithItems?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'ADD_SERVICE') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        const sIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.newValue?.code && item?.bill_type === payload?.bill_type && item?.type === 'Service'
        );
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
            diagnosis: [],
            vat_exemption: 0,
            before_vat: 0,
            bill_type: payload?.bill_type,
            approval: payload?.newValue?.approval_status,
            approval_status: payload?.newValue?.approval_status === 'Yes' ? 'Pending' : 'Not Required',
            discount_type: payload?.item?.discount_type || '%',
          });
        }
        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'ADD_PACKAGE') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        const pIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.newValue?.code && item?.bill_type === payload?.bill_type && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({
              ...si,
              actual_quantity: si?.quantity,
              appt_qty: 0,
              discount_type: si?.discount_type || '%',
              max_discount: si?.discount,
              max_discount_amount: si?.discount_amount,
            });
          });
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
            diagnosis: [],
            approval: payload?.newValue?.approval_status,
            approval_status: payload?.newValue?.approval_status === 'Yes' ? 'Pending' : 'Not Required',
            bill_type: payload?.bill_type,
          });
        }
        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'PRICE_QTY') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].price = payload?.value;

        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_QTY') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].quantity = Number(payload?.value);

        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_TYPE') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount = payload?.value;

        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_AMOUNT') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_amount = payload?.value;
        const discPercent =
          Number(payload.value) / (Number(arr[payload.itemIndex]?.price) * Number(arr[payload.itemIndex]?.quantity));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'INNER_DISC_TYPE') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.insDocsWithItems[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount = payload?.value;

        state.insDocsWithItems[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC_AMOUNT') {
        var arr = [...state.insDocsWithItems[payload.index].srAndPkgList[payload?.pkgIndex].services];
        arr[payload.itemIndex].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(arr[payload.itemIndex]?.price || 0) * Number(arr[payload.itemIndex]?.quantity || 0));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.insDocsWithItems[payload.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'provisionalDiagnosis') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].diagnosis = payload?.value;

        state.insDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'provisionalDiagnosisRemoveItem') {
        var arr = [...state.insDocsWithItems];
        const newArr = [];
        arr?.map((i) => {
          var innerArr = [];
          i?.srAndPkgList?.map((j) => {
            const obj = { ...j };
            obj.diagnosis = obj?.diagnosis?.filter((item) => {
              return payload?.value?.code_description !== item?.code_description;
            });
            innerArr.push(obj);
          });
          newArr.push({
            ...i,
            srAndPkgList: innerArr,
          });
        });
        state.insDocsWithItems = newArr;
      } else if (payload?.check === 'INS_MULTI_CALC') {
        const arr = [...state.insDocsWithItems];
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        console.log(c_id, coInsPatientShare, coInsMax, payload?.type);

        var combinObj = {
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          tax: 0,
          // ..................
          citizen_vat_exemption: 0,
          net_amount: 0,
          quantity: 0,
          receipt_amount: 0,
          co_insurance_with_vat: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          insurance_receivable: 0,
          vat_on_insurance_receivable: 0,
          net_insurance_receivable: 0,
        };

        arr?.map((secItem, index) => {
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
          } = serviceOrderInsCalc(secItem?.srAndPkgList, c_id, coInsPatientShare, coInsMax, payload?.type);
          console.log(payload?.type);
          var coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
          var netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;

          combinObj = {
            gross_amount: combinObj?.gross_amount + totalGrossAmount,
            discount_amount: combinObj?.discount_amount + totalDiscountAmount,
            net_before_vat: combinObj?.net_before_vat + totalBeforeVat,
            tax: combinObj?.tax + totalVatAmount,
            // ..................
            citizen_vat_exemption: payload?.type === 'ID' ? combinObj?.citizen_vat_exemption + totalVatExmpt : 0,
            net_amount: combinObj?.net_amount + coInsWithVat,
            quantity: combinObj?.quantity + totalQty,
            receipt_amount: 0,
            co_insurance_with_vat: combinObj?.co_insurance_with_vat + coInsWithVat,
            co_insurance: combinObj?.co_insurance + totalPatientShare,
            vat_on_co_insurance: combinObj?.vat_on_co_insurance + totalPatientVat,
            insurance_receivable: combinObj?.insurance_receivable + totalInsuranceReceivable,
            vat_on_insurance_receivable: combinObj?.vat_on_insurance_receivable + totalInsuranceReceivableVat,
            net_insurance_receivable: combinObj?.net_insurance_receivable + netInsReceivable,
          };

          arr[index].srAndPkgList = newArr;
        });

        state.insSOFooterObj = {
          ...combinObj,
          coinsurance_patient_share: coInsPatientShare || 0,
          coinsurance_maximum: coInsMax || 0,
        };
        state.insDocsWithItems = arr;
      } else if (payload?.check === 'DELETE') {
        var arr = [...state.insDocsWithItems[payload?.index]?.srAndPkgList];
        var newArr = arr?.filter((_, index) => index !== payload?.itemIndex);

        state.insDocsWithItems[payload?.index].srAndPkgList = newArr;
      } else if (payload?.check === 'EMPTY_INDEXED_ARR') {
        state.insDocsWithItems[payload?.index].srAndPkgList = [];
      } else if (payload?.check === 'REPLACE_ARR') {
        state.insDocsWithItems = payload?.value;
        state.insSOFooterObj = payload?.fValue;
      } else if (payload?.check === 'EMPTY') {
        state.insSOFooterObj = {
          quantity: 0,
          gross_amount: 0,
          discount_amount: 0,
          before_vat: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
          coinsurance_patient_share: 0,
          coinsurance_maximum: 0,
        };
        state.insDocsWithItems = [insMultiStaffObj];
      }
    },
    handleSOInsLogs: (state, { payload }) => {
      const arr = [...state.insSOLogsArr];
      if (payload.check === 'addUpdate') {
        state.insSOLogsArr = addOrReplace(arr, payload);
      } else {
        state.insSOLogsArr = [];
      }
    },
    handleAprGLen: (state, { payload }) => {
      state.aprGLen = payload;
    },
    handleInsSOReset: (state, { payload }) => {
      state.insSOObj = null;
      state.insSOFooterObj = null;
      state.insDocsWithItems = [];
      state.provisionalDiagnosisArr = [];
      state.insSOLogsArr = [];
      state.aprGLen = 0;
      state.ispendingApproval = false;
    },
  },

  extraReducers: {
    ['SOInsurance/GetSOInsuranceCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOCustomer = data?.data;
      }
    },
    ['SOInsurance/GetSOInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soInsuranceServices = data;
      }
    },
    ['SOInsurance/GetSOInsurancePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soInsurancePackages = data;
      }
    },
    ['SOInsurance/GetSOInsPkgServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soInsPkgServices = data;
      }
    },
    ['SOInsurance/FilterChiefComplaint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.filterChiefComplaintData = data?.data;
      }
    },
    ['SOInsurance/CreateInsSO/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['SOInsurance/UpdateInsSO/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOObj = null;
        toast.success(data.message);
      }
    },
    ['SOInsurance/GetInsServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ispendingApproval = false;
        var newObj = data?.data;
        state.insSOObj = newObj;
        var newDigList = newObj?.diagnosis;

        newObj?.bill_services?.map((i) => {
          if (i?.type === 'Service' && i?.approval_status === 'Completed') {
            newDigList?.map((j, index) => {
              var nObj = i?.diagnosis?.find((x) => x?.id === j?.id);
              if (nObj?.id) {
                newDigList[index] = {
                  ...nObj,
                  approval_status: true,
                };
              }
            });
          }
          if (i?.type === 'Package' && i?.approval_status === 'Completed') {
            var pkgSArr = i?.services[0]?.diagnosis || [];
            newDigList?.map((j, index) => {
              var nObj = pkgSArr?.find((x) => x?.id === j?.id);
              if (nObj?.id) {
                newDigList[index] = {
                  ...nObj,
                  approval_status: true,
                };
              }
            });
          }
          if (
            i?.approval_status &&
            i?.approval_status !== 'Completed' &&
            i?.approval_status !== 'Not Required'
            // i?.approval_status !== '' &&
            // i?.approval_status !== null &&
            // i?.approval_status !== undefined
          ) {
            state.ispendingApproval = true;
            state.aprGLen = state.aprGLen + 1;
          }
        });
        state.provisionalDiagnosisArr = newDigList;
      }
    },
    ['SOInsurance/InsSoView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOObj = data?.data;
        const {
          availed_sess,
          availed_amt,
          balance_amt,
          amtnew,
          pendingTotal,
          recPaid,
          isDiscInv,
          balance_sess,
          creditNoteQty,
        } = insSingleFooterCalc(data?.data);

        state.insPkgDetails = {
          availed_sess,
          availed_amt,
          balance_amt,
          amtnew,
          pendingTotal,
          recPaid,
          isDiscInv,
          balance_sess,
          creditNoteQty,
        };
      }
    },
  },
});

export const {
  setInsSOLoading,
  handleSOStaffList,
  handleInsSOSelectedItems,
  handleInsSOItemsWithDocs,
  handleInsSOReset,
  handleAprGLen,
  handleSOInsLogs,
  handleInsuranceProvisionalDiagnosis,
} = ServiceOrderInsuranceSlice.actions;

export default ServiceOrderInsuranceSlice.reducer;
