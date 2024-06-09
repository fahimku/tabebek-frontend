import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent, getNetAmount } from '../../../../../constants/helper';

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
      } else if (payload.check === 'quantity') {
        if (payload.newValue >= 0) {
          arr[payload.index].quantity = payload.newValue;

          let total = arr[payload.index].price;
          arr[payload.index].discount_amount =
            (Number(arr[payload.index].discount) / 100) * Number(total) * Number(payload.newValue);

          arr[payload.index].max_discount_amount =
            (Number(arr[payload.index].max_discount) / 100) * Number(total) * Number(payload.newValue);

          arr[payload.index].net_amount =
            Number(payload.newValue) * Number(total) - Number(arr[payload.index].discount_amount);

          arr?.map((item) => {
            latestPrice += item?.net_amount;
          });
          state.totalNetAmount = latestPrice;
        } else {
          arr[payload.index].quantity = 1;
        }
      } else if (payload.check === 'discount') {
        arr[payload.index].discount = payload.newValue;

        var newAmount = getDiscountAmount(payload.newValue, arr[payload.index].quantity, arr[payload.index].price);
        var newNet = getNetAmount(arr[payload.index].price, arr[payload.index].quantity, newAmount);

        arr[payload.index].discount_amount = newAmount;
        arr[payload.index].net_amount = newNet;

        arr?.map((item) => {
          latestPrice += item?.net_amount;
        });
        state.totalNetAmount = latestPrice;
        // arr[payload.index].net_amount = (total * payload.newValue) / 100;
      } else if (payload.check === 'amount') {
        arr[payload.index].discount_amount = payload.newValue;

        var newDiscount = getDiscountPercent(payload.newValue, arr[payload.index].quantity, arr[payload.index].price);
        arr[payload.index].discount = newDiscount;

        var newNet = getNetAmount(
          arr[payload.index].price,
          arr[payload.index].quantity,
          arr[payload.index].discount_amount
        );
        console.log(newDiscount, newNet);

        arr[payload.index].net_amount = newNet;
        arr?.map((item) => {
          latestPrice += item?.net_amount;
        });
        state.totalNetAmount = latestPrice;
        // arr[payload.index].net_amount = (total * payload.newValue) / 100;
      } else if (payload.check === 'total') {
        // let total = arr[payload.index].price;
        // arr[payload.index].discount_amount =
        //   (Number(arr[payload.index].discount) / 100) * Number(total);
        // arr[payload.index].net_amount =
        //   Number(payload.newValue) * Number(total) -
        //   Number(arr[payload.index].discount_amount);
        // arr?.map((item) => {
        //   latestPrice += item?.net_amount;
        // });
        // state.totalNetAmount = latestPrice;
      } else if (payload.check === 'update') {
        state.singlePackageServices = payload.item;
      } else if (payload.check === 'delete') {
        let filteredList = arr?.filter((item) => item.id !== payload.actionId);
        state.singlePackageServices = filteredList;
      } else if (payload.check === 'reset') {
        state.singlePackageServices = [];
        state.totalNetAmount = 0;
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
  },
  extraReducers: {
    ['packages/GetPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.packagesList = data;
      }
    },
    ['packages/AddPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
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

export const { handlePackageClone, handleSharedPackageStatus, handlePackageSingleServices } = PackagesSlice.actions;

export default PackagesSlice.reducer;
