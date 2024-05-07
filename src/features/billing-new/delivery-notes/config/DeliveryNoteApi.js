import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const CreateDeliveryNote = createAsyncThunk('deliverynote/CreateDeliveryNote', async (body) => {
  let result = await apiInstance
    .post(`create-delivery-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetDeliveryNotes = createAsyncThunk('deliverynote/GetDeliveryNotes', async (body) => {
  let result = await AsyncInstance.post(`delivery-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const deliveryNoteExport = createAsyncThunk('deliverynote/deliveryNoteExport', async (body) => {
  let result = await AsyncInstance.post(`delivery-note-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleDeliveryNote = createAsyncThunk('deliverynote/GetSingleDeliveryNote', async (body) => {
  let result = await apiInstance
    .get(`draft-delivery-note/${body?.id}/${body?.apptId}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDraftDeliveryNotes = createAsyncThunk('deliverynote/UpdateDraftDeliveryNotes', async (body) => {
  let result = await apiInstance
    .post(`update-delivery-note/${body?.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveDraftDeliveryNotes = createAsyncThunk('deliverynote/ApproveDraftDeliveryNotes', async (body) => {
  let result = await apiInstance
    .post(`approve-delivery-note/${body?.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const dnAttendanceCertificate = createAsyncThunk('deliverynote/dnAttendanceCertificate', async (id) => {
  let result = await apiInstance
    .get(`dn-attendance-certificate/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteDeliveryNote = createAsyncThunk('deliverynote/DeleteDeliveryNote', async (id) => {
  let result = await apiInstance
    .get(`delete-delivery-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PrintDeliveryNote = createAsyncThunk('deliverynote/PrintDeliveryNote', async (id) => {
  let result = await apiInstance
    .get(`print-delivery-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleSOForDelivery = createAsyncThunk('deliverynote/GetSingleSOForDelivery', async (id) => {
  let result = await apiInstance
    .get(`approve-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetDeliveryFromAppt = createAsyncThunk('deliverynote/GetDeliveryFromAppt', async (body) => {
  let result = await apiInstance
    .get(`appointment-delivery-note/${body?.apptId}/${body?.serviceOrderId}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return { result, section: body?.section };
});
