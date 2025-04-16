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
  const formData = new FormData();
  formData.append('business_unit_id', params?.business_unit_id);
  formData.append('service_order_id', params?.service_order_id);
  formData.append('patient_id', params?.patient_id);
  formData.append('staff_id', params?.staff_id);
  formData.append('insurance_company_id', params?.insurance_company_id);
  formData.append('policy_id', params?.policy_id);
  formData.append('class_id', params?.class_id);
  formData.append('approval_status', params?.approval_status);
  formData.append('approval_number', params?.approval_number);
  formData.append('approval_expiry_date', params?.approval_expiry_date);
  formData.append('preauth', params?.preauth);
  formData.append('item_ids', params?.item_ids);
  formData.append('remarks', params?.remarks);
  formData.append('approval_date', params?.approval_date);
  formData.append('activity_log', params?.activity_log);
  formData.append('comment', params?.comment);
  formData.append('duplicate_approval_number', params?.duplicate_approval_number);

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

export const ReviewAprStatus = createAsyncThunk('approval/ReviewAprStatus', async (params) => {
  const formData = new FormData();
  formData.append('id', params?.id);
  formData.append('business_unit_id', params?.business_unit_id);
  formData.append('service_order_id', params?.service_order_id);
  formData.append('patient_id', params?.patient_id);
  formData.append('staff_id', params?.staff_id);
  formData.append('insurance_company_id', params?.insurance_company_id);
  formData.append('policy_id', params?.policy_id);
  formData.append('class_id', params?.class_id);
  formData.append('approval_status', params?.approval_status);
  formData.append('approval_number', params?.approval_number);
  formData.append('approval_date', params?.approval_date);
  formData.append('approval_expiry_date', params?.approval_expiry_date);
  formData.append('preauth', params?.preauth);
  formData.append('remarks', params?.remarks);
  formData.append('item_ids', params?.item_ids);
  formData.append('unCheckeServices', params?.unCheckeServices);
  formData.append('activity_log', params?.activity_log);
  formData.append('comment', params?.comment);
  formData.append('duplicate_approval_number', params?.duplicate_approval_number);
  formData.append('so_create', params?.so_create);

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

export const UpdateCompletedApr = createAsyncThunk(
  'approval/UpdateCompletedApr',
  async (body) =>
    await apiInstance
      .post(`update-completed-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// rejected approvals

export const GetRejectedApr = createAsyncThunk(
  'approval/GetRejectedApr',
  async (body) =>
    await AsyncInstance.post(`rejected-approval`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewRejectedApr = createAsyncThunk(
  'approval/ViewRejectedApr',
  async (id) =>
    await apiInstance
      .get(`view-rejected-approval/${id}`)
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

export const DeleteApproval = createAsyncThunk('approval/DeleteApproval', async (body) => {
  let result = await apiInstance
    .post(`delete-approval`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DirectSOApprove = createAsyncThunk('approval/DirectSOApprove', async (body) => {
  let result = await apiInstance
    .post(`update-service-order/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DirectInvApprove = createAsyncThunk('approval/DirectInvApprove', async (body) => {
  let result = await apiInstance
    .post(`approve-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
