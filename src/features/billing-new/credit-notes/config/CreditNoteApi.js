import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetCreditNoteInvData = createAsyncThunk('creditNote/GetCreditNoteInvData', async (id) => {
  let result = await apiInstance
    .get(`/invoice-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
