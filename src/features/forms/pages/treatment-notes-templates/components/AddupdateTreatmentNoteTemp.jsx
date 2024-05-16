import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import GoBack from '../../../../../components/ui/GoBack';
import { HeadTitle } from '../../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import AddNewTemplateSection from './AddNewTemplateSection';
import { useDispatch, useSelector } from 'react-redux';
import { handleTreatmentNoteObj } from '../config/TreatmentNotesTemplatesSlice';
import { useForm } from 'react-hook-form';
import { AddTemplateNotes, UpdateTemplateNotes, ViewSingleTreatmentNote } from '../config/TreatmentNotesTemplatesApi';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const radioBtnContent = [
  {
    id: uuidv4(),
    isAdd: true,
    value: '',
  },
  {
    id: uuidv4(),
    isAdd: true,
    value: '',
  },
  {
    id: uuidv4(),
    isAdd: false,
    value: '',
  },
  {
    id: uuidv4(),
    isAdd: false,
    value: 'None',
  },
  {
    id: uuidv4(),
    isAdd: false,
    value: 'Other',
  },
];
const checkBoxContent = [
  {
    id: uuidv4(),
    isAdd: true,
    value: '',
    valueAns: false,
  },
  {
    id: uuidv4(),
    isAdd: true,
    value: '',
    valueAns: false,
  },
  {
    id: uuidv4(),
    isAdd: false,
    value: '',
    valueAns: false,
  },
  {
    id: uuidv4(),
    isAdd: false,
    value: 'None',
    valueAns: false,
  },
  {
    id: uuidv4(),
    isAdd: false,
    value: 'Other',
    valueAns: false,
  },
];
const dropDownContent = [
  {
    id: uuidv4(),
    isAdd: true,
    value: '',
  },
];

