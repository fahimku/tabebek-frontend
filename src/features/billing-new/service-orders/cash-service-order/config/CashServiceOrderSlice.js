import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashMultipleFooterCalc } from '../cash-so-multi-detail';
import { SOCashItemsCalc } from '../utills';

const cashMultiStaffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
  srAndPkgList: [],
};

const CashServiceOrderSlice = createSlice({
  name: 'cashSO',
  initialState: {
    soLoading: false,
    singleServiceOrderObj: null,
    cashMultiStaffList: [cashMultiStaffObj],
    cashPkgDetails: {
      availed_sess: 0,
      availed_amt: 0,
      balance_amt: 0,
      amtnew: 0,
      pendingTotal: 0,
      recPaid: 0,
      invAvailedSess: 0,
    },
    footerTotalObj: {
      quantity: 0,
      gross_amount: 0,
      discount_amount: 0,
      before_vat: 0,
      vat: 0,
      citizen_vat_exemption: 0,
      net_amount: 0,
    },
    branchSOProductList: [],
    branchSingleSOProduct: null,
  },
  reducers: {
    setSOLoading: (state, { payload }) => {
      state.soLoading = payload;
    },
    EmptyLogs: (state, { payload }) => {
      var obj = { ...state.singleServiceOrderObj };
      obj.service_order_log = [];
      state.singleServiceOrderObj = obj;
    },
    handleCashMultiStaffServices: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.cashMultiStaffList[payload?.index].staff_id = payload?.staff_id || null;
        state.cashMultiStaffList[payload?.index].staff_type = payload?.staff_type || null;
        state.cashMultiStaffList[payload?.index].spList = payload?.list || [];
        state.cashMultiStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.cashMultiStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.cashMultiStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.cashMultiStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'STAFF_TYPE') {
        state.cashMultiStaffList[payload?.index].staff_type = payload?.staff_type || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.cashMultiStaffList = [...state.cashMultiStaffList, cashMultiStaffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.cashMultiStaffList = state.cashMultiStaffList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'ADD_SERVICE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        const sIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Service');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            discount_type: payload?.newValue?.discount_type || '%',
            type: 'Service',
          });
        }
        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'ADD_PACKAGE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        const pIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Package');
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
              // max_discount: si?.discount,
              // max_discount_amount: si?.discount_amount,
            });
          });
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
          });
        }
        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'ADD_PRODUCT') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        const sIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Product');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          var findOne = payload?.newValue?.unit_types?.find((j) => j?.unit_type === payload?.newValue?.unit_type);
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            unit_type: findOne,
            price: findOne?.price,
            discount_type: payload?.newValue?.discount_type || '%',
            type: 'Product',
          });
        }
        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_PRICE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].price = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_UNIT_TYPE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].unit_type = payload?.value;
        arr[payload?.itemIndex].price = payload?.value?.price;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_QTY') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        var qtyValue = payload?.value > 0 ? Number(parseInt(payload?.value)) : 1;
        arr[payload?.itemIndex].quantity = qtyValue;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_TYPE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_AMOUNT') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_amount = payload?.value;
        const discPercent =
          Number(payload.value) / (Number(arr[payload.itemIndex]?.price) * Number(arr[payload.itemIndex]?.quantity));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'INNER_DISC_TYPE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC_AMOUNT') {
        var arr = [...state.cashMultiStaffList[payload.index].srAndPkgList[payload?.pkgIndex].services];
        arr[payload.itemIndex].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(arr[payload.itemIndex]?.price || 0) * Number(arr[payload.itemIndex]?.quantity || 0));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.cashMultiStaffList[payload.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'CASH_MULTI_CALC') {
        const arr = [...state.cashMultiStaffList];
        var combinObj = {
          quantity: 0,
          gross_amount: 0,
          discount_amount: 0,
          before_vat: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
        };
        arr?.map((secItem, index) => {
          const { newArr, footerObj } = SOCashItemsCalc(secItem?.srAndPkgList, payload?.type);
          combinObj = {
            quantity: combinObj?.quantity + footerObj?.quantity,
            gross_amount: combinObj?.gross_amount + footerObj?.gross_amount,
            discount_amount: combinObj?.discount_amount + footerObj?.discount_amount,
            before_vat: combinObj?.before_vat + footerObj?.before_vat,
            vat: combinObj?.vat + footerObj?.vat,
            citizen_vat_exemption:
              payload?.type !== 'ID' ? 0 : combinObj?.citizen_vat_exemption + footerObj?.citizen_vat_exemption,
            net_amount: combinObj?.net_amount + footerObj?.net_amount,
          };

          arr[index].srAndPkgList = newArr;
        });
        state.footerTotalObj = combinObj;
        state.cashMultiStaffList = arr;
      } else if (payload?.check === 'DELETE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        var newArr = arr?.filter((_, index) => index !== payload?.itemIndex);

        state.cashMultiStaffList[payload?.index].srAndPkgList = newArr;
      } else if (payload?.check === 'EMPTY_INDEXED_ARR') {
        state.cashMultiStaffList[payload?.index].srAndPkgList = [];
      } else if (payload?.check === 'REPLACE_ARR') {
        state.cashMultiStaffList = payload?.value;
        state.footerTotalObj = payload?.fValue;
      } else if (payload?.check === 'EMPTY') {
        state.footerTotalObj = {
          quantity: 0,
          gross_amount: 0,
          discount_amount: 0,
          before_vat: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
        };
        state.cashMultiStaffList = [cashMultiStaffObj];
      }
    },
    handleCashSOReset: (state, _) => {
      state.singleServiceOrderObj = null;
      state.cashMultiStaffList = [cashMultiStaffObj];
      state.footerTotalObj = {
        quantity: 0,
        gross_amount: 0,
        discount_amount: 0,
        before_vat: 0,
        vat: 0,
        citizen_vat_exemption: 0,
        net_amount: 0,
      };
    },
  },

  extraReducers: {
    ['cashso/SoItemMoveBulk/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/GetSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const newObj = data?.data;
        if (state.singleServiceOrderObj?.status === 'Amend') {
          state.singleServiceOrderObj = {
            ...newObj,
            status: 'Amend',
          };
        } else {
          state.singleServiceOrderObj = newObj;
        }
      }
    },
    ['cashso/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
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
        } = cashMultipleFooterCalc(data?.data);

        state.cashPkgDetails = {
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
    ['cashso/UpdateCashServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = null;
        toast.success(data.message);
      }
    },
    ['cashso/SOApprovedPrint/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['cashso/CreateCashServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/GetRefrralServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
      }
    },
    ['cashso/AmendCashServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/BranchSOInvestigation/fulfilled']: (_, { payload: { data, status } }) => {
      // if (status === 200) {
      //   toast.success(data.message);
      // }
    },
    ['cashso/GetBranchSOProducts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchSOProductList = data?.data;
      }
    },
    ['cashso/GetBranchSingleSOProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchSingleSOProduct = data?.data;
      }
    },
    ['cashso/GetBranchProductCategories/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
      }
    },
    ['cashso/GetBranchProductUnitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
      }
    },
  },
});

export const { EmptyLogs, setSOLoading, handleCashMultiStaffServices, handleCashSOReset } =
  CashServiceOrderSlice.actions;

export default CashServiceOrderSlice.reducer;
