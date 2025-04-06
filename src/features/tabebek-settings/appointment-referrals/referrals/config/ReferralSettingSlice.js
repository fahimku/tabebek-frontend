import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';

const ReferralSettingSlice = createSlice({
  name: 'referralSetting',
  initialState: {
    referralSettingsList: [],
    singleReferralItem: null,
    activityLogs: [],
    SearchReferralData: [],
    allGlobalServices: [],
    allGlobalPackages: [],
    addReferral: false,
    selectedServices: [],
    selectedpackages: [],
    serviceSelectedPackages: [],
    editData: [],
  },
  reducers: {
    handlereferralApptActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    handleEditData: (state, { payload }) => {
      state.editData = payload?.newValue;
    },
    handleAddUpdateReferral: (state, { payload }) => {
      state.addReferral = payload;
      state.selectedServices = [];
      state.selectedpackages = [];
      state.editData = [];
    },
    handleAddServices: (state, { payload }) => {
      let arr = [...state.selectedServices];
      const item = arr[payload?.index];
      if (payload?.check === 'ADD_SERVICES') {
        const getNetBeforeVat = (gross, discountType, discount, discountAmount) => {
          if (discountType === '%') {
            return discount === 0 || discountAmount === 0 ? gross : getFixedAmount((gross * discount) / 100);
          }
          return getFixedAmount(gross - discountAmount);
        };
        const servicesWithAttributes = payload?.services?.map((service) => {
          const quantity = service?.quantity || 1;
          const gross = getGrossAmount(service?.price || 0, quantity);
          const discountType = service?.discount_type || '%';
          const discount = service?.discount || 0;
          const discountAmount = service?.discount_amount || 0;
          const taxPercentage = service?.tax_information?.precentage || 15;

          const netBeforeVat = getNetBeforeVat(gross, discountType, discount, discountAmount);
          const vat = getFixedAmount((netBeforeVat * taxPercentage) / 100);
          const net = getFixedAmount(netBeforeVat);

          return {
            ...service,
            quantity,
            gross_amount: fNumber(gross) || 0,
            vat_amount: fNumber(vat) || 0,
            net_amount: fNumber(net),
          };
        });

        arr = arr.concat(servicesWithAttributes);
      } else if (payload?.check === 'ADD_PRICE') {
        var net_before_vat = 0;

        item.price = payload?.newValue;

        var gross_amount = Number(getGrossAmount(+payload?.newValue, 1));
        net_before_vat =
          item?.discount_type === '%'
            ? item.discount === 0 || item?.discount_amount === 0
              ? gross_amount
              : getFixedAmount((+gross_amount * +item.discount || 1) / 100)
            : getFixedAmount(+gross_amount - +item.discount_amount || 0);
        // item.vat_amount = getFixedAmount((net_before_vat * item.tax_information?.precentage) / 100);
        item.net_amount = getFixedAmount(+net_before_vat);
        console.log(typeof gross_amount);
      } else if (payload?.check === 'DISC_TYPE') {
        item.discount_type = payload?.newValue;
      } else if (payload?.check === 'DISC_AMT') {
        console.log({ item });
        var gross_amount = Number(getGrossAmount(+item?.price, 1));
        if (item?.discount_type === 'AMT') {
          if (+payload?.newValue > +item?.gross_amount) {
            item.discount_amount = getFixedAmount(gross_amount);
            item.discount = (+gross_amount / +gross_amount) * 100;
            net_before_vat = getFixedAmount(gross_amount - +item.discount_amount);
            // item.vat_amount = getFixedAmount((net_before_vat * item.tax_information?.precentage) / 100);
            item.net_amount = getFixedAmount(+net_before_vat);
          } else {
            item.discount_amount = getFixedAmount(+payload?.newValue);
            item.discount = (+payload?.newValue / +gross_amount) * 100;
            net_before_vat = getFixedAmount(gross_amount - item.discount_amount);
            // item.vat_amount = getFixedAmount((net_before_vat * item.tax_information?.precentage) / 100);
            item.net_amount = getFixedAmount(net_before_vat);
          }
        } else if (item?.discount_type === '%') {
          if (payload?.newValue > 100) {
            item.discount = 100;
            item.discount_amount = +gross_amount;
            net_before_vat = getFixedAmount(+gross_amount - (+gross_amount * +item.discount) / 100);
            // item.vat_amount = getFixedAmount((net_before_vat * item.tax_information?.precentage) / 100);
            item.net_amount = getFixedAmount(+net_before_vat);
          } else {
            item.discount = getFixedAmount(+payload?.newValue);
            item.discount_amount = (+gross_amount * +item?.discount) / 100;
            net_before_vat = getFixedAmount(+gross_amount - (+gross_amount * +item.discount) / 100);
            // item.vat_amount = getFixedAmount((net_before_vat * item.tax_information?.precentage) / 100);
            console.log({ net_before_vat, gross_amount });
            item.net_amount = getFixedAmount(+net_before_vat);
          }
        }
      } else if (payload?.check === 'DELETE') {
        arr = arr.filter((o) => o.id !== payload?.newValue.id);
      }
      state.selectedServices = arr;
    },
    handleAddpackages: (state, { payload }) => {
      let pkg = [...state.selectedpackages];
      let arr = pkg[payload?.rowIndex]?.services?.map((service) => ({
        ...service,
        package_service_id: pkg[payload?.rowIndex]?.id,
      }));
      var net_before_vat = 0;

      if (payload?.check === 'ADD_PRICE') {
        const item = arr[payload?.index];
        item.price = payload?.newValue;
        item.gross_amount = getGrossAmount(+payload?.newValue, +item.quantity);
        // Validate discount does not exceed gross_amount
        if (item.discount_amount > item.gross_amount) {
          // Cap discount to 100% and zero out amounts
          item.discount_amount = item.gross_amount;
          item.discount = 100;
          item.net_before_vat = 0;
          item.net_amount = 0;
        } else {
          // Calculate net amounts normally if discount is valid
          if (item?.discount_type === '%') {
            const discountAmount = (item.gross_amount * (item.discount || 0)) / 100;
            item.net_amount = getFixedAmount(item.gross_amount - discountAmount);
            item.net_before_vat = item.net_amount; // Adjust if VAT logic exists
          } else {
            item.discount = (+payload?.newValue / +item.gross_amount) * 100;
            item.net_amount = getFixedAmount(item.gross_amount - (item.discount_amount || 0));
            item.net_before_vat = item.net_amount; // Adjust if VAT logic exists
          }
        }

        // Update package totals
        pkg[payload?.rowIndex].price = arr.reduce((total, service) => total + service?.net_amount, 0);
        pkg[payload?.rowIndex].services = arr;
        state.selectedpackages = pkg;
      } else if (payload?.check === 'DISC_TYPE') {
        const item = arr[payload?.index];
        item.discount_type = payload?.newValue;
        pkg[payload?.rowIndex].price = arr.reduce((total, service) => total + service?.net_amount, 0);
        pkg[payload?.rowIndex].services = arr;
      } else if (payload?.check === 'DISC_AMT') {
        const item = arr[payload?.index];
        if (item?.discount_type === 'AMT') {
          item.gross_amount = getGrossAmount(+item?.price, +item.quantity);
          if (payload?.newValue > item?.gross_amount) {
            item.discount_amount = getFixedAmount(+item?.gross_amount);
            item.discount = 100;
            net_before_vat = getFixedAmount(item.gross_amount - item.discount_amount);
            // item.vat_amount = getFixedAmount(net_before_vat);
            item.net_amount = getFixedAmount(net_before_vat);
          } else {
            item.discount_amount = getFixedAmount(+payload?.newValue);
            item.discount = (+payload?.newValue / +item.gross_amount) * 100;
            net_before_vat = getFixedAmount(item.gross_amount - item.discount_amount);
            // item.vat_amount = getFixedAmount(net_before_vat);
            item.net_amount = getFixedAmount(net_before_vat);
          }
        } else if (item?.discount_type === '%') {
          item.gross_amount = getGrossAmount(+item?.price, +item.quantity);
          if (+payload?.newValue > 100) {
            item.discount = getFixedAmount(100);
            item.discount_amount = item.gross_amount;
            net_before_vat = getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100);
            // item.vat_amount = getFixedAmount(net_before_vat);
            item.net_amount = getFixedAmount(net_before_vat);
          } else {
            item.discount = getFixedAmount(+payload?.newValue);
            item.discount_amount = (item.gross_amount * +payload?.newValue) / 100;
            net_before_vat = getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100);
            // item.vat_amount = getFixedAmount(net_before_vat);
            item.net_amount = getFixedAmount(net_before_vat);
          }
        }
        pkg[payload?.rowIndex].price = arr.reduce((total, service) => total + service?.net_amount, 0);
        pkg[payload?.rowIndex].services = arr;
      } else if (payload?.check === 'DELETE') {
        pkg = pkg.filter((o) => o.id !== payload?.newValue.id);
      }

      state.selectedpackages = pkg;
    },
  },
  extraReducers: {
    ['referralSetting/AddReferralSetting/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['referralSetting/GetReferralSettings/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.referralSettingsList = data?.data;
      }
    },
    ['referralSetting/UpdateReferralSetting/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['referralSetting/ViewReferralSettings/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleReferralItem = data?.data;
        state.selectedServices = data?.data?.services;
        state.selectedpackages = data?.data?.packages;
      }
    },
    ['referralSetting/DeleteReferralSetting/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['referralSetting/GetAllServices/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allGlobalServices = data?.data;
      }
    },
    ['referralSetting/GetAllPackages/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allGlobalPackages = data?.data;
      }
    },
    ['referralSetting/AddPackage/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        let arr = [...state.selectedpackages];
        let services = [...state.serviceSelectedPackages];
        arr = arr.concat(data?.data);
        services = services.concat(data?.data?.services);
        state.selectedpackages = arr;
      }
    },
    ['referralSetting/SearchReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.SearchReferralData = data?.data;
      }
    },
  },
});

export const {
  handlereferralApptActivityLogs,
  handleAddUpdateReferral,
  handleAddServices,
  handleAddpackages,
  handleEditData,
} = ReferralSettingSlice.actions;
export default ReferralSettingSlice.reducer;
