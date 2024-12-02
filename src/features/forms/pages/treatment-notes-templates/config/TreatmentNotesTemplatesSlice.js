import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const TreatmentNotesTemplatesSlice = createSlice({
  name: 'treatmentNotesTemplates',
  initialState: {
    treatmentNoteObj: {
      name: '',
      content: [
        {
          id: 1,
          questionsContent: [
            {
              id: 1,
              answerContent: [],
            },
          ],
        },
      ],
      print_settings: {
        section_count: 0,
        question_count: 0,
        include_patient_address: true,
        include_patient_dob: false,
        include_patient_medicare: false,
        include_patient_occupation: true,
        include_patient_reference_number: true,
        print_title: 'test',
      },
    },
    multiBranchSpDocList: [],
    multiSpList: [],
    multiDocList: [],
    buNotesList: [],
    tempNotePermissionObj: {},
    treatmentNoteContent: [
      {
        id: uuidv4(),
        questionsContent: [
          {
            id: uuidv4(),
            qType: 0,
            answerContent: [],
          },
        ],
      },
    ],
    businessUnitPermissions: [
      {
        business_unit_information: null,
        status: 'Active',
        speciality: [
          {
            speciality_id: null,
            doctor_id: [],
            docList: [],
            spList: [],
          },
        ],
      },
    ],
    activeTemplateNotesList: [],
    archivedTemplateNotesList: [],
  },
  reducers: {
    handleBsPermissions: (state, { payload }) => {
      const { check, index, value } = payload;

      if (check === 'add') {
        // Add a new permission object
        state.businessUnitPermissions.length
          ? state.businessUnitPermissions.push({
              business_unit_information: null,
              status: 'Active',
              speciality: [
                {
                  speciality_id: null,
                  doctor_id: [],
                  docList: [],
                  spList: [],
                },
              ],
            })
          : (state.businessUnitPermissions = [
              {
                business_unit_information: null,
                status: 'Active',
                speciality: [
                  {
                    speciality_id: null,
                    doctor_id: [],
                    docList: [],
                    spList: [],
                  },
                ],
              },
            ]);
      } else if (check === 'remove') {
        // Remove the element at the specified index
        if (index >= 0 && index < state.businessUnitPermissions.length) {
          state.businessUnitPermissions.splice(index, 1); // Properly remove the element
        } else {
          console.error('Invalid index:', index); // Log an error if the index is out of bounds
        }
      } else {
        // Update a specific property within the permission object
        state.businessUnitPermissions[payload.index][check] = value;
      }
    },

    handleBsPermissionsSubTbl: (state, { payload }) => {
      let mainIdx = -1;
      state.businessUnitPermissions.map((val, i) => {
        if (payload.mainItem.business_unit_information?.id === val?.business_unit_information?.id) {
          mainIdx = i;
        }
      });
      if (payload.check === 'add') {
        state.businessUnitPermissions[mainIdx].speciality.push({
          speciality_id: null,
          doctor_id: [],
          docList: [],
          spList: [],
        });
      } else if (payload.check === 'remove') {
        const { index } = payload;

        state.businessUnitPermissions[mainIdx].speciality = state.businessUnitPermissions[mainIdx].speciality.filter(
          (_, i) => i !== index
        );
        } else if (payload.check === 'setDocList') {
          state.businessUnitPermissions[mainIdx].speciality[payload.index].docList = payload.value;
        } else {
        state.businessUnitPermissions[mainIdx].speciality[payload.index][payload.check] = payload.value;
      }
    },
    removeBsPermissions: (state, { payload }) => {},

    handleTNSection: (state, { payload }) => {
      state.treatmentNoteContent = payload.newSecArr;
    },
    handleTNQuestion: (state, { payload }) => {
      var newArr = state.treatmentNoteContent?.map((item, index) =>
        index === payload.sIndex ? { ...item, questionsContent: payload.newQstArr } : item
      );
      state.treatmentNoteContent = newArr;
    },
    handleTN: (state, { payload }) => {
      if (payload?.check === 'add_delete_section') {
        state.treatmentNoteContent = payload.newArr;
      } else if (payload?.check === 'add_delete_question') {
        state.treatmentNoteContent = payload.newArr;
      }
    },
    handleTreatmentNoteObj: (state, { payload }) => {
      let contentObj = state.treatmentNoteObj?.content;
      let dummyarr = [];

      switch (payload?.type) {
        case 'add_section':
          var sectionArr = contentObj?.sections || dummyarr;
          sectionArr?.push({
            name: '',
            questions: [{ name: '', type: 'text' }],
          });
          state.treatmentNoteObj = {
            ...state.treatmentNoteObj,
            content: {
              sections: sectionArr,
            },
          };
          break;
        case 'delete_section':
          var sectionArr = contentObj?.sections?.filter((_, index) => index !== payload.index);
          state.treatmentNoteObj = {
            ...state.treatmentNoteObj,
            content: {
              sections: sectionArr,
            },
          };
          break;
        case 'is_sec_desc':
          var sectionArr = [];
          if (payload.isDesc) {
            sectionArr = contentObj?.sections?.map((item, index) =>
              index === payload.index ? { ...item, description: '!12@' } : item
            );
          } else {
            sectionArr = contentObj?.sections?.map((item, index) =>
              index === payload.index ? { ...item, description: ' ' } : item
            );
          }

          state.treatmentNoteObj = {
            ...state.treatmentNoteObj,
            content: {
              sections: sectionArr,
            },
          };
          break;
        case 'choose_type':
          var questionArr = contentObj?.sections[payload.sectionIndex]?.questions;
          switch (payload.selectType) {
            case 'text':
              questionArr[payload.index] = {
                name: questionArr[payload.index].name,
                type: 'text',
              };
              break;
            case 'paragraph':
              questionArr[payload.index] = {
                name: questionArr[payload.index].name,
                type: 'paragraph',
                answer: '',
              };
              break;
            case 'radiobuttons':
              questionArr[payload.index] = {
                name: questionArr[payload.index].name,
                type: 'radiobuttons',
                other: { enabled: false },
                answer: [{ value: '' }],
              };
              break;
            case 'checkboxes':
              questionArr[payload.index] = {
                name: questionArr[payload.index].name,
                type: 'checkboxes',
                other: { enabled: false },
                answer: [{ value: '' }],
              };
              break;
            case 'date':
              questionArr[payload.index] = {
                name: questionArr[payload.index].name,
                type: 'date',
              };
              break;
            case 'bodycharts':
              questionArr[payload.index] = {
                name: questionArr[payload.index].name,
                type: 'bodycharts',
              };
          }

          var sectionArr = contentObj?.sections?.map((item, index) =>
            index === payload.sectionIndex ? { ...item, questions: questionArr } : item
          );

          state.treatmentNoteObj = {
            ...state.treatmentNoteObj,
            content: {
              sections: sectionArr,
            },
          };
          break;
        case 'add_new_question':
          var sectionArr = contentObj?.sections?.map((item, index) =>
            index === payload.sectionIndex
              ? {
                  ...item,
                  questions: [
                    ...item?.questions,
                    {
                      name: '',
                      type: 'text',
                    },
                  ],
                }
              : item
          );

          state.treatmentNoteObj = {
            ...state.treatmentNoteObj,
            content: {
              sections: sectionArr,
            },
          };
          break;
        case 'delete_question':
          state.treatmentNoteObj = {
            ...state.treatmentNoteObj,
            content: {
              sections: payload.newSecArr,
            },
          };
          break;
        case 'add_other':
          contentObj.sections[payload.sectionIndex].questions[payload.questionIndex].other.enabled = true;
          break;
        case 'delete_other':
          contentObj.sections[payload.sectionIndex].questions[payload.questionIndex].other.enabled = false;
          break;
        case 'add_multiple_answer':
          var answersArr = contentObj?.sections[payload.sectionIndex]?.questions[payload.questionIndex].answer;
          answersArr.push({ value: '' });
          contentObj.sections[payload.sectionIndex].questions[payload.questionIndex].answer = answersArr;
          break;
        case 'delete_multiple_answer':
          var answersArr = contentObj?.sections[payload.sectionIndex]?.questions[payload.questionIndex].answer;
          answersArr.splice(payload.index, 1);
          contentObj.sections[payload.sectionIndex].questions[payload.questionIndex].answer = answersArr;
          break;
        case 'add_checkbox_answer':
          var answersArr = contentObj?.sections[payload.sectionIndex]?.questions[payload.questionIndex].answer;
          answersArr.push({ value: '' });
          contentObj.sections[payload.sectionIndex].questions[payload.questionIndex].answer = answersArr;
          break;
        case 'delete_checkbox_answer':
          var answersArr = contentObj?.sections[payload.sectionIndex]?.questions[payload.questionIndex].answer;
          answersArr.splice(payload.index, 1);
          contentObj.sections[payload.sectionIndex].questions[payload.questionIndex].answer = answersArr;
          break;
        case 'empty_obj':
          state.treatmentNoteObj = {
            name: '',
            content: {},
            print_settings: {
              section_count: 0,
              question_count: 0,
              include_patient_address: false,
              include_patient_dob: false,
              include_patient_medicare: false,
              include_patient_occupation: false,
              include_patient_reference_number: false,
              print_title: 'test',
            },
          };
      }
    },
    handleArchivedList: (state, { payload }) => {
      let newarr = state.archivedTemplateNotesList?.data?.filter((item) => item?.id !== payload);
      state.archivedTemplateNotesList.data = newarr;
    },
    handleActiveList: (state, { payload }) => {
      let newarr = state.activeTemplateNotesList?.data?.filter((item) => item?.id !== payload);
      state.activeTemplateNotesList.data = newarr;
    },
  },
  extraReducers: {
    ['treatmentNotesTemplates/AddTemplateNotes/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/TemplateNoteSettingUpdate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/UpdateTemplateNotes/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/GetActiveTemplateNotes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.activeTemplateNotesList = data;
      }
    },
    ['treatmentNotesTemplates/GetArchivedTemplateNotes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.archivedTemplateNotesList = data;
      }
    },
    ['treatmentNotesTemplates/DeleteTreatmentNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/RestoreTreatmentNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/ViewSingleTreatmentNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.treatmentNoteObj = data?.data;
      }
    },
    ['treatmentNotesTemplates/MultiBranchSpDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.multiBranchSpDocList = data?.data;
      }
    },
    ['treatmentNotesTemplates/TempNotePermission/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/AssignTemplateNotePermisson/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/DeleteTreatmentNoteBU/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['treatmentNotesTemplates/GetTreatmentNoteBUApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buNotesList = data?.data;
      }
    },
    ['treatmentNotesTemplates/TempNotePermissionView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tempNotePermissionObj = data?.data;
      }
    },
    ['treatmentNotesTemplates/TemplateNotePermisson/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const newArr =
          data?.data &&
          data?.data.length > 0 &&
          data?.data?.map((value) => {
            return {
              id: value?.id || '',
              business_unit_information: value?.business_unit_information || null,
              status: value?.status ? 'Active' : ' InActive',
              speciality: value?.speciality.map((item) => {
                return {
                  id: item.id || '',
                  speciality_id: item?.speciality_information || null,
                  doctor_id: item?.practitioner || [], // adding the Selected doctors over here
                  docList: item?.practitioner || [], // adding the doctor list over here
                  spList: [],
                };
              }),
            };
          });
        state.businessUnitPermissions = newArr;
      }
    },
  },
});

export const {
  handleTNSection,
  handleTNQuestion,
  handleTN,
  handleTreatmentNoteObj,
  removeBsPermissions,
  handleBsPermissions,
  handleBsPermissionsSubTbl,
  handleArchivedList,
  handleActiveList,
} = TreatmentNotesTemplatesSlice.actions;

export default TreatmentNotesTemplatesSlice.reducer;

// sections: [
//   {
//     name: '',
//     questions: [{ name: ' ', type: '' }],
//     description: '',
//   },
// ],