const AddupdateTreatmentNoteTemp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const dataFetchRef = useRef(false);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      template_name: '',
      include_patient_address: false,
      include_patient_dob: false,
      include_patient_medicare: false,
      include_patient_occupation: false,
      include_patient_reference_number: false,
    },
  });
  const { treatmentNoteObj } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { content } = treatmentNoteObj;
  // console.log(content);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;

    if (id) {
      dispatch(ViewSingleTreatmentNote(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('template_name', data?.name);
          setValue('include_patient_address', data?.include_patient_address);
          setValue('include_patient_dob', data?.include_patient_dob);
          setValue('include_patient_medicare', data?.name);
          setValue('include_patient_occupation', data?.include_patient_occupation);
          setValue('include_patient_reference_number', data?.include_patient_reference_number);

          data?.content?.sections?.forEach((item, sectionIndex) => {
            setValue(`template_title_${sectionIndex}`, item?.name);
            setValue(`template_desc_${sectionIndex}`, item?.description);

            item?.questions?.forEach((quesItem, quesindex) => {
              setValue(`question_title_${sectionIndex}_${quesindex}`, quesItem?.name);
              setValue(`choose_type_${sectionIndex}_${quesindex}`, quesItem?.type);

              if (quesItem?.type === 'paragraph') {
                setValue(`para_answer_${sectionIndex}_${quesindex}`, quesItem?.answer);
              } else if (quesItem?.type === 'radiobuttons') {
                setValue(`other_type_${sectionIndex}_${quesindex}`, item?.other?.enabled);
                quesItem?.answer?.forEach((item, ansIndex) => {
                  setValue(`multiple_type_${sectionIndex}_${quesindex}_${ansIndex}`, item?.value);
                });
              } else if (quesItem?.type === 'checkboxes') {
                setValue(`other_type_${sectionIndex}_${quesindex}`, item?.other?.enabled);
                quesItem?.answer?.forEach((item, ansIndex) => {
                  setValue(`checkbox_type_${sectionIndex}_${quesindex}_${ansIndex}`, item?.value);
                });
              }
            });
          });
        });
    }
  }, []);

  const handleSection = () => {
    dispatch(
      handleTreatmentNoteObj({
        type: 'add_section',
      })
    );
  };

  const handleSubmitForm = () => {
    let newarr = [];
    let qCount = 0;
    // content?.sections?.forEach((item, sectionIndex) => {
    //   let newquesarr = [];
    //   let newansarr = [];
    //   item?.questions?.forEach((quesItem, quesindex) => {
    //     questionCount++;
    //     let chooseType = watch(`choose_type_${sectionIndex}_${quesindex}`);
    //     if (chooseType === undefined || chooseType === 'Select' || chooseType === 'text') {
    //       newquesarr.push({
    //         name: watch(`question_title_${sectionIndex}_${quesindex}`),
    //         type: chooseType,
    //       });
    //     } else if (chooseType === 'paragraph') {
    //       newquesarr.push({
    //         name: watch(`question_title_${sectionIndex}_${quesindex}`),
    //         type: chooseType,
    //         answer: watch(`para_answer_${sectionIndex}_${quesindex}`),
    //       });
    //     } else if (chooseType === 'radiobuttons') {
    //       quesItem?.answer?.forEach((_, ansIndex) => {
    //         newansarr.push({
    //           value: watch(`multiple_type_${sectionIndex}_${quesindex}_${ansIndex}`),
    //         });
    //       });

    //       newquesarr.push({
    //         name: watch(`question_title_${sectionIndex}_${quesindex}`),
    //         type: chooseType,
    //         other: quesItem?.other,
    //         answer: newansarr,
    //       });
    //       newansarr = [];
    //     } else if (chooseType === 'checkboxes') {
    //       quesItem?.answer?.forEach((_, ansIndex) => {
    //         newansarr.push({
    //           value: watch(`checkbox_type_${sectionIndex}_${quesindex}_${ansIndex}`),
    //         });
    //       });

    //       newquesarr.push({
    //         name: watch(`question_title_${sectionIndex}_${quesindex}`),
    //         type: chooseType,
    //         other: quesItem?.other,
    //         answer: newansarr,
    //       });
    //       newansarr = [];
    //     } else if (chooseType === 'date') {
    //       newquesarr.push({
    //         name: watch(`question_title_${sectionIndex}_${quesindex}`),
    //         type: chooseType,
    //         answer: '',
    //       });
    //     }
    //   });
    //   newarr.push({
    //     name: watch(`template_title_${sectionIndex}`),
    //     description: watch(`template_desc_${sectionIndex}`),
    //     questions: newquesarr,
    //   });
    // });

    // content?.sections?.map((item) => {
    //   qCount += item?.questionsContent?.length;
    //   newarr.push(item);
    // });

    content?.sections?.forEach((item, sectionIndex) => {
      let newquesarr = [];
      let newansarr = [];
      qCount += item?.questions?.length;
      item?.questions?.forEach((quesItem, quesindex) => {
        let chooseType = watch(`choose_type_${sectionIndex}_${quesindex}`);
        if (chooseType === undefined || chooseType === 'Select' || chooseType === 'text') {
          newquesarr.push({
            id: uuidv4(),
            questionTitle: watch(`question_title_${sectionIndex}_${quesindex}`),
            qType: 'Single-Line Input',
            isRequired: false,
            questionAns: null,
            radioBtnContent: radioBtnContent,
            checkBoxContent: checkBoxContent,
            dropDownContent: dropDownContent,
          });
        } else if (chooseType === 'paragraph') {
          newquesarr.push({
            id: uuidv4(),
            questionTitle: watch(`question_title_${sectionIndex}_${quesindex}`),
            qType: 'Long Text',
            isRequired: false,
            questionAns: null,
            radioBtnContent: radioBtnContent,
            checkBoxContent: checkBoxContent,
            dropDownContent: dropDownContent,
          });
        } else if (chooseType === 'radiobuttons') {
          quesItem?.answer?.forEach((_, ansIndex) => {
            newansarr.push({
              id: uuidv4(),
              isAdd: true,
              value: watch(`multiple_type_${sectionIndex}_${quesindex}_${ansIndex}`),
            });
          });
          if (quesItem?.other) {
            newansarr.push({
              id: uuidv4(),
              isAdd: true,
              value: 'Other',
            });
          }

          newquesarr.push({
            id: uuidv4(),
            questionTitle: watch(`question_title_${sectionIndex}_${quesindex}`),
            qType: 'Radio Button Group',
            isRequired: false,
            questionAns: null,
            radioBtnContent: newansarr,
            checkBoxContent: checkBoxContent,
            dropDownContent: dropDownContent,
          });
          newansarr = [];
        } else if (chooseType === 'checkboxes') {
          quesItem?.answer?.forEach((_, ansIndex) => {
            newansarr.push({
              id: uuidv4(),
              isAdd: true,
              value: watch(`checkbox_type_${sectionIndex}_${quesindex}_${ansIndex}`),
              valueAns: true,
            });
          });
          if (quesItem?.other?.enabled) {
            newansarr.push({
              id: uuidv4(),
              isAdd: true,
              value: true,
              valueAns: true,
            });
          }

          newquesarr.push({
            id: uuidv4(),
            questionTitle: watch(`question_title_${sectionIndex}_${quesindex}`),
            qType: 'Checkboxes',
            isRequired: false,
            questionAns: null,
            radioBtnContent: radioBtnContent,
            checkBoxContent: newansarr,
            dropDownContent: dropDownContent,
          });
          newansarr = [];
        } else if (chooseType === 'date') {
          newquesarr.push({
            id: uuidv4(),
            questionTitle: watch(`question_title_${sectionIndex}_${quesindex}`),
            qType: 'Date',
            isRequired: false,
            questionAns: null,
            radioBtnContent: radioBtnContent,
            checkBoxContent: checkBoxContent,
            dropDownContent: dropDownContent,
          });
        }
      });
      newarr.push({
        id: uuidv4(),
        sectionTitle: watch(`template_title_${sectionIndex}`),
        questionsContent: newquesarr,
      });
    });

    // console.log(newarr,qCount);

    const body = {
      id,
      obj: {
        name: watch('template_name'),
        content: newarr,
        section_count: newarr?.length || 0,
        question_count: qCount,
        print_title: 'Treatment note Template',
        template_code: '',
        version_code: 'Version 1',
        include_patient_address: watch('include_patient_address'),
        include_patient_dob: watch('include_patient_dob'),
        include_patient_medicare: watch('include_patient_medicare'),
        include_patient_occupation: watch('include_patient_occupation'),
        include_patient_reference_number: watch('include_patient_reference_number'),
      },
    };

    dispatch(AddTemplateNotes(body?.obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/forms/treatment-note-templates');
        }
      });

    // if (content?.sections?.length !== 0) {
    //   if (id) {
    //     dispatch(UpdateTemplateNotes(body))
    //       .unwrap()
    //       .then(({ data }) => {
    //         if (data?.success) {
    //           dispatch(
    //             handleTreatmentNoteObj({
    //               type: 'empty_obj',
    //             })
    //           );
    //           navigate('/forms/treatment-note-templates');
    //         }
    //       });
    //   } else {
    //     dispatch(AddTemplateNotes(body?.obj))
    //       .unwrap()
    //       .then(({ data }) => {
    //         if (data?.success) {
    //           dispatch(
    //             handleTreatmentNoteObj({
    //               type: 'empty_obj',
    //             })
    //           );
    //           navigate('/forms/treatment-note-templates');
    //         }
    //       });
    //   }
    // } else {
    //   toast.warn('please add at least one section to your template.');
    // }

    // obj: {
    //   name: watch('template_name'),
    //   content: { sections: newarr },
    //   section_count: content?.sections?.length || 0,
    //   question_count: questionCount,
    //   print_title: 'Treatment note Template',
    //   include_patient_address: watch('include_patient_address'),
    //   include_patient_dob: watch('include_patient_dob'),
    //   include_patient_medicare: watch('include_patient_medicare'),
    //   include_patient_occupation: watch('include_patient_occupation'),
    //   include_patient_reference_number: watch('include_patient_reference_number'),
    // },
  };

  return (
    <>
      <Grid
        container
        component="form"
        noValidate
        spacing={2}
        marginBottom="2rem"
        onSubmit={handleSubmit((data) => handleSubmitForm(data))}
      >
        <Grid item xs={12}>
          <HeadTitle>
            <GoBack to="/forms/treatment-note-templates" />
            {t('New treatment note template')}
          </HeadTitle>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="template_name"
            label={t('template name')}
            isRequired={true}
            control={control}
            rules={{
              required: 'Please add template name',
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <HeadTitle>{t('Template notes')}</HeadTitle>
        </Grid>
        <Grid item xs={12} lg={9} xl={6}>
          <AddNewTemplateSection control={control} watch={watch} setValue={setValue} />
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn type="button" variant="contained" text="add section" onClick={() => handleSection()} />
        </Grid>
        <Grid item xs={12}>
          <HeadTitle>{t('Printing settings')}</HeadTitle>
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_address"
            label="show the patient's address"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_dob"
            label="show the patient's date of birth"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_medicare"
            label="show the patient's medicare number"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_reference_number"
            label="show the patient's reference number"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_occupation"
            label="show the patient's occupation"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={9} xl={6} textAlign="right">
          <MuiSubmitBtn
            type="submit"
            variant="contained"
            text={id ? 'update template' : 'save template'}
            //  onClick={(e) => handleSubmitForm(e)}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdateTreatmentNoteTemp;
