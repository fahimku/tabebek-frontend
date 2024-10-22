import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../config/AxiosInstance';

export const GetCompanyProfile = createAsyncThunk('companyProfile/GetCompanyProfile', async () => {
  let result = await apiInstance
    .get(`get-company-profile`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetCompanyLink = createAsyncThunk('companyProfile/GetCompanyLink', async () => {
  let result = await apiInstance
    .get(`get-company-link`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetTimeZoneList = createAsyncThunk('companyProfile/GetTimeZoneList', async () => {
  let result = await apiInstance
    .get(`timezone-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCountryCode = createAsyncThunk('companyProfile/GetCountryCode', async () => {
  let result = await apiInstance
    .get(`country-code-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCurrencyList = createAsyncThunk('companyProfile/GetCurrencyList', async () => {
  let result = await apiInstance
    .get(`currency-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ManageCompanyLink = createAsyncThunk('companyProfile/ManageCompanyLink', async (body) => {
  let result = await apiInstance
    .post(`manage-company-link`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetTaxApplied = createAsyncThunk('companyProfile/GetTaxApplied', async (body) => {
  let result = await apiInstance
    .post(`tax-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddTaxApplied = createAsyncThunk('companyProfile/AddTaxApplied', async (body) => {
  let result = await apiInstance
    .post(`tax-create`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateTaxApplied = createAsyncThunk('companyProfile/UpdateTaxApplied', async (body) => {
  let result = await apiInstance
    .post(`tax-update/${body.taxMode}`, body.addTaxObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteTaxApplied = createAsyncThunk('companyProfile/DeleteTaxApplied', async (id) => {
  let result = await apiInstance
    .get(`tax-delete/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateCompanyProfile = createAsyncThunk('companyProfile/UpdateCompanyProfile', async (body) => {
  let result = await apiInstance
    .post(`update-company-profile`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAccountType = createAsyncThunk('companyProfile/GetAccountType', async () => {
  let result = await apiInstance
    .get(`tax-account-api`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// paymentTerms Api's

export const GetPaymentTerms = createAsyncThunk('companyProfile/GetPaymentTerms', async (body) => {
  let result = await apiInstance
    .post(`get-payment-terms`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPaymentTerms = createAsyncThunk('companyProfile/AddPaymentTerms', async (body) => {
  let result = await apiInstance
    .post(`add-payment-terms`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePaymentTerms = createAsyncThunk('companyProfile/UpdatePaymentTerms', async (body) => {
  let result = await apiInstance
    .post(`update-payment-terms/${body.paymentMode}`, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePaymentTerms = createAsyncThunk('companyProfile/DeletePaymentTerms', async (id) => {
  let result = await apiInstance
    .get(`delete-payment-terms/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// Reminder Profile Apis

export const GetDeliveryMethod = createAsyncThunk('companyProfile/GetDeliveryMethod', async () => {
  let result = await apiInstance
    .get(`reminder-profile-dropdown/delivery_method_reminder_porfile`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetTemplateType = createAsyncThunk('companyProfile/GetTemplateType', async () => {
  let result = await apiInstance
    .get(`reminder-profile-dropdown/template_type_reminder_porfile`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetReminderProfile = createAsyncThunk('companyProfile/GetReminderProfile', async (body) => {
  let result = await apiInstance
    .post(`get-reminder-profile`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddReminderProfile = createAsyncThunk('companyProfile/AddReminderProfile', async (body) => {
  let result = await apiInstance
    .post(`add-reminder-profile`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateReminderProfile = createAsyncThunk('companyProfile/UpdateReminderProfile', async (body) => {
  let result = await apiInstance
    .post(`update-reminder-profile/${body.reminderMode}`, body.reminderObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteReminderProfile = createAsyncThunk('companyProfile/DeleteReminderProfile', async (id) => {
  let result = await apiInstance
    .get(`delete-reminder-profile/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
