import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../../../config/AsyncAxiosInstance';
import apiInstance from '../../../../../config/AxiosInstance';

export const GetPendingBulkApts = createAsyncThunk('bulkApt/GetPendingBulkApts', async (body) => {
  let result = await AsyncInstance.post(`pending-bulk-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCompletedBulkApts = createAsyncThunk('bulkApt/GetCompletedBulkApts', async (body) => {
  let result = await AsyncInstance.post(`completed-bulk-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateBulkAppointment = createAsyncThunk('bulkApt/CreateBulkAppointment', async (body) => {
  let result = await apiInstance
    .post(`create-pending-bulk`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetCreateBulkAppointment = createAsyncThunk('bulkApt/CreateBulkAppointment', async (id) => {
  let result = await apiInstance
    .get(`create-bulk-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CheckAvailability = createAsyncThunk('bulkApt/CheckAvailability', async (body) => {
  let result = await apiInstance
    .post(`class-availability`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBulkDoctors = createAsyncThunk('bulkApt/GetBulkDoctors', async (body) => {
  let result = await AsyncInstance.post(`appointment-practitioner-filter`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BulkSingleDoctor = createAsyncThunk('bulkApt/BulkSingleDoctor', async (body) => {
  let result = await AsyncInstance.post(`practitioner-specific-date-filter`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddBulkAppointment = createAsyncThunk('bulkApt/AddBulkAppointment', async (body) => {
  let result = await apiInstance
    .post(`add-bulk-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BulkSlotTime = createAsyncThunk('bulkApt/BulkSlotTime', async (body) => {
  let result = await AsyncInstance.post(`bulk-staff-time-slot`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewBulkAppointment = createAsyncThunk('bulkApt/ViewBulkAppointment', async (id) => {
  let result = await apiInstance
    .get(`view-bulk-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBulkBusinessUnit = createAsyncThunk('bulkApt/GetBulkBusinessUnit', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBulkSpecialitySubSp = createAsyncThunk('bulkApt/GetBulkSpecialitySubSp', async (id) => {
  let result = await AsyncInstance.get(`bulk-speciality-doctor-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleBulkApt = createAsyncThunk('bulkApt/GetSingleBulkApt', async (id) => {
  let result = await apiInstance
    .get(`edit-bulk-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
// export const ViewBulkAppointment = createAsyncThunk('bulkApt/GetSingleBulkApt', async (id) => {
//   let result = await apiInstance
//     .get(`view-bulk-appointment/${id}`)
//     .then((response) => {
//       return response;
//     })
//     .catch((error) => {
//       return error.response;
//     });

//   return result;
// });

export const UpdateBulkApt = createAsyncThunk('bulkApt/UpdateBulkApt', async (body) => {
  let result = await apiInstance
    .post(`update-bulk-appointment/${body.id}`, body.aptObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const CalendarStaffBlkAppt = createAsyncThunk('bulkApt/CalendarStaffBlkAppt', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptStatusBulk = createAsyncThunk('bulkApt/GetApptStatusBulk', async (mode) => {
  const body = {
    section: 'Appointment Status',
    module: mode,
  };
  let result = await AsyncInstance.post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarBulkPatient = createAsyncThunk('bulkApt/CalendarBulkPatient', async (body) => {
  let result = await AsyncInstance.get(`find-patient?search=${body?.text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptServiceTypeBulk = createAsyncThunk('bulkApt/GetApptServiceTypeBulk', async (mode) => {
  const body = {
    section: 'Service Type',
    module: '', // mode
  };
  let result = await AsyncInstance.post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBulkAttendances = createAsyncThunk('bulkApt/GetBulkAttendances', async (body) => {
  let result = await AsyncInstance.post(`share-bulk-template`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SubmitBulkAttendances = createAsyncThunk('bulkApt/SubmitBulkAttendances', async (body) => {
  let result = await AsyncInstance.post(`submit-bulk-template`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BulkNumber = createAsyncThunk('bulkApt/BulkNumber', async (body) => {
  let result = await AsyncInstance.post(`manage-bulk-number`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BulkApptTemplate = createAsyncThunk('bulkApt/BulkApptTemplate', async (body) => {
  let result = await AsyncInstance.post(`bulk-appt-template`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});