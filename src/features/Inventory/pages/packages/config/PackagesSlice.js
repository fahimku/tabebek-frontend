import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent, getGrossAmount, getNetAmount } from '../../../../../constants/helper';

const PackagesSlice = createSlice({
  name: 'packages',
  initialState: {
    isPackageClone: null,
    serviceClassificationList: [],
    serviceSubClassificationList: [],
    businessUnitTaxList: [],
    packagesList: [],
    singlePackage: [],
    sharedOtherBusinessUnitList: [],
    sharedPackagesList: [],
    singleSharePackage: [],
    sharedPackageTableList: [],
    sharedClassficationList: [],
    sharedSubClassficationList: [],
    singlePackageServices: [],
    totalNetAmount: null,
    SubClasifWiseServicesList: [],
  },
  reducers: {
    handlePackageClone: (state, action) => {
      state.isPackageClone = action.payload;
    },
    handlePackageSingleServices: (state, { payload }) => {
      let arr = [...state.singlePackageServices];
      let latestPrice = null;
      if (payload.check === 'add') {
        const index = arr.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          arr.push({
            ...payload.item,
            quantity: 1,
            discount_type: '%',
          });
        } else {
          arr[index].quantity++;
          let total = arr[index].price;
          arr[index].discount_amount =
            (Number(arr[index].discount) / 100) * Number(total) * Number(arr[index].quantity);

          arr[index].net_amount = Number(arr[index].quantity) * Number(total) - Number(arr[index].discount_amount);
        }

        arr?.map((item) => {
          latestPrice += item?.net_amount;
        });
        state.totalNetAmount = latestPrice;
        state.singlePackageServices = arr;
      } else if (payload.check === 'price') {
        arr[payload.index].price = payload.newValue;
      } else if (payload.check === 'quantity') {
        arr[payload.index].quantity = payload.newValue;
      } else if (payload.check === 'discType') {
        arr[payload.index].discount_type = payload.newValue;
      } else if (payload.check === 'discount') {
        arr[payload.index].discount = payload.newValue;
      } else if (payload.check === 'amount') {
        arr[payload.index].discount_amount = payload.newValue;
      } else if (payload.check === 'calc') {
        let arr = [...state.singlePackageServices];
        var totalNet = 0;
        arr?.map((i, index) => {
          var iPrice = parseFloat(i?.price || 0);
          var iQty = parseFloat(i?.quantity || 0);
          var iDisc = parseFloat(i?.discount || 0);
          var iMaxDisc = parseFloat(i?.max_discount || 0);
          var iDiscAmt = parseFloat(i?.discount_amount || 0);
          var sGrossAmt = getGrossAmount(iQty, iPrice);
          const discAmt = sGrossAmt * (Number(iDisc) / 100);
          const maxDiscAmt = sGrossAmt * (Number(iMaxDisc) / 100);
          var sDiscAmt = payload?.discAmt ? iDiscAmt : parseFloat(discAmt?.toFixed(2));
          var sNetAmt = sGrossAmt - sDiscAmt;
          totalNet += sNetAmt;

          if (payload?.discAmt) {
            const discPercent = Number(iDiscAmt) / (iPrice * iQty);
            arr[index].discount = parseFloat((discPercent * 100).toFixed(2));
          }

          arr[index].discount_amount = sDiscAmt;
          arr[index].max_discount_amount = maxDiscAmt;
          arr[index].net_amount = sNetAmt;
        });
        state.singlePackageServices = arr;
        state.totalNetAmount = totalNet;
      } else if (payload.check === 'update') {
        state.singlePackageServices = payload.item;
      } else if (payload.check === 'delete') {
        let filteredList = arr?.filter((item) => item.id !== payload.actionId);
        state.singlePackageServices = filteredList;
      } else if (payload.check === 'reset') {
        state.singlePackageServices = [];
        state.totalNetAmount = 0;
      } else if (payload.check === 'invPrice') {
        state.singlePackageServices = payload.data;
      }
      // else if (payload.check === "netAmountTotal") {
      //   state.singlePackageServices = [];
      // }
    },
    handleSharedPackageStatus: (state, action) => {
      if (action.payload !== null) {
        state.sharedPackageTableList?.data?.map((item, index) => {
          if (item.id === action.payload?.item?.id) {
            state.sharedPackageTableList.data[index].status = action.payload.value;
          }
        });
      } else {
        state.sharedPackageTableList = [];
      }
    },
    handleSinglePackage: (state, action) => {
      state.singlePackage = null;
      state.singlePackageServices = [];
    },
  },
  extraReducers: {
    ['packages/GetPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.packagesList = data;
      }
    },
    ['packages/AddPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePackage = data?.data;
        toast.success(data.message);
      }
    },
    ['packages/UpdatePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['packages/ViewSinglePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePackage = data?.data;
        state.totalNetAmount = data?.data?.price;
      }
    },
    ['packages/DeletePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['packages/ExportInventoryPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['packages/RestorePackageSoftDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);

        state.packagesList.active_package = state.packagesList.active_package + 1;
        state.packagesList.archived_package = state.packagesList.archived_package - 1;
      }
    },
    ['packages/SubClassificationWiseServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SubClasifWiseServicesList = data?.data;
      }
    },
    ['packages/AssignPackageToBranch/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['packages/AssignPackageToConsent/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // shared packages slices
    ['packages/SearchSharedPackages/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.sharedPackagesList = data;
      }
    },
    ['packages/GetSharedPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedPackagesList = data;
      }
    },
    ['packages/AddSharedPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/UpdateSharedPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/DeleteSharedPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/DeleteMultiplePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/RestoreMultiplePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/assignMultipleInventoryPackages/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/ImportInventoryPackages/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['packages/AssignInsuranceCreditorPackages/fulfilled']: (_, { payload: { data, success } }) => {
      if (success) {
        toast.success(data?.message);
      }
    },
    ['packages/ViewSingleSharedPackage/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singleSharePackage = data;
      }
    },
    ['packages/RestoreSharedPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedPackagesList = data;
      }
    },
    ['packages/SharedPackageTable/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedPackageTableList = data;
      }
    },
    ['packages/SharedBUClassification/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.sharedClassficationList = data;
      }
    },
    ['packages/SharedBUSubClassification/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.sharedSubClassficationList = data;
      }
    },
  },
});

export const { handlePackageClone, handleSharedPackageStatus, handlePackageSingleServices, handleSinglePackage } =
  PackagesSlice.actions;

export default PackagesSlice.reducer;
