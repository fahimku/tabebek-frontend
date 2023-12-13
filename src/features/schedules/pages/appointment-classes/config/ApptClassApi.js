import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetClassSpeciality = createAsyncThunk(
  'apptClass/GetClassSpeciality',
  async (body) =>
    await AsyncInstance.post(`user-speciality-subSpeciality`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClassDocs = createAsyncThunk(
  'apptClass/GetClassDocs',
  async (body) =>
    await AsyncInstance.post(`practitioner-specific-date-filter`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

//   sub_speciality_id: watch('sub_specialty_id')?.id,
//   appointment_date: getDateFormate(new Date(row?.date)),
//   practitioner_id: newValue?.id,
