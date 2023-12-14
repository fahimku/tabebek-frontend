import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ConsentFormsSlice = createSlice({
  name: 'consentforms',
  initialState: {
    activeConsentFormsList: [],
    archivedConsentFormsList: [],
    consentServices: [],
    singleConsentData: null,
    consentServiceJson: [
      {
        business_unit_id: '',
        services: [],
      },
    ],
    branchServicesList: [],
  },
  reducers: {
    handleConsentJson: (state, { payload }) => {
      if (payload.check === 'Add') {
        state.consentServiceJson = [
          ...state.consentServiceJson,
          {
            business_unit_id: null,
            services: [],
          },
        ];
      } else if (payload.check === 'chang_bu') {
        var arr = [...state.consentServiceJson];
        arr[payload.index].business_unit_id = payload.newValue;
      } else if (payload.check === 'Del') {
        var arr = [...state.consentServiceJson];
        const newArr = arr?.filter((_, index) => index !== payload.index);
        state.consentServiceJson = newArr;
      } else if (payload.check === 'reset') {
        state.singleConsentData = null;
        state.consentServiceJson = [
          {
            business_unit_id: '',
            services: [],
          },
        ];
      }
    },
    handleConsentServices: (state, { payload }) => {
      const serviceArr = state.consentServiceJson[payload.index]?.services;
      if (payload.check === 'Add') {
        const index = serviceArr?.findIndex((i) => i?.service_code === payload.newValue?.service_code);
        if (index === -1) {
          serviceArr?.push(payload.newValue);
        }
        state.consentServiceJson[payload.index].services = serviceArr;
      } else if (payload.check === 'Del') {
        const newArr = serviceArr?.filter((i) => i?.service_code !== payload.newValue?.service_code);
        state.consentServiceJson[payload.index].services = newArr;
      }
    },
    handleConsentActiveList: (state, { payload }) => {
      let newarr = state.activeConsentFormsList?.data?.filter((item) => item?.id !== payload);
      state.activeConsentFormsList.data = newarr;
    },
    handleConsentArchivedList: (state, { payload }) => {
      let newarr = state.archivedConsentFormsList?.data?.filter((item) => item?.id !== payload);
      state.archivedConsentFormsList.data = newarr;
    },
  },
  extraReducers: {
    ['consentforms/CreateConsentForm/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleConsentData = data?.data;
        toast.success(data?.message);
      }
    },
    ['consentforms/GetActiveConsentForms/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.activeConsentFormsList = data;
      }
    },
    ['consentforms/GetArchivedConsentForms/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.archivedConsentFormsList = data;
      }
    },
    ['consentforms/DeleteConsentForm/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['consentforms/RestoreConsentForm/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['consentforms/SingleConsentForm/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleConsentData = data?.data;
      }
    },
    ['consentforms/UpdateConsentForm/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['consentforms/BranchServices/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.branchServicesList = data;
      }
    },
    ['consentforms/AddUpdateConsentServices/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['consentforms/ViewConsentServices/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        var newData = [];
        data?.data?.map((item) => {
          newData.push({
            ...item,
            business_unit_id: {
              id: item?.business_unit_id,
              name: item?.name,
              status: true,
            },
          });
        });
        state.consentServiceJson = newData;
      }
    },
  },
});

export const { handleConsentJson, handleConsentServices, handleConsentActiveList, handleConsentArchivedList } =
  ConsentFormsSlice.actions;

export default ConsentFormsSlice.reducer;
