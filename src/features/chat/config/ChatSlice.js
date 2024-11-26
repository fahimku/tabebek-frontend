import { createSlice } from '@reduxjs/toolkit';
import { sample, } from 'lodash';import mockData from 'src/utils/mock-data';

const contacts = [...Array(20)].map((_, index) => ({
  id: mockData.id(index),
  name: mockData.name.fullName(index),
  username: mockData.name.fullName(index) && dotCase(mockData.name.fullName(index)),
  avatar: mockData.image.avatar(index),
  address: mockData.address.fullAddress(index),
  phone: mockData.phoneNumber(index),
  email: mockData.email(index),
  lastActivity: mockData.time(index),
  status: sample(['online', 'offline', 'away', 'busy']) || 'online',
  position: mockData.role(index)
}));
const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    contactsList:contacts,
  },
  reducers: {},
  extraReducers: {
    ['chat/GetContacts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.chatList = data?.data;
      }
    },    
  },
});

export const {} = chatSlice.actions;

export default chatSlice.reducer;
