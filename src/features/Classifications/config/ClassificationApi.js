import { createAsyncThunk } from '@reduxjs/toolkit';
// import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetClassifications = createAsyncThunk('classification/GetClassifications', async () => {
  let result = await apiInstance
    .get(`inventory-classification`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// export const SingleClassification = createAsyncThunk('classification/SingleClassification', async () => {
//   let result = await apiInstance.get(`service-type`)
//     .then((response) => {
//       return response;
//     })
//     .catch((error) => {
//       return error.response;
//     });

//   return result;
// });

export const ImportClassification = createAsyncThunk('classification/ImportInventoryClassification', async (body) => {
  let result = await apiInstance
    .post(`import-inventory-classification`, { classificaiton: body })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const AddClassification = createAsyncThunk('classification/AddClassification', async (body) => {
  let result = await apiInstance
    .post(`add-inventory-classification`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateClassifications = createAsyncThunk(
  'classification/UpdateClassifications',
  async ({ id, ...rest }) => {
    return await apiInstance
      .post(`update-inventory-classification/${id}`, rest)
      .then((response) => response)
      .catch((error) => error.response);
  }
);

export const DeleteClassifications = createAsyncThunk('classification/DeleteClassifications', async (id) => {
  let result = await apiInstance
    .get(`delete-inventory-classification/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
