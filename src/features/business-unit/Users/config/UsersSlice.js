import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent } from 'src/constants/helper';
import { SOCashItemsCalc } from 'src/features/billing-new/service-orders/cash-service-order/utills';
import { fNumber } from 'src/utils/formatNumber';
import { timeToMinutes } from 'src/utils/formatTime';

export const initSingleClinicRoster = {
  business_unit_id: null,
  business_unit_infromation: null,
  clinic_timing_id: null,
  clinic_timing_information: null,
  custom_roster: [],
  end_date: null,
  id: null,
  roster: [],
  start_date: null,
  user_id: null,
};
const stServiceObj = {
  id: '',
  service_type: null,
  srAndPkgList: [],
};

const UsersSlice = createSlice({
  name: 'users',
  initialState: {
    userRoomList: [],
    allusersList: [],
    userRolesList: [],
    allowedPayableAccountList: [],
    consultationChargeList: [],
    singleUserData: {},
    userDocs: [],
    businessUnitList: [],
    userSpecialitiesList: [],
    userSubSpecialitiesList: [],
    userClassificationList: [],
    userSubClassificationList: [],
    selectedBU: null,
    selectedUserSpecialities: [],
    selectedUserSubSpecialities: [],
    selectedUserClassification: [],
    selectedUserSubClassification: [],
    selectedRoleServices: [],
    selectedRolePackages: [],
    classificationServicesList: [],
    classificationPackagesList: [],
    checkedServicesList: [],
    checkedPackageServicesList: [],
    userPermissionsList: [],
    singleClinicalRole: [],
    selectedBusinessUnitClassificationList: [],
    selectedBusinessUnitSubClassificationList: [],
    userClinicalRoleList: [],
    servicePermissionsList: [],
    packagePermissionsList: [],
    quickSettingsList: [],
    RosterClinicTimingList: [],
    singleClinicRoster: initSingleClinicRoster,
    assistanceList: [],
    rosterList: [],
    singleRoster: [],
    userBusinessUnitList: [],
    isClone: null,
    selectedBusinessUnit: {},
    buSearch: '',
    userIncentivesList: [],
    roleShowForm: false,
    clinical_activity_log: [],
    user_info_activity_log: [],
    quick_setting_activity_log: [],
    roster_activity_log: [],
    userInfoOld: null,
    clinicalRoleOld: null,
    quickSettingOld: null,
    rosterOld: null,
    serviceTypeServicesList: [stServiceObj],
  },
  reducers: {
    handleSTServicesTable: (state, { payload }) => {
      if (payload?.check === 'ADD_ITEM') {
        state.serviceTypeServicesList = [...state.serviceTypeServicesList, stServiceObj];
      } else if (payload?.check === 'service_type') {
        state.serviceTypeServicesList[payload.index].service_type = payload?.value;
      } else if (payload?.check === 'ADD_SERVICE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        const sIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Service');
        if (sIndex > -1) {
          // arr[sIndex].quantity++;
        } else {
          var dString = timeToMinutes(payload?.newValue?.service_duration);
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            discount_type: payload?.newValue?.discount_type || '%',
            duration: dString,
            type: 'Service',
          });
        }
        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'ADD_PACKAGE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        const pIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Package');
        if (pIndex > -1) {
          // arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            var dString = timeToMinutes(si?.service_duration);
            serviceArr.push({
              ...si,
              actual_quantity: si?.quantity,
              appt_qty: 0,
              discount_type: si?.discount_type || '%',
              duration: dString,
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
        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_PRICE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].price = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DURATION') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].duration = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_QTY') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        var qtyValue = payload?.value > 0 ? Number(parseInt(payload?.value)) : 1;
        arr[payload?.itemIndex].quantity = qtyValue;

        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_TYPE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_AMOUNT') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_amount = payload?.value;
        const discPercent =
          Number(payload.value) / (Number(arr[payload.itemIndex]?.price) * Number(arr[payload.itemIndex]?.quantity));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.serviceTypeServicesList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'INNER_DISC_TYPE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_PRICE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].price = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DURATION') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].duration = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount = payload?.value;

        state.serviceTypeServicesList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC_AMOUNT') {
        var arr = [...state.serviceTypeServicesList[payload.index].srAndPkgList[payload?.pkgIndex].services];
        arr[payload.itemIndex].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(arr[payload.itemIndex]?.price || 0) * Number(arr[payload.itemIndex]?.quantity || 0));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.serviceTypeServicesList[payload.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'USER_CASH_CALC') {
        const arr = [...state.serviceTypeServicesList];
        arr?.map((secItem, index) => {
          const { newArr } = SOCashItemsCalc(secItem?.srAndPkgList, payload?.type);
          arr[index].srAndPkgList = newArr;
        });
        state.serviceTypeServicesList = arr;
      } else if (payload?.check === 'DELETE') {
        var arr = [...state.serviceTypeServicesList[payload?.index]?.srAndPkgList];
        var newArr = arr?.filter((_, index) => index !== payload?.itemIndex);

        state.serviceTypeServicesList[payload?.index].srAndPkgList = newArr;
      } else if (payload?.check === 'DELETE_ITEM') {
        state.serviceTypeServicesList = state.serviceTypeServicesList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'list') {
        state.serviceTypeServicesList = payload?.newList;
      }
    },
    storeUserInfoOld: (state, { payload }) => {
      state.userInfoOld = payload;
    },
    storeClinicalRoleOld: (state, { payload }) => {
      state.clinicalRoleOld = payload;
    },
    storeQuickSettingOld: (state, { payload }) => {
      state.quickSettingOld = payload;
    },
    storeRosterOld: (state, { payload }) => {
      state.rosterOld = payload;
    },
    handleClinicalActivityLogs: (state, { payload }) => {
      const arr = [...state.clinical_activity_log];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.clinical_activity_log = addOrReplace(arr, payload);
      } else {
        state.clinical_activity_log = [];
      }
    },
    handleUserInfoActivityLogs: (state, { payload }) => {
      const arr = [...state.user_info_activity_log];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj?.id), { ...newObj }];
        state.user_info_activity_log = addOrReplace(arr, payload);
      } else {
        state.user_info_activity_log = [];
      }
    },
    handleRosterActivityLogs: (state, { payload }) => {
      const arr = [...state.roster_activity_log];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.roster_activity_log = addOrReplace(arr, payload);
      } else {
        state.roster_activity_log = [];
      }
    },
    handleQuickSettingActivityLogs: (state, { payload }) => {
      const arr = [...state.quick_setting_activity_log];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.quick_setting_activity_log = addOrReplace(arr, payload);
      } else {
        state.quick_setting_activity_log = [];
      }
    },
    handleAllusersList: (state, { payload }) => {
      state.allusersList.data = payload;
    },
    handleRosterList: (state, { payload }) => {
      state.singleClinicRoster = payload;
    },
    handleSingleUser: (state, action) => {
      state.singleUserData = {};
    },
    handleUserImage: (state, { payload }) => {
      state.singleUserData[payload.type] = '';
      // console.log(state.singleUserData[payload.type]);
    },
    UserCloneStatus: (state, action) => {
      state.isClone = action.payload;
    },
    SetRoleShowForm: (state, { payload }) => {
      state.roleShowForm = payload;
    },
    handleClinicalRole: (state, { payload }) => {
      if (payload.check === 'roleBU') {
        state.selectedUserSpecialities = [];
        state.selectedUserSubSpecialities = [];
        state.selectedBU = payload.value;
        state.selectedRoleServices = [];
        state.selectedRolePackages = [];
      } else if (payload.check === 'usersp') {
        state.selectedUserSpecialities = payload.value;
        var arr1 = [];
        var arr2 = [];
        var arr3 = [];
        var rServicesArr = [...state.selectedRoleServices];
        payload.value?.map((item) => {
          item?.sub_specialities?.map((subItem) => {
            arr1.push(subItem);
          });
          arr2.push(item?.classification);
        });
        state.userSubSpecialitiesList = arr1;
        state.selectedUserSubSpecialities = arr1;
        state.userClassificationList = arr2;

        state.selectedRolePackages = state.selectedRolePackages.filter((pkg) => {
          return payload.value.some(
            (sp) => Number(sp?.classification?.parent_classifiction_id) === Number(pkg?.classification_id)
          );
        });

        state.selectedRoleServices = state.selectedRoleServices.filter((service) => {
          return payload.value.some(
            (sp) => Number(sp?.classification?.parent_classifiction_id) === Number(service?.classification_id)
          );
        });

        // payload.value?.map((i) => {
        //   // console.log(i, 'iii');
        //   var findSp = rServicesArr?.find((j) => Number(j?.classification_id) === Number(i?.classification_id));
        //   if (findSp) {
        //     console.log('123', findSp);
        //     arr3.push(findSp);
        //   }
        // });
        // state.selectedRoleServices = arr3;
        // state.selectedRolePackages = [];
      } else if (payload.check === 'usersubsp') {
        state.selectedUserSubSpecialities = payload.value;
      } else if (payload.check === 'userclassification') {
        state.selectedUserClassification = payload.value;
        var arr1 = [];
        payload.value?.map((item) => {
          item?.sub_classification?.map((subItem) => {
            arr1.push(subItem);
          });
        });
        state.userSubClassificationList = arr1;
      } else if (payload.check === 'usersubclassification') {
        state.selectedUserSubClassification = payload.value;
      } else if (payload.check === 'userspList') {
        state.userSpecialitiesList = payload.value;
      } else if (payload.check === 'usersubspList') {
        state.userSubSpecialitiesList = payload.value;
      } else if (payload.check === 'reset') {
        state.singleClinicalRole = [];
        state.userSpecialitiesList = [];
        state.selectedUserSpecialities = [];
        state.userSubSpecialitiesList = [];
        state.selectedUserSubSpecialities = [];
        state.userClassificationList = [];
        state.selectedRoleServices = [];
        state.selectedRolePackages = [];
      }
    },
    handleSelectedRoleServices: (state, { payload }) => {
      var arr = [...state.selectedRoleServices];
      if (payload.check === 'add') {
        arr.push({
          ...payload.selectedItem,
          id: '',
          service_id: payload.selectedItem?.id,
        });
        state.selectedRoleServices = arr;
      } else if (payload?.check === 'price') {
        arr[payload.index].price = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.disc, 1, payload.newValue);
        arr[payload.index].discount_amount = newDiscountAmt;
        arr[payload.index].net_amount = Number(payload.newValue) - (newDiscountAmt || 0);
        state.selectedRoleServices = arr;
      } else if (payload?.check === 'disc') {
        arr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, 1, payload.price);
        arr[payload.index].discount_amount = newDiscountAmt;
        arr[payload.index].net_amount = payload.price - (newDiscountAmt || 0);

        state.selectedRoleServices = arr;
      } else if (payload?.check === 'discAmt') {
        arr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, 1, payload.price);
        arr[payload.index].discount = newDiscount;
        arr[payload.index].net_amount = payload.price - (payload.newValue || 0);

        state.selectedRoleServices = arr;
      } else if (payload?.check === 'delete') {
        state.selectedRoleServices = arr.filter((_, i) => i !== payload.index);
      } else if (payload?.check === 'checkedList') {
        state.checkedServicesList = payload.newList;
      } else if (payload?.check === 'updateList') {
        state.selectedRoleServices = payload.newList;
      } else if (payload?.check === 'applyFilter') {
        var checkedArr = [...state.checkedServicesList];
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

              // if (payload.newPrice > 0) {
              //   if (payload.fieldType === '%') {
              //     var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, payload.newPrice);

              //     if (payload.discFieldValue <= maxDisc) {
              //       arr[index].price = payload.newPrice;
              //       arr[index].discount = payload.discFieldValue;
              //       arr[index].discount_amount = discAmtValue;
              //     }
              //   } else {
              //     var discValue = getDiscountPercent(payload.discFieldValue, 1, payload.newPrice);
              //     console.log(payload.newPrice, discValue, payload.discFieldValue);

              //     if (payload.discFieldValue <= item?.max_discount_amount) {
              //       arr[index].price = payload.newPrice;
              //       arr[index].discount = discValue;
              //       arr[index].discount_amount = payload.discFieldValue;
              //     }
              //   }
              // } else {
              //   if (payload.fieldType === '%') {
              //     var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, item?.price);

              //     if (payload.discFieldValue <= maxDisc) {
              //       arr[index].price = item?.price;
              //       arr[index].discount = payload.discFieldValue;
              //       arr[index].discount_amount = discAmtValue;
              //     }
              //   } else {
              //     var discValue = getDiscountPercent(payload.discFieldValue, 1, item?.price);

              //     if (payload.discFieldValue <= item?.max_discount_amount) {
              //       arr[index].price = item?.price;
              //       arr[index].discount = discValue;
              //       arr[index].discount_amount = payload.discFieldValue;
              //     }
              //   }
              // }
            }
          }
        });
        state.selectedRoleServices = arr;
      }
    },
    manageSpecialTimeArr: (state, { payload }) => {
      state.singleClinicRoster.custom_roster[payload.index][payload.name] = payload.data;
    },
    handleSelectedRolePackages: (state, { payload }) => {
      var arr = [...state.selectedRolePackages];
      const pkgIndex = arr?.findIndex((item) => item?.id === payload.pkgId);

      if (payload.check === 'add') {
        const newObj = { ...payload.selectedItem, quantity: 1 };
        arr.push(newObj);
        state.selectedRolePackages = arr;
      } else if (payload?.check === 'price') {
        var serviceArr = [...state.selectedRolePackages[pkgIndex].services];
        serviceArr[payload.index].price = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.disc, 1, payload.newValue);
        serviceArr[payload.index].discount_amount = newDiscountAmt;
        serviceArr[payload.index].net_amount =
          payload.newValue * serviceArr[payload.index].quantity - newDiscountAmt || 0;

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.selectedRolePackages[pkgIndex].price = pakNetAmt;
        state.selectedRolePackages[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'qty') {
        var arr = [...state.selectedRolePackages];
        var qtyValue = payload?.newValue > 0 ? Number(payload?.newValue) : 1;
        var newNet = 0;
        arr[payload?.index].services?.map((i) => {
          newNet += qtyValue * i.net_amount;
        });
        arr[payload?.index].quantity = qtyValue;
        arr[payload?.index].price = newNet;
        state.selectedRolePackages = arr;
      } else if (payload?.check === 'disc') {
        var serviceArr = [...state.selectedRolePackages[pkgIndex].services];
        serviceArr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, payload.quantity, payload.price);
        serviceArr[payload.index].discount_amount = newDiscountAmt;
        serviceArr[payload.index].net_amount = payload.quantity * payload.price - (newDiscountAmt || 0);
        // console.log(payload.price, newDiscountAmt);

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.selectedRolePackages[pkgIndex].price = pakNetAmt;
        state.selectedRolePackages[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discAmt') {
        var serviceArr = [...state.selectedRolePackages[pkgIndex].services];
        serviceArr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, payload.quantity, payload.price);
        serviceArr[payload.index].discount = newDiscount;
        serviceArr[payload.index].net_amount = payload.quantity * payload.price - (payload.newValue || 0);
        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.selectedRolePackages[pkgIndex].price = pakNetAmt;
        state.selectedRolePackages[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'updateList') {
        state.selectedRolePackages = payload.newList;
      } else if (payload?.check === 'delete') {
        state.selectedRolePackages = arr.filter((item) => item?.id !== payload.id);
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
    ResetPermissions: (state, { payload }) => {
      state.servicePermissionsList = payload;
    },
    HandleServicePermissions: (state, { payload }) => {
      if (payload.actionId) {
        const value = state.servicePermissionsList.filter((item, index) => index !== payload.classificationMode);
        state.servicePermissionsList = value;
      } else {
        if (payload.classificationMode !== null) {
          state.servicePermissionsList.map((item, index) => {
            if (index === payload.classificationMode) {
              state.servicePermissionsList[index] = payload;
            }
          });
        } else {
          state.servicePermissionsList = [...state.servicePermissionsList, payload];
        }
      }
    },
    HandlePackagePermissions: (state, { payload }) => {
      if (payload.length === 0) {
        state.packagePermissionsList = payload;
      }
      if (payload.actionId) {
        const value = state.packagePermissionsList.filter((item, index) => index !== payload.classificationMode);
        state.packagePermissionsList = value;
      } else {
        if (payload.classificationMode !== null) {
          state.packagePermissionsList.map((item, index) => {
            if (index === payload.classificationMode) {
              state.packagePermissionsList[index] = payload;
            }
          });
        } else {
          state.packagePermissionsList = [...state.packagePermissionsList, payload];
        }
      }
    },
    HandleClinicalRoster: (state, action) => {
      // console.log('action ==', action);
      if (action.payload.name) {
        const { value, name } = action.payload;
        state.singleClinicRoster[name] = value;
      } else {
        state.singleClinicRoster = action.payload;
      }
    },
    HandleClinicalRosterArr: (state, action) => {
      const { value, name, selectedItem } = action.payload;
      const newState = state.singleClinicRoster.roster.map((obj, index) => {
        if (obj?.day === selectedItem.day) {
          return {
            ...obj,
            [name]: value,
          };
        }
        return obj;
      });
      state.singleClinicRoster.roster = newState;
    },

    // Israil added
    addRosterBreak: (state, { payload: { data, index } }) => {
      state.singleClinicRoster.roster[index].break_time =
        state.singleClinicRoster.roster[index].break_time.length === 0
          ? [data]
          : [...state.singleClinicRoster.roster[index].break_time, data];
    },

    removeRosterAllBreak: (state, { payload }) => {
      let hasBrks = false;
      let newArr = state.singleClinicRoster.roster.map((obj) => {
        if (payload.day === obj.day) {
          if (!hasBrks && obj.break_time.length > 0) {
            hasBrks = true;
          }
          obj.break_time = [];
          return obj;
        }
        return obj;
      });
      if (hasBrks) {
        state.singleClinicRoster.roster = newArr;
        toast.warn('Your breaks were removed due to changes in shift times');
      }
    },

    removeRosterBreak: (state, { payload }) => {
      let newArr = state.singleClinicRoster.roster.map((obj) => {
        if (payload.day === obj.day) {
          obj.break_time = obj.break_time.filter((_, i) => payload.index !== i);
          return obj;
        }
        return obj;
      });

      state.singleClinicRoster.roster = newArr;
    },
    removeRosterSpecialDay: (state, { payload }) => {
      const newArr = state.singleClinicRoster.custom_roster.filter((_, i) => payload !== i);
      state.singleClinicRoster.custom_roster = newArr;
    },
    addRosterSpecialBreak: (state, { payload }) => {
      let newArr = state.singleClinicRoster.custom_roster.map((obj, i) => {
        if (payload.index === i) {
          obj.break_time.push(payload.break_time);
          return obj;
        }
        return obj;
      });

      state.singleClinicRoster.custom_roster = newArr;
    },
    removeRosterSpecialBreak: (state, { payload }) => {
      let newArr = state.singleClinicRoster.custom_roster.map((obj, i) => {
        if (payload.index === i) {
          obj.break_time = obj.break_time.filter((_, i) => payload.i !== i);
          return obj;
        }
        return obj;
      });

      state.singleClinicRoster.custom_roster = newArr;
    },

    HandleClinicalCustomRosterArr: (state, action) => {
      const { value, name, selectedItem } = action.payload;
      const newState = state.singleClinicRoster.custom_roster.map((obj, index) => {
        if (
          obj?.roster_date === selectedItem.roster_date &&
          obj?.start_time === selectedItem.start_time &&
          obj?.end_time === selectedItem.end_time
        ) {
          return {
            ...obj,
            [name]: value,
          };
        }
        return obj;
      });
      state.singleClinicRoster.custom_roster = newState;
    },

    handleSelectedBU: (state, { payload }) => {
      if (payload.check === 'search') {
        state.buSearch = payload.value;
      }
      if (payload.check === 'select') {
        state.selectedBusinessUnit = payload.value;
      }
    },
  },
  extraReducers: {
    ['users/GetAllUsers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.allusersList = data;
      }
    },
    ['users/GetUserRoles/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userRolesList = data?.data;
      }
    },
    ['users/GetAllowedPayableAccount/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.allowedPayableAccountList = data?.data;
      }
    },
    ['users/GetConsultationCharge/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.consultationChargeList = data?.data;
      }
    },
    ['users/GetSingleUser/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleUserData = data?.data;
      }
    },
    ['users/AddUser/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleUserData = data;
        toast.success(data.message);
      }
    },
    ['users/UpdateUser/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/DeleteUser/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/UserImage/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/UserStampImage/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/UserSignatureImage/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/GetUserDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userDocs = data;
      }
    },
    ['users/GetBusinessUnit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitList = data?.data;
      }
    },
    ['users/GetSpecSubspeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userSpecialitiesList = data?.data;
      }
    },
    ['users/GetClassificationServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.map((item) => {
          const selectedIndex = state.selectedRoleServices?.findIndex((i) => i?.service_id === item.id);
          arr.push({
            ...item,
            status: selectedIndex <= -1 ? false : true,
            service_id: item?.id,
          });
        });
        state.classificationServicesList = arr;
      }
    },
    ['users/GetClassificationPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.map((item) => {
          const selectedIndex = state.selectedRolePackages?.findIndex((i) => i?.id === item.id);
          arr.push({
            ...item,
            status: selectedIndex <= -1 ? false : true,
            quantity: 1,
          });
        });
        state.classificationPackagesList = arr;
      }
    },
    ['users/GetSelectedBusinessUnitSubSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userSubSpecialitiesList = data?.data;
      }
    },
    ['users/GetUserPermissions/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userPermissionsList = data?.data;
      }
    },
    ['users/GetUserRoom/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.userRoomList = data?.data;
      }
    },
    ['users/BusinessUnitChildWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userRoomList = data?.data;
      }
    },
    ['users/GetSelectedBusinessUnitClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedBusinessUnitClassificationList = data?.data;
      }
    },
    ['users/GetSelectedBusinessUnitSubClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedBusinessUnitSubClassificationList = data?.data;
      }
    },
    ['users/GetUserClinicalRole/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userClinicalRoleList = data;
      }
    },
    ['users/GetSingleClinicalRole/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arr1 = [];
        var arr2 = [];
        data?.data?.service_permission?.map((i) => {
          arr1.push({
            ...i,
            // defaultDisc: i?.discount || i?.service_information?.discount,
            classification_id: i?.parent_classification_id,
          });
        });
        data?.data?.package_permission?.map((i) => {
          arr2.push({
            ...i,
            services: i?.services?.map((j) => {
              return { ...j, defaultDisc: j?.discount || j?.service_information?.discount };
            }),
            classification_id: i?.parent_classification_id,
          });
        });
        state.singleClinicalRole = {
          ...data?.data,
          service_permission: arr1,
          package_permission: arr2,
        };
      }
    },
    ['users/AddUserClinicalRole/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['users/UpdateUserClinicalRole/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['users/DeleteUserClinicalRole/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['users/GetSevicePermissions/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.servicePermissionsList = data?.data;
      }
    },
    ['users/GetPackagePermissions/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.packagePermissionsList = data?.data;
      }
    },
    ['users/GetQuickSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.quickSettingsList = data?.data;
      }
    },
    ['users/AddUpdateQuickSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['users/GetRosterClinicTiming/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.RosterClinicTimingList = data?.data;
      }
    },
    ['users/GetSingleClinicRoster/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleClinicRoster = data?.data;
      }
    },
    ['users/GetAssistance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.assistanceList = data?.data;
      }
    },
    ['users/AddAssistance/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['users/GetRosters/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.rosterList = data?.data;
      }
    },
    ['users/DeleteRoster/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/SingleViewRoster/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleRoster = data?.data;
      }
    },
    ['users/UpdateRoster/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.singleClinicRoster.custom_roster = []
        toast.success(data.message);
      }
    },
    ['users/GetUserBusinessUnit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userBusinessUnitList = data?.data;
      }
    },
    ['users/GetUserIncentives/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.userIncentivesList = data?.data;
      }
    },
    ['users/UpdateUserIncentives/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/RemoveUserImage/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  handleSTServicesTable,
  SetRoleShowForm,
  handleClinicalRole,
  handleSelectedBU,
  UserCloneStatus,
  HandleServicePermissions,
  HandlePackagePermissions,
  ResetPermissions,
  storeQuickSettingOld,
  HandleClinicalRoster,
  HandleClinicalRosterArr,
  handleSingleUser,
  handleUserImage,
  handleSelectedRoleServices,
  handleSelectedRolePackages,
  handleRosterList,
  handleClinicalActivityLogs,
  storeUserInfoOld,
  storeClinicalRoleOld,
  handleQuickSettingActivityLogs,
  handleRosterActivityLogs,
  storeRosterOld,
  handleUserInfoActivityLogs,
  handleAllusersList,
  addRosterBreak,
  removeRosterAllBreak,
  removeRosterBreak,
  removeRosterSpecialDay,
  addRosterSpecialBreak,
  removeRosterSpecialBreak,
  HandleClinicalCustomRosterArr,
  manageSpecialTimeArr,
} = UsersSlice.actions;

export default UsersSlice.reducer;

// var serviceArr = [...state.selectedRolePackages[pkgIndex].services];
// serviceArr[payload.index].quantity = payload.newValue;
// var newDiscountAmt = getDiscountAmount(payload?.disc, payload.newValue, payload.price);
// serviceArr[payload.index].discount_amount = newDiscountAmt;
// serviceArr[payload.index].net_amount = payload.newValue * payload.price - (newDiscountAmt || 0);

// state.selectedRolePackages[pkgIndex].services = serviceArr;
