import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

// TreatmentNotesTemplates Main

export const AddTemplateNotes = createAsyncThunk('treatmentNotesTemplates/AddTemplateNotes', async (body) => {
  let result = await apiInstance
    .post(`template-note-add`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const TemplateNoteSettingUpdate = createAsyncThunk(
  'treatmentNotesTemplates/TemplateNoteSettingUpdate',
  async ({ id, ...body }) => {
    let result = await apiInstance
      .post(`template-note-setting-update/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const UpdateTemplateNotes = createAsyncThunk('treatmentNotesTemplates/UpdateTemplateNotes', async (body) => {
  let result = await apiInstance
    .post(`template-note-update/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetActiveTemplateNotes = createAsyncThunk(
  'treatmentNotesTemplates/GetActiveTemplateNotes',
  async (body) => {
    let result = await AsyncInstance.post(`template-note-list`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetArchivedTemplateNotes = createAsyncThunk(
  'treatmentNotesTemplates/GetArchivedTemplateNotes',
  async (body) => {
    let result = await AsyncInstance.post(`template-note-list`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const DeleteTreatmentNote = createAsyncThunk('treatmentNotesTemplates/DeleteTreatmentNote', async (body) => {
  let result = await apiInstance
    .get(`template-note-delete/${body.id}/${body.type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RestoreTreatmentNote = createAsyncThunk('treatmentNotesTemplates/RestoreTreatmentNote', async (id) => {
  let result = await apiInstance
    .get(`template-note-restore/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleTreatmentNote = createAsyncThunk(
  'treatmentNotesTemplates/ViewSingleTreatmentNote',
  async (id) => {
    let result = await apiInstance
      .get(`template-note-view/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetTreatmentNoteBUApi = createAsyncThunk(
  'treatmentNotesTemplates/GetTreatmentNoteBUApi',
  async (id) =>
    await AsyncInstance.get(`user-business-unit/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const TemplateNotePermisson = createAsyncThunk(
  'treatmentNotesTemplates/TemplateNotePermisson',
  async (id) =>
    await AsyncInstance.post(`template-note-permisson/${id}`)

      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteTreatmentNoteBU = createAsyncThunk('treatmentNotesTemplates/DeleteTreatmentNoteBU', async (body) => {
  let result = await AsyncInstance.post(`delete-template-note-permisson`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const MultiBranchSpDoc = createAsyncThunk('treatmentNotesTemplates/MultiBranchSpDoc', async (body) => {
  let result = await AsyncInstance.post(`multi-branch-speciality-doctor`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignTemplateNotePermisson = createAsyncThunk(
  'treatmentNotesTemplates/AssignTemplateNotePermisson',
  async (body) => {
    let result = await AsyncInstance.post(`/assign-template-note-permisson`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const TempNotePermission = createAsyncThunk('treatmentNotesTemplates/TempNotePermission', async (body) => {
  let result = await apiInstance
    .post(`template-note-permisson/${body.id}`, body.pObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const TempNoteCode = createAsyncThunk('treatmentNotesTemplates/TempNoteCode', async () => {
  let result = await AsyncInstance.get(`code-generate/template_note_code`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const TempNotePermissionView = createAsyncThunk('treatmentNotesTemplates/TempNotePermissionView', async (id) => {
  let result = await AsyncInstance.get(`template-note-permisson-view/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const TemplatePermissionUsers = createAsyncThunk('treatmentNotesTemplates/TemplatePermissionUsers', async (id) => {
  let result = await AsyncInstance.get(`template-permission-users/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});