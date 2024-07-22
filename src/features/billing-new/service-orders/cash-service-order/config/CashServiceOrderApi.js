import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// service orders Apis

export const GetSingleBillingAppointment = createAsyncThunk('cashso/GetSingleBillingAppointment', async (body) => {
  let result = await AsyncInstance.post(`appointment-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const serviceOrderExport = createAsyncThunk('cashso/serviceOrderExport', async (body) => {
  let result = await AsyncInstance.post(`service-order-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CancelServiceOrder = createAsyncThunk('cashso/CancelServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`cancel-service-order/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSearchInvoicePatient = createAsyncThunk('cashso/GetSearchInvoicePatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleServiceOrder = createAsyncThunk('cashso/GetSingleServiceOrder', async (id) => {
  let result = await AsyncInstance.get(`draft-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApprovedServiceOrderView = createAsyncThunk('cashso/GetApprovedServiceOrderView', async (id) => {
  let result = await AsyncInstance.get(`approve-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateServiceOrder = createAsyncThunk('cashso/UpdateServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`update-service-order/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const OpeningBalanceApi = createAsyncThunk('cashso/OpeningBalanceApi', async (body) => {
  let result = await apiInstance
    .post(`manage-opening-balance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOApprovedPrint = createAsyncThunk('cashso/SOApprovedPrint', async (id) => {
  let result = await apiInstance
    .get(`service-orders-print/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderCustomers = createAsyncThunk('cashso/ServiceOrderCustomers', async () => {
  let result = await AsyncInstance.get(`search-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPatients = createAsyncThunk('cashso/ServiceOrderPatients', async (query) => {
  let result = await AsyncInstance.get(`find-patient?search=${query}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOStaff = createAsyncThunk('cashso/GetSOStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOStaffSp = createAsyncThunk('cashso/SOStaffSp', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateServiceOrder = createAsyncThunk('cashso/CreateServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`create-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CloseOrHoldServiceOrder = createAsyncThunk('cashso/CloseOrHoldServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`close-service-order/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ReOpenResumeServiceOrder = createAsyncThunk('cashso/ReOpenResumeServiceOrder', async (id) => {
  let result = await apiInstance
    .get(`reopen-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetRefrralServiceOrder = createAsyncThunk('cashso/GetRefrralServiceOrder', async (id) => {
  let result = await apiInstance
    .get(`view-appointment-referral/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetUnallocatedPayments = createAsyncThunk('cashso/GetUnallocatedPayments', async (body) => {
  let result = await AsyncInstance.post(`unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AmendServiceOrder = createAsyncThunk('cashso/AmendServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`/amend-service-order/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
