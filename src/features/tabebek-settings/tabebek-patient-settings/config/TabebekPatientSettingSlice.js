import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const userObj = {
  user_id: null,
  user_password: '',
  user_expiry_date: null,
};
const pcObj = {
  id: '',
  patientObj: null,
  selectedUserList: [userObj],
};

const TabebekPatientSettingSlice = createSlice({
  name: 'patientSettingSlice',
  initialState: {
    buUsersList: [],
    patientCredentialsList: [pcObj],
  },
  reducers: {
    handlePCUsersTable: (state, { payload }) => {
      if (payload?.check === 'ADD_ITEM') {
        state.patientCredentialsList = [...state.patientCredentialsList, pcObj];
      } else if (payload?.check === 'patient_obj') {
        state.patientCredentialsList[payload.index].patientObj = payload?.value;
      } else if (payload?.check === 'ADD_USER_ROW') {
        var arr = [...state.patientCredentialsList[payload?.index]?.selectedUserList];
        arr.push(userObj);
        console.log('arr', arr);
        state.patientCredentialsList[payload?.index].selectedUserList = arr;
      } else if (payload?.check === 'USER_ID') {
        var arr = [...state.patientCredentialsList[payload?.index]?.selectedUserList];
        arr[payload?.itemIndex].user_id = payload?.value;

        state.patientCredentialsList[payload?.index].selectedUserList = arr;
      } else if (payload?.check === 'USER_PASSWORD') {
        var arr = [...state.patientCredentialsList[payload?.index]?.selectedUserList];
        arr[payload?.itemIndex].user_password = payload?.value;

        state.patientCredentialsList[payload?.index].selectedUserList = arr;
      } else if (payload?.check === 'USER_EXPIRY_DATE') {
        var arr = [...state.patientCredentialsList[payload?.index]?.selectedUserList];
        arr[payload?.itemIndex].user_expiry_date = payload?.value;

        state.patientCredentialsList[payload?.index].selectedUserList = arr;
      } else if (payload?.check === 'DELETE') {
        var arr = [...state.patientCredentialsList[payload?.index]?.selectedUserList];
        var newArr = arr?.filter((_, index) => index !== payload?.itemIndex);

        state.patientCredentialsList[payload?.index].selectedUserList = newArr;
      } else if (payload?.check === 'DELETE_ITEM') {
        state.patientCredentialsList = state.patientCredentialsList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'list') {
        state.patientCredentialsList = payload?.newList;
      }
    },
  },
  extraReducers: {
    ['patientSettingSlice/GetBUUsers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buUsersList = data?.data || [];
      }
    },
  },
});

export const { handlePCUsersTable } = TabebekPatientSettingSlice.actions;

export default TabebekPatientSettingSlice.reducer;
