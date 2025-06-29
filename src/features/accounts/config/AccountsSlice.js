import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const AccountsSlice = createSlice({
  name: 'accounts',
  initialState: {
    levelList: [],
    categoryList: [],
    categoryTreeList: [],
    accountsList: [],
    accountsTreeList: [],
    parantAccountsList: [],
    accountTypeList: [],
    accountNo: null,
    addChildAccount: {},
    costCenterTreeList: [],
    costCenterList: [],
    singleCostCenter: {},
    businessUnitsList: [],
    accountSettingsTypes: [],
    chartAccountsDropdown: [],
    AccTagsList: [],
    AccSingleTag: null,
  },
  reducers: {
    handleChartOfAccountTree: (state, { payload }) => {
      // const newArr = [...state.accountsTreeList];
      // if (payload.check === 'switch') {
      //   newArr[payload.index].accept_payments = payload.value;
      // }
      // state.accountsTreeList = newArr;
    },
    handleAccountLevelList: (state, { payload }) => {
      const newArr = state.levelList?.filter((item) => {
        if (payload === '') {
          return item;
        } else if (item.level_number?.toString()?.toLowerCase().includes(payload?.toLowerCase())) {
          return item;
        } else if (item.level?.toLowerCase().includes(payload?.toLowerCase())) {
          return item;
        } else if (item.arabic_level?.toLowerCase().includes(payload?.toLowerCase())) {
          return item;
        } else if (item.length?.toString()?.toLowerCase().includes(payload?.toLowerCase())) {
          return item;
        }
      });
      state.levelList = newArr;
    },
    handleLevelList: (state, { payload }) => {
      const { check, item } = payload;

      if (check === 'add') {
        state.levelList = [...state.levelList, item];
      } else if (check === 'update') {
        let arr = [...state.levelList];
        arr.map((value, index) => {
          if (value?.id === item.id) {
            arr[index] = item;
          }
          state.levelList = arr;
        });
      } else if (check === 'delete') {
        let arr = [...state.levelList];

        const indexToRemove = arr.findIndex((element) => element.id === item.id);

        if (indexToRemove !== -1) {
          arr.splice(indexToRemove, 1);
          state.levelList = arr;
        }
      } else {
        var arr = state.levelList?.filter((item) => item?.id !== payload.id);
        state.levelList = arr === undefined ? [] : arr;
      }
    },
    handleTagList: (state, { payload }) => {
      const { check, item } = payload;

      if (check === 'add') {
        state.AccTagsList = [...state.AccTagsList, item];
        state.AccSingleTag = null;
      } else if (check === 'update') {
        let arr = [...state.AccTagsList];
        arr.map((value, index) => {
          if (value?.id === item.id) {
            arr[index] = item;
          }
          state.AccTagsList = arr;
        });
        state.AccSingleTag = null;
      } else if (check === 'delete') {
        let arr = [...state.AccTagsList];

        const indexToRemove = arr.findIndex((element) => element.id === item.id);

        if (indexToRemove !== -1) {
          arr.splice(indexToRemove, 1);
          state.AccTagsList = arr;
        }
      } else if (check === 'reset') {
        state.AccSingleTag = null;
      } else {
        var arr = state.AccTagsList?.filter((item) => item?.id !== payload.id);
        state.AccTagsList = arr === undefined ? [] : arr;
      }
    },
    handleAccountCategoryList: (state, { payload }) => {
      const { check, item } = payload;
      if (check === 'delete') {
        let arr = [...state.categoryList];
        const index = arr.findIndex((e) => e.id === item);
        if (index !== -1) {
          arr.splice(index, 1);
          state.categoryList = arr;
        }
      } else if (check === 'add') {
        state.categoryList = [...state.categoryList, item];
      } else if (check === 'update') {
        let arr = [...state.categoryList];
        arr.map((value, index) => {
          if (value.id === item.id) {
            arr[index] = item;
          }
          state.categoryList = arr;
        });
      } else {
        var arr = state.categoryList.filter((item) => {
          state.categoryList = arr === undefined ? [] : arr;
        });
      }
    },
    handleChartOffAccountsList: (state, { payload }) => {
      const { check, item } = payload;
      if (check === 'delete') {
        let arr = [...state.accountsList];
        const index = arr.findIndex((e) => e.id === item);
        if (index !== -1) {
          arr.splice(index, 1);
          state.accountsList = arr;
        }
      } else if (check === 'add') {
        state.accountsList = [...state.accountsList, item];
      } else if (check === 'update') {
        let arr = [...state.accountsList];
        arr.map((value, index) => {
          if (value.id === item.id) {
            arr[index] = item;
          }
          state.accountsList = arr;
        });
      } else if (check === 'account') {
        let _account_no;
        if (item?.account_id === '') {
          let count = state.accountsList.filter((acc) => acc.account_id === null).length;
          _account_no = count + 1;
        } else {
          let prefix = item?.account_code;
          let count = state.accountsList.filter((acc) => acc.account_id === item?.id).length;

          let counts = count + 1;
          _account_no = `${prefix}${counts.toString().padStart(item?.level_length, '0')}`;
        }

        state.accountNo = _account_no;
      } else if (check === 'child') {
        let _account_no;

        let prefix = item?.account_code;
        // let count = item?.level_length;
        let count = state.accountsList.map((acc) => acc.account_id === item?.account_id).length;
        let counts = count + 1;
        _account_no = `${prefix}${counts.toString().padStart(item?.level_length, '0')}`;

        state.accountNo = _account_no;
      }
    },
    handleCategoryParentList: (state, { payload }) => {
      if (payload?.check === 'filterParent') {
        var newArr = state.categoryList?.filter((item) => item?.id !== payload?.id);
        state.categoryList = newArr;
      } else {
        state.categoryList = [];
      }
    },
  },
  extraReducers: {
    /*{Accounts Levels}*/
    ['accounts/GetAllLevels/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.levelList = data?.data;
      }
    },
    ['accounts/AddLevel/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/UpdateLevel/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/ViewSingleLevel/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singlePackage = data;
      }
    },
    ['accounts/DeleteLevel/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    /*{Accounts Categories}*/
    ['accounts/GetAllCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // var newArr = [...data?.data];
        // newArr.unshift({
        //   id: 0,
        //   parent_category_id: '',
        //   account_category: 'Parent Type',
        //   arabic_account_category: '',
        // });
        state.categoryList = data?.data;
      }
    },
    ['accounts/AddCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/UpdateCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/GetAccountTypesTree/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.categoryTreeList = data?.data;
      }
    },
    ['accounts/ViewSingleCategory/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singlePackage = data;
      }
    },
    ['accounts/DeleteCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    /*{Accounts}*/
    ['accounts/GetAllAccountForSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newArr = [...data?.data];
        newArr.unshift({
          id: 0,
          account_id: '',
          account_type_id: '',
          account_code: '',
          level: '',
          english_name: 'Parent Account',
          arabic_name: '',
          description: '',
          accept_payments: '',
          enable_status: '',
          opening_balance: '',
          balance_type: '',
        });
        state.accountsList = newArr;
      }
    },
    ['accounts/GetAllAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsList = data?.data;
      }
    },
    ['accounts/GetAllAccountsTree/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsTreeList = data?.data;
        // state.accountsTreeListCopy = data?.data;
      }
    },
    ['accounts/AddAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/UpdatePaymentStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/GetAccountById/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.addChildAccount = data?.data;
        state.accountTypeList = data?.data?.account_type;
        // toast.success(data.message);
      }
    },
    ['accounts/UpdateAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/GetParantAccounts/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.parantAccountsList = data?.data;
      }
    },
    ['accounts/GetAccountTypes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.accountTypeList = data?.data;
      }
    },
    ['accounts/ViewSingleCategory/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singlePackage = data;
      }
    },

    /*{CostCenter}*/
    ['accounts/GetAllCostCenterForSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newArr = [...data?.data];
        newArr.unshift({
          id: 0,
          cost_center_number: '',
          cost_center_name: '-Parent-',
          cost_center_other_name: '',
          business_units: [],
        });
        state.costCenterList = newArr;
      }
    },
    ['accounts/GetAllCostCenterTree/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.costCenterTreeList = data?.data;
        // state.costCenterTreeListCopy = data?.data;
      }
    },
    ['accounts/ViewSingleForEdit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCostCenter = data?.data;
      }
    },
    ['accounts/GetAddChildDetails/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitsList = data?.data;
      }
    },
    ['accounts/AddCostCenter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ['accounts/UpdateCostCenter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/GetParantAccounts/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.parantAccountsList = data?.data;
      }
    },
    ['accounts/GetAccountTypes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.accountTypeList = data?.data;
      }
    },
    ['accounts/ViewSingleCategory/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singlePackage = data;
      }
    },
    ['accounts/DeleteCostCenter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['accounts/getAccountSettingType/fulfilled']: (
      state,
      {
        payload: {
          data: { message, data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        // toast.success(message);
        state.accountSettingsTypes = data;
      }
    },

    ['accounts/getChartAccountsDropdown/fulfilled']: (
      state,
      {
        payload: {
          data: { message, data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        // toast.success(message);
        state.chartAccountsDropdown = data;
      }
    },
    ['accounts/addUpdateAccountSetting/fulfilled']: (
      state,
      {
        payload: {
          data: { message, data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        toast.success(message);
      }
    },
    ['accounts/GetAccTags/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.AccTagsList = data?.data;
      }
    },
    ['accounts/AddTag/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['accounts/UpdateTag/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['accounts/ViewSingleTag/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.AccSingleTag = data?.data;
      }
    },
    ['accounts/DeleteSingleTag/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['accounts/AccountTypeDnd/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['accounts/ChartOfAccountDnd/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleChartOfAccountTree,
  handleAccountLevelList,
  handleLevelList,
  handleTagList,
  handleAccountCategoryList,
  handleChartOffAccountsList,
  handleCategoryParentList,
} = AccountsSlice.actions;

export default AccountsSlice.reducer;
