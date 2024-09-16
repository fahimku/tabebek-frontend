import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent } from 'src/constants/helper';

const CreditSlice = createSlice({
  name: 'credit',
  initialState: {
    searchCustomerList: [],
    tpaList: [],
    businessUnitList: [],

    viewSingleCustomer: {},

    creditActiveServicesList: [],
    creditArchivedServicesList: [],
    creditActivePackagesList: [],
    creditArchivedPackagesList: [],
    creditCompaniesList: [],
    viewSingleCredit: {},
    creditFilters: {
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    singlePayerObject: null,
  },
  reducers: {
    handleCreditFilters: (state, action) => {
      state.creditFilters[action.payload.check] = action.payload.value;
    },
    handleResetFilters: (state) => {
      state.creditFilters = {
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleSingleCreditObject: (state, action) => {
      state.singlePayerObject = action.payload;
    },
    GetSingleCustomer: (state, action) => {
      state.viewSingleCustomer = action.payload;
    },
    handleViewSingleInsurance: (state, { payload }) => {
      state.viewSingleCredit = payload;
    },
    // HandleChangeInsuranceActiveServicesOfPackages: (state, { payload }) => {
    //   let active = [...state.creditActivePackagesList];
    //   active[payload.index][payload.check] = payload.value;
    //   state.creditActivePackagesList = active;
    // },

    handlePackageAction: (state, { payload }) => {
      if (payload.check === 'Active') {
        const newArr = [...state.creditActivePackagesList];

        if (payload.index >= 0 && payload.index < newArr.length) {
          const addItem = newArr[payload.index];
          newArr.splice(payload.index, 1);

          state.creditActivePackagesList = newArr;
          state.creditArchivedPackagesList = [...(state.creditArchivedPackagesList || []), addItem];
        }
      } else {
        const newArr = [...state.creditArchivedPackagesList];

        if (payload.index >= 0 && payload.index < newArr.length) {
          const addItem = newArr[payload.index];
          newArr.splice(payload.index, 1);

          state.creditArchivedPackagesList = newArr;
          state.creditActivePackagesList = [...(state.creditActivePackagesList || []), addItem];
        }
      }
    },
    HandleChangeInsuranceActiveServicesOfPackages: (state, { payload }) => {
      var arr = [...state.creditActivePackagesList];
      const pkgIndex = arr?.findIndex((item) => item?.id === payload.pkgId);

      if (payload.check === 'add') {
        const newObj = { ...payload.selectedItem, quantity: 1 };

        newObj.services =
          newObj?.services &&
          newObj?.services.length > 0 &&
          newObj.services.map((item) => {
            return { ...item, discount_type: item?.discount_type || '%' };
          });
        arr.push(newObj);
        state.creditActivePackagesList = arr;
      } else if (payload?.check === 'price') {
        var serviceArr = [...state.creditActivePackagesList[pkgIndex].services];

        serviceArr[payload.index].price = payload.newValue;

        var newDiscountAmt = getDiscountAmount(payload?.disc, 1, payload.newValue);

        serviceArr[payload.index].discount_amount = newDiscountAmt;
        serviceArr[payload.index].net_amount =
          payload.newValue * serviceArr[payload.index].quantity - newDiscountAmt || 0;

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.creditActivePackagesList[pkgIndex].price = pakNetAmt;
        state.creditActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'qty') {
        var serviceArr = [...state.creditActivePackagesList[pkgIndex].services];
        var qtyValue = payload?.newValue > 0 ? Number(payload?.newValue) : 1;

        serviceArr[payload.index].quantity = qtyValue;

        let total = serviceArr[payload.index].price;

        // serviceArr[payload.index].discount_amount =
        //   (Number(serviceArr[payload.index].discount) / 100) * Number(total) * Number(qtyValue);

        // serviceArr[payload.index].max_discount_amount =
        //   (Number(serviceArr[payload.index].max_discount) / 100) * Number(total) * Number(qtyValue);

        serviceArr[payload.index].net_amount =
          Number(qtyValue) * Number(total) - Number(serviceArr[payload.index].discount_amount);

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.creditActivePackagesList[pkgIndex].price = pakNetAmt;

        state.creditActivePackagesList = arr;
      } else if (payload?.check === 'discountType') {
        let serviceArr = [...state.creditActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].discount_type = payload.newValue;

        state.creditActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'disc') {
        var serviceArr = [...state.creditActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, payload.quantity, payload.price);
        serviceArr[payload.index].discount_amount = newDiscountAmt;
        serviceArr[payload.index].net_amount = payload.quantity * payload.price - (newDiscountAmt || 0);
        // console.log(payload.price, newDiscountAmt);

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.creditActivePackagesList[pkgIndex].price = pakNetAmt;
        state.creditActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discAmt') {
        var serviceArr = [...state.creditActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, payload.quantity, payload.price);
        serviceArr[payload.index].discount = newDiscount;
        serviceArr[payload.index].net_amount = payload.quantity * payload.price - (payload.newValue || 0);
        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.creditActivePackagesList[pkgIndex].price = pakNetAmt;
        state.creditActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'updateList') {
        state.creditActivePackagesList = payload.newList;
      } else if (payload?.check === 'delete') {
        state.creditActivePackagesList = arr.filter((item) => item?.id !== payload.id);
      } else if (payload?.check === 'checkedList') {
        state.checkedPackageServicesList = payload.newList;
      } else if (payload?.check === 'applyPkgFilter') {
        var checkedArr = [...state.checkedPackageServicesList];
        checkedArr?.map((item) => {
          var maxDisc = item?.max_discount || item?.service_information?.max_discount;
          var index = arr.findIndex((i) => i?.id === item?.id);
          if (index !== -1) {
            if (payload.fieldType === '%') {
              var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= maxDisc) {
                arr[index].net_amount = item?.price - (discAmtValue || 0);
                arr[index].discount = payload.discFieldValue;
                arr[index].discount_amount = discAmtValue;
              }
            } else {
              var discValue = getDiscountPercent(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= item?.max_discount_amount) {
                arr[index].net_amount = item?.price - payload.discFieldValue;
                arr[index].discount = discValue;
                arr[index].discount_amount = payload.discFieldValue;
              }
            }
          }
        });
        state.selectedRoleServices = arr;
      }
    },

    handlePayersSelectedServices: (state, { payload }) => {
      var arr = [...state.creditActiveServicesList];
      if (payload.check === 'add') {
        arr.push({
          ...payload.selectedItem,
          discount_type: '%',
          service_id: payload.selectedItem?.id,
        });
        state.creditActiveServicesList = arr;
      } else if (payload?.check === 'price') {
        arr[payload.index].price = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.disc, 1, payload.newValue);
        arr[payload.index].discount_amount = newDiscountAmt;
        arr[payload.index].net_amount = Number(payload.newValue) - (newDiscountAmt || 0);
        state.creditActiveServicesList = arr;
      } else if (payload?.check === 'disc') {
        arr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, 1, payload.price);
        arr[payload.index].discount_amount = newDiscountAmt;
        arr[payload.index].net_amount = payload.price - (newDiscountAmt || 0);

        state.creditActiveServicesList = arr;
      } else if (payload?.check === 'discAmt') {
        arr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, 1, payload.price);
        arr[payload.index].discount = newDiscount;
        arr[payload.index].net_amount = payload.price - (payload.newValue || 0);

        state.creditActiveServicesList = arr;
      } else if (payload?.check === 'discType') {
        arr[payload.index].discount_type = payload?.newValue;
        state.creditActiveServicesList = arr;
      } else if (payload?.check === 'delete') {
        const newItem = arr[payload.index];
        newItem.status = 'Archived';
        state.creditArchivedServicesList.push(newItem);
        state.creditActiveServicesList = arr.filter((_, i) => {
          return i !== payload.index;
        });
      } else if (payload?.check === 'restore') {
        const arr = [...state.creditArchivedServicesList];
        const newItem = arr[payload.index];
        newItem.status = 'Active';
        state.creditActiveServicesList.push(newItem);
        state.creditArchivedServicesList = arr.filter((_, i) => {
          return i !== payload.index;
        });
      } else if (payload?.check === 'checkedList') {
        state.creditActiveServicesList = payload.newList;
      } else if (payload?.check === 'updateList') {
        state.creditActiveServicesList = payload.newList;
      } else if (payload?.check === 'applyFilter') {
        var checkedArr = [...state.creditActiveServicesList];
        checkedArr?.map((item) => {
          var maxDisc = item?.max_discount || item?.service_information?.max_discount;
          var index = arr.findIndex((i) => i?.id === item?.id);
          if (index !== -1) {
            if (payload.fieldType === '%') {
              var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= maxDisc) {
                arr[index].net_amount = item?.price - (discAmtValue || 0);
                arr[index].discount = payload.discFieldValue;
                arr[index].discount_amount = discAmtValue;
              }
            } else {
              var discValue = getDiscountPercent(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= item?.max_discount_amount) {
                arr[index].net_amount = item?.price - payload.discFieldValue;
                arr[index].discount = discValue;
                arr[index].discount_amount = payload.discFieldValue;
              }
            }
          }
        });
        state.creditActiveServicesList = arr;
      } else {
        arr[payload.index][payload.check] = payload.newValue;
        state.creditActiveServicesList = arr;
      }
    },
    HandleInsuranceActivePackagesList: (state, { payload }) => {
      let active = [...state.creditActivePackagesList];

      if (payload.check === 'add') {
        const index = active.findIndex((item) => item.id === payload.item.id);

        if (index === -1) {
          active.push(payload.item);
        } else {
          // active[index].quantity++;
          active[index].quantity;
          // toast.warn('The package With code :- ' + active[index].code + ' is already added.');
        }
        state.creditActivePackagesList = active;
      } else if (payload.check === 'delete') {
        let filteredList = active?.filter((item) => item.id !== payload.actionId);
        active?.map((item) => {
          if (item.id === payload.actionId) {
            state.creditArchivedPackagesList.push(item);
          }
        });
        state.creditActivePackagesList = filteredList;
      } else {
        // console.log('approval_status', approval_status)
        active[payload.index][payload.check] = payload.newValue;
        state.creditActivePackagesList = active;
      }
    },
    HandleInsuranceActiveServicesList: (state, { payload }) => {
      let active = [...state.creditActiveServicesList];
      if (payload.check === 'add') {
        const index = active.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          active.push(payload.item);
        } else {
          active[index].quantity++;
        }
        state.creditActiveServicesList = active;
      } else if (payload.check === 'other_code') {
        active[payload.index].other_code = payload.newValue;
      } else if (payload.check === 'price') {
        active[payload.index].price = payload.newValue;
      } else if (payload.check === 'discount') {
        active[payload.index].discount = payload.newValue;
      } else if (payload.check === 'total') {
        active[payload.index].net_amount = payload.newValue;
      } else if (payload.check === 'discount_amount') {
        active[payload.index].discount_amount = payload.newValue;
      } else if (payload.check === 'delete') {
        let filteredList = active?.filter((item) => item.id !== payload.actionId);
        active?.map((item) => {
          if (item.id === payload.actionId) {
            state.creditArchivedServicesList.push(item);
          }
        });
        state.creditActiveServicesList = filteredList;
      }
    },
    HandleInsuranceArchivedServicesList: (state, { payload }) => {
      if (payload.check === 'restore') {
        state.creditActiveServicesList = [...state.creditActiveServicesList, payload.selectedItem];
        let newArchived = state.creditArchivedServicesList.filter((item) => item.id !== payload.selectedItem.id);
        state.creditArchivedServicesList = newArchived;
      }
    },
  },
  extraReducers: {
    // israil gulzar added

    ['credit/GetInsuranceCompany/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    // --------------
    ['credit/AssignInsuranceCreditorServices/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['credit/GetCreditCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditCompaniesList = data;
      }
    },
    ['credit/GetSearchCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchCustomerList = data?.data;
      }
    },
    ['credit/GetTpa/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tpaList = data?.data;
      }
    },
    ['credit/AddCreditCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.viewSingleCredit = data;
        toast.success(data?.message);
      }
    },
    ['credit/UpdateCreditCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    // insurance company services slices

    ['credit/GetInsuranceActiveServices/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        const archivedS = [];
        const activeS = data.filter((value) => {
          if (value.status === 'Active') {
            return value;
          } else {
            archivedS.push(value);
          }
        });

        state.creditActiveServicesList = activeS;
        state.creditArchivedServicesList = archivedS;
      }
    },

    ['credit/AddUpdateInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['credit/AssignCreditCreditorPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ['credit/InsuranceCreditorPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const active = [];
        const archived = data.data.filter((v) => {
          if (v.status !== 'Archived') {
            active.push(v);
          } else {
            return v;
          }
        });

        state.creditArchivedPackagesList = archived;
        state.creditActivePackagesList = active;
      }
    },
  },
});

export const {
  GetSingleCustomer,
  HandleInsuranceActiveServicesList,
  HandleInsuranceArchivedServicesList,
  handlePackageAction,
  handleViewSingleInsurance,
  handleCreditFilters,
  handleResetFilters,
  HandleInsuranceActivePackagesList,
  HandleChangeInsuranceActiveServicesOfPackages,
  handlePayersSelectedServices,

  handleSingleCreditObject,
} = CreditSlice.actions;

export default CreditSlice.reducer;
