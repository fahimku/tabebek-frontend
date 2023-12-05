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
    activeTemplateNotesList: [],
    archivedTemplateNotesList: [],
  },
  reducers: {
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
  },
});

export const {
  handleTNSection,
  handleTNQuestion,
  handleTN,
  handleTreatmentNoteObj,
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
