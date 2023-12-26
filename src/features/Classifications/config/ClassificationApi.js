import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetClassifications = createAsyncThunk('classification/GetClassifications', async () => {
  let result = await AsyncInstance.get(`inventory-classification`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// export const SingleClassification = createAsyncThunk('classification/SingleClassification', async () => {
//   let result = await AsyncInstance.get(`service-type`)
//     .then((response) => {
//       return response;
//     })
//     .catch((error) => {
//       return error.response;
//     });

//   return result;
// });

export const AddClassification = createAsyncThunk('classification/AddClassification', async (body) => {
  let result = await AsyncInstance.post(`add-inventory-classification`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateClassifications = createAsyncThunk('classification/UpdateClassifications', async (body) => {
  let result = await AsyncInstance.post(`update-inventory-classification/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteClassifications = createAsyncThunk('classification/DeleteClassifications', async (id) => {
  let result = await AsyncInstance.get(`delete-inventory-classification/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
