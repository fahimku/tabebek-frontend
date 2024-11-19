import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getGrossAmount } from '../../../../../constants/helper';

const OffersSlice = createSlice({
  name: 'offers',
  initialState: {
    isOfferClone: null,
    serviceClassificationList: [],
    serviceSubClassificationList: [],
    businessUnitTaxList: [],
    offersList: [],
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
      state.isOfferClone = action.payload;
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
    ['offers/GetPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.offersList = data;
      }
    },
    ['offers/AddPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePackage = data?.data;
        toast.success(data.message);
      }
    },
    ['offers/UpdatePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['offers/ViewSinglePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePackage = data?.data;
        state.totalNetAmount = data?.data?.price;
      }
    },
    ['offers/DeletePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['offers/ExportInventoryPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['offers/RestorePackageSoftDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);

        state.offersList.active_package = state.offersList.active_package + 1;
        state.offersList.archived_package = state.offersList.archived_package - 1;
      }
    },
    ['offers/SubClassificationWiseServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SubClasifWiseServicesList = data?.data;
      }
    },
    ['offers/AssignPackageToBranch/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['offers/AssignPackageToConsent/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // shared offers slices
    ['offers/SearchSharedPackages/fulfilled']: (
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
    ['offers/GetSharedPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedPackagesList = data;
      }
    },
    ['offers/AddSharedPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/UpdateSharedPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/DeleteSharedPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/DeleteMultiplePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/RestoreMultiplePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/assignMultipleInventoryPackages/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/ImportInventoryPackages/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['offers/AssignInsuranceCreditorPackages/fulfilled']: (_, { payload: { data, success } }) => {
      if (success) {
        toast.success(data?.message);
      }
    },
    ['offers/ViewSingleSharedPackage/fulfilled']: (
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
    ['offers/RestoreSharedPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedPackagesList = data;
      }
    },
    ['offers/SharedPackageTable/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedPackageTableList = data;
      }
    },
    ['offers/SharedBUClassification/fulfilled']: (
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
    ['offers/SharedBUSubClassification/fulfilled']: (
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
  OffersSlice.actions;

export default OffersSlice.reducer;
