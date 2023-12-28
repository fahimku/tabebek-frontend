import { createAsyncThunk } from '@reduxjs/toolkit';
// import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetSpecialities = createAsyncThunk('specialities/getSpecialities', async () => {
  let result = await apiInstance
    .get(`inventory-speciality`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const AddSpeciality = createAsyncThunk('specialities/addSpeciality', async (body) => {
  let result = await apiInstance
    .post(`add-inventory-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateSpeciality = createAsyncThunk('specialities/UpdateSpeciality', async ({ id, ...rest }) => {
  return await apiInstance
    .post(`update-inventory-speciality/${id}`, rest)
    .then((response) => response)
    .catch((error) => error.response);
});

export const DeleteSpecialities = createAsyncThunk('specialities/DeleteSpeciality', async (id) => {
  let result = await apiInstance
    .get(`delete-inventory-speciality/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ImportSpecialities = createAsyncThunk('specialities/ImportInventorySpeciality', async (body) => {
  let result = await apiInstance
    .post(`import-inventory-speciality`, { specialty: body })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
