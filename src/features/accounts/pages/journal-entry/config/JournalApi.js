import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';




// export const ConvertUsersToEmp = createAsyncThunk('dimentions/ConvertUsersToEmp', async (body) => {
//   let result = await apiInstance
//     .post('load-dimension-employee', body)
//     .then((response) => {
//       return response;
//     })
//     .catch((error) => {
//       return error.response;
//     });
//   return result;
// });