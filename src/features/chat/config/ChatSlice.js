import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const mockData = [];
const ChatSlice = createSlice({
  name: 'classification',
  initialState: {
    chatList: [],
  },
  reducers: {},
  extraReducers: {
    ['classification/GetClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.chatList = data?.data;
      }
    },    
  },
});

export const {} = ChatSlice.actions;

export default ChatSlice.reducer;
