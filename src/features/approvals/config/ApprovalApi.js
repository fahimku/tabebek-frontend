import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

// pending approvals

export const GetPendingApr = createAsyncThunk(
  'approval/GetPendingApr',
  async (body) =>
    await AsyncInstance.post(`pending-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewPendingApr = createAsyncThunk(
  'approval/ViewPendingApr',
  async (id) =>
    await apiInstance
      .get(`view-pending-approval/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const PendingAprStatus = createAsyncThunk(
  'approval/PendingAprStatus',
  async (body) =>
    await apiInstance
      .post(`change-status-pending-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// in progress approvals

export const GetInprocessApr = createAsyncThunk(
  'approval/GetInprocessApr',
  async (body) =>
    await AsyncInstance.post(`in-process-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewInprocessApr = createAsyncThunk(
  'approval/ViewInprocessApr',
  async (id) =>
    await apiInstance
      .get(`view-in-process-approval/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const InprocessAprStatus = createAsyncThunk('approval/InprocessAprStatus', async (params) => {
  const {
    appointment_id,
    patient_id,
    staff_id,
    insurance_company_id,
    policy_id,
    class_id,
    approval_status,
    approval_no,
    medication_approval_no,
    approval_expiry_date,
    preauth,
    medical_report,
    serviceList,
    medicineList,
    remarks,
    approval_date,
    medication_approval_status,
    medication_approval_date,
    medication_expiry_date,
    medication_preauth,
    medication_remarks,
    medication_medical_report,
  } = params;
  const formData = new FormData();
  formData.append('appointment_id', appointment_id);
  formData.append('patient_id', patient_id);
  formData.append('staff_id', staff_id);
  formData.append('insurance_company_id', insurance_company_id);
  formData.append('policy_id', policy_id);
  formData.append('class_id', class_id);
  formData.append('approval_status', approval_status);
  formData.append('approval_no', approval_no);
  formData.append('medication_approval_no', medication_approval_no);
  formData.append('approval_expiry_date', approval_expiry_date);
  formData.append('preauth', preauth);
  formData.append('medical_report', medical_report);
  formData.append('serviceList', serviceList);
  formData.append('medicineList', medicineList);
  formData.append('remarks', remarks);
  formData.append('approval_date', approval_date);

  formData.append('medication_approval_status', medication_approval_status);
  formData.append('medication_approval_date', medication_approval_date);
  formData.append('medication_expiry_date', medication_expiry_date);
  formData.append('medication_preauth', medication_preauth);
  formData.append('medication_remarks', medication_remarks);
  formData.append('medication_medical_report', medication_medical_report);

  return await apiInstance
    .post(`change-status-in-process-approval`, formData)
    .then((response) => response)
    .catch((error) => error.response);
});

// reviewed approvals

export const GetReviewApr = createAsyncThunk(
  'approval/GetReviewApr',
  async (body) =>
    await AsyncInstance.post(`reviewed-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewReviewApr = createAsyncThunk(
  'approval/ViewReviewApr',
  async (id) =>
    await apiInstance
      .get(`view-reviewed-approval/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ReviewAprStatus = createAsyncThunk('approval/ReviewAprStatus', async (body) => {
  const formData = new FormData();
  formData.append('appointment_id', body?.appointment_id);
  formData.append('patient_id', body?.patient_id);
  formData.append('staff_id', body?.staff_id);
  formData.append('insurance_company_id', body?.insurance_company_id);
  formData.append('policy_id', body?.policy_id);
  formData.append('class_id', body?.class_id);
  formData.append('approval_status', body?.approval_status);
  formData.append('approval_no', body?.approval_no);
  formData.append('medication_approval_no', '');
  formData.append('approval_expiry_date', body?.approval_expiry_date);
  formData.append('preauth', body?.preauth);
  formData.append('medical_report', body?.medical_report);
  formData.append('serviceList', body?.serviceList);
  formData.append('remarks', body?.remarks);
  formData.append('approvel_table_id', body?.approvel_table_id);
  formData.append('approval_date', body?.approval_date);
  formData.append('medicineList', body?.medicineList);
  formData.append('unCheckedServiceList', body?.unCheckedServiceList);

  formData.append('unCheckedMedicationList', []);
  formData.append('medication_approval_status', null);
  formData.append('medication_approval_date', '');
  formData.append('medication_expiry_date', '');
  formData.append('medication_preauth', null);
  formData.append('medication_remarks', '');
  formData.append('medication_medical_report', '');

  return await apiInstance
    .post(`change-status-reviewed-approval`, formData)
    .then((response) => response)
    .catch((error) => error.response);
});

// completed approvals

export const GetCompletedApr = createAsyncThunk(
  'approval/GetCompletedApr',
  async (body) =>
    await AsyncInstance.post(`completed-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewCompletedApr = createAsyncThunk(
  'approval/ViewCompletedApr',
  async (id) =>
    await apiInstance
      .get(`view-completed-approval/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetUcafData = createAsyncThunk(
  'approval/GetUcafData',
  async (id) =>
    await apiInstance
      .get(`ucaf/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ChangeCompletedStatus = createAsyncThunk(
  'approval/ChangeCompletedStatus',
  async (body) =>
    await apiInstance
      .post(`change-status-completed-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetCompletedApprovalUcaf = createAsyncThunk(
  'approval/GetCompletedApprovalUcaf',
  async (id) =>
    await apiInstance
      .get(`ucaf-completed-approval/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetPendingApprovalUcaf = createAsyncThunk(
  'approval/GetPendingApprovalUcaf',
  async (id) =>
    await apiInstance
      .get(`pending-approval-ucaf/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetInprocessApprovalUcaf = createAsyncThunk(
  'approval/GetInprocessApprovalUcaf',
  async (id) =>
    await apiInstance
      .get(`in-process-approval-ucaf/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetApprovalDoctors = createAsyncThunk(
  'approval/GetApprovalDoctors',
  async (id) =>
    await AsyncInstance.get(`business-unit-practitioner/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetAprlInsurances = createAsyncThunk(
  'approval/GetAprlInsurances',
  async (id) =>
    await AsyncInstance.get(`find-insuarnce/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
