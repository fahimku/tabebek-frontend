import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// service orders Apis

export const GetSalesOrders = createAsyncThunk('salesorders/GetSalesOrders', async (body) => {
  let result = await AsyncInstance.post(`service-orders`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleBillingAppointment = createAsyncThunk(
  'salesorders/GetSingleBillingAppointment',
  async (body) => {
    let result = await AsyncInstance.post(`appointment-services`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const serviceOrderExport = createAsyncThunk('salesorders/serviceOrderExport', async (body) => {
  let result = await AsyncInstance.post(`service-order-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteServiceOrder = createAsyncThunk('salesorders/DeleteServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`delete-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CancelServiceOrder = createAsyncThunk('salesorders/CancelServiceOrder', async (body) => {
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

export const GetSearchInvoicePatient = createAsyncThunk('salesorders/GetSearchInvoicePatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleServiceOrder = createAsyncThunk('salesorders/GetSingleServiceOrder', async (id) => {
  let result = await AsyncInstance.get(`draft-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApprovedServiceOrderView = createAsyncThunk('salesorders/GetApprovedServiceOrderView', async (id) => {
  let result = await AsyncInstance.get(`approve-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetApprovedServiceOrderWhatsappViewPrint = createAsyncThunk(
  'salesorders/GetApprovedServiceOrderWhatsappViewPrint',
  async (id) => {
    let result = await AsyncInstance.get(`so-print?hashkey=${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const UpdateServiceOrder = createAsyncThunk('salesorders/UpdateServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`update-service-order/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const OpeningBalanceApi = createAsyncThunk('salesorders/OpeningBalanceApi', async (body) => {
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

export const SOApprovedPrint = createAsyncThunk('salesorders/SOApprovedPrint', async (id) => {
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

export const ServiceOrderCustomers = createAsyncThunk('salesorders/ServiceOrderCustomers', async () => {
  let result = await AsyncInstance.get(`search-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPatients = createAsyncThunk('salesorders/ServiceOrderPatients', async (query) => {
  let result = await AsyncInstance.get(`find-patient?search=${query}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOStaff = createAsyncThunk('salesorders/GetSOStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOStaffSp = createAsyncThunk('salesorders/SOStaffSp', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateServiceOrder = createAsyncThunk('salesorders/CreateServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`create-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CloseOrHoldServiceOrder = createAsyncThunk('salesorders/CloseOrHoldServiceOrder', async (body) => {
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

export const ReOpenResumeServiceOrder = createAsyncThunk('salesorders/ReOpenResumeServiceOrder', async (id) => {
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

export const GetRefrralServiceOrder = createAsyncThunk('salesorders/GetRefrralServiceOrder', async (id) => {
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

export const GetUnallocatedPayments = createAsyncThunk('salesorders/GetUnallocatedPayments', async (body) => {
  let result = await AsyncInstance.post(`unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AmendServiceOrder = createAsyncThunk('salesorders/AmendServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`amend-service-order/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOUnlinkReceipt = createAsyncThunk('salesorders/SOUnlinkReceipt', async (body) => {
  let result = await apiInstance
    .post(`so-payment-unlink`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOUnlinkAdvancePayment = createAsyncThunk('salesorders/SOUnlinkAdvancePayment', async (body) => {
  let result = await apiInstance
    .post(`so-advance-unlink`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOConnections = createAsyncThunk('salesorders/GetSOConnections', async (id) => {
  let result = await apiInstance
    .get(`so-connection/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCashCustomers = createAsyncThunk('salesorders/GetCashCustomers', async () => {
  let result = await AsyncInstance.get(`cash-type-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
