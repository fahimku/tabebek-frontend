import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

// const contacts = [...Array(20)].map((_, index) => ({
//   id: mockData.id(index),
//   name: mockData.name.fullName(index),
//   username: mockData.name.fullName(index) && dotCase(mockData.name.fullName(index)),
//   avatar: mockData.image.avatar(index),
//   address: mockData.address.fullAddress(index),
//   phone: mockData.phoneNumber(index),
//   email: mockData.email(index),
//   lastActivity: mockData.time(index),
//   status: sample(['online', 'offline', 'away', 'busy']) || 'online',
//   position: mockData.role(index),
// }));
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
