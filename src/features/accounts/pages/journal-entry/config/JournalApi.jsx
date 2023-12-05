import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetAccountBySearch = createAsyncThunk('journal/GetAccountBySearch', async (body) => {
  let result = await AsyncInstance.get(`search-chart-account?search=${body.search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetPartyBySearch = createAsyncThunk('journal/GetPartyBySearch', async (body) => {
  let result = await AsyncInstance.get(`search-party/${body.party}?search=`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetDimantionBySearch = createAsyncThunk('journal/GetDimantionBySearch', async (body) => {
  let result = await AsyncInstance.get(`search-dimension/${body.party}/${body.search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const AddJournal = createAsyncThunk('journal/AddJournal', async (body) => {
  let result = await apiInstance
    .post('add-journal-entry', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const GetAllJournals = createAsyncThunk('journal/GetAllJournals', async (body) => {
  let result = await apiInstance
    .post(`journal-entry?`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetSingleJournal = createAsyncThunk('journal/GetSingleJournal', async (body) => {
  var urlType = `view-journal-entry/${body.id}`;
  let result = await apiInstance
    .get(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
}); 

export const UpdateJournal = createAsyncThunk('journal/UpdateJournal', async (body) => {
 
  var urlType = `update-journal-entry/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
}); 
export const ApproveJournal = createAsyncThunk('journal/ApproveJournal', async (body) => {
  let result = await apiInstance
    .post('approve-journal-entry', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const JournalDelete = createAsyncThunk('journal/JournalDelete', async (body) => {
  let result = await apiInstance
    .post('delete-journal-entry', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
