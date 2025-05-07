import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// service orders Apis

export const GetServiceOrders = createAsyncThunk('serviceorder/GetServiceOrders', async (body) => {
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
  'serviceorder/GetSingleBillingAppointment',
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

export const serviceOrderExport = createAsyncThunk('serviceorder/serviceOrderExport', async (body) => {
  let result = await apiInstance
    .post(`service-order-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteServiceOrder = createAsyncThunk('serviceorder/DeleteServiceOrder', async (body) => {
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

export const CancelServiceOrder = createAsyncThunk('serviceorder/CancelServiceOrder', async (body) => {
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

export const GetSearchInvoicePatient = createAsyncThunk('serviceorder/GetSearchInvoicePatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleServiceOrder = createAsyncThunk('serviceorder/GetSingleServiceOrder', async (id) => {
  let result = await AsyncInstance.get(`draft-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
// testing print without token

export const DraftSOPrint = createAsyncThunk('serviceorder/DraftSOPrint', async (body) => {
  let result = await AsyncInstance.post(`billling-draft-so-print`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApprovedServiceOrderView = createAsyncThunk('serviceorder/GetApprovedServiceOrderView', async (id) => {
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
  'serviceorder/GetApprovedServiceOrderWhatsappViewPrint',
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

export const UpdateServiceOrder = createAsyncThunk('serviceorder/UpdateServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`update-service-order/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const OpeningBalanceApi = createAsyncThunk('serviceorder/OpeningBalanceApi', async (body) => {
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

export const SOApprovedPrint = createAsyncThunk('serviceorder/SOApprovedPrint', async (id) => {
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

export const ServiceOrderCustomers = createAsyncThunk('serviceorder/ServiceOrderCustomers', async () => {
  let result = await AsyncInstance.get(`search-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPatients = createAsyncThunk('serviceorder/ServiceOrderPatients', async (query) => {
  let result = await AsyncInstance.get(`find-patient?search=${query}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOStaff = createAsyncThunk('serviceorder/GetSOStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOStaffSp = createAsyncThunk('serviceorder/SOStaffSp', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateServiceOrder = createAsyncThunk('serviceorder/CreateServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`create-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CloseOrHoldServiceOrder = createAsyncThunk('serviceorder/CloseOrHoldServiceOrder', async (body) => {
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

export const ReOpenResumeServiceOrder = createAsyncThunk('serviceorder/ReOpenResumeServiceOrder', async (id) => {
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

export const GetRefrralServiceOrder = createAsyncThunk('serviceorder/GetRefrralServiceOrder', async (id) => {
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

export const GetUnallocatedPayments = createAsyncThunk('serviceorder/GetUnallocatedPayments', async (body) => {
  let result = await AsyncInstance.post(`unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AmendServiceOrder = createAsyncThunk('serviceorder/AmendServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`amend-service-order/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOUnlinkReceipt = createAsyncThunk('serviceorder/SOUnlinkReceipt', async (body) => {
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

export const SOUnlinkAdvancePayment = createAsyncThunk('serviceorder/SOUnlinkAdvancePayment', async (body) => {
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

export const GetSOConnections = createAsyncThunk('serviceorder/GetSOConnections', async (id) => {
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

export const GetCashCustomers = createAsyncThunk('serviceorder/GetCashCustomers', async () => {
  let result = await AsyncInstance.get(`cash-type-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
