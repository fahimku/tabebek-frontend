import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const CalendarStaff = createAsyncThunk('apptCalendar/CalendarStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});


export const CalendarStaffBluk = createAsyncThunk('apptCalendar/CalendarStaffBluk', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-branch-wise`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarSpStaff = createAsyncThunk('apptCalendar/CalendarSpStaff', async (body) => {
  let result = await apiInstance
    .post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarPatient = createAsyncThunk('apptCalendar/CalendarPatient', async (body) => {
  let result = await AsyncInstance.get(`find-patient?search=${body?.text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarApptsListView = createAsyncThunk('apptCalendar/CalendarApptsListView', async (body) => {
  let result = await AsyncInstance.post(`appt-calendar-list-view`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarApptsDayView = createAsyncThunk('apptCalendar/CalendarApptsDayView', async (body) => {
  let result = await AsyncInstance.post(`appt-calendar-day-view`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return { result, body };
});

export const CalendarApptsWeekMonthView = createAsyncThunk('apptCalendar/CalendarApptsWeekMonthView', async (body) => {
  let result = await AsyncInstance.post(`appt-calendar-week-view`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetStaffRoster = createAsyncThunk('apptCalendar/GetStaffRoster', async (body) => {
  let result = await AsyncInstance.post(`multi-calendar-practitioner-roster`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptDragDrop = createAsyncThunk('apptCalendar/ApptDragDrop', async (body) => {
  let result = await AsyncInstance.post(`drag-calendar-appt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
