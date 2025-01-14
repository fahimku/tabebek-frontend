import React from 'react';
import { Divider, Grid, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiSelect from '../../../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MultipleChoiceFormate from './MultipleChoiceFormate';
import ParagraphTextFormate from './ParagraphTextFormate';
import CheckBoxFormate from './CheckBoxFormate';
import { useDispatch, useSelector } from 'react-redux';
import { handleTreatmentNoteObj } from '../config/TreatmentNotesTemplatesSlice';

const chooseTypeList = [
  {
    type: 'text',
    value: 'Single line text',
  },
  {
    type: 'paragraph',
    value: 'Paragraph text',
  },
  {
    type: 'radiobuttons', 
    value: 'Multiple choice',
  },
  {
    type: 'checkboxes',
    value: 'Checkboxes',
  },
  {
    type: 'date',
    value: 'Date',
  },
  // {
  //   type: 'bodycharts',
  //   value: 'Body chart',
  // },
];

const AddNewTemplateSection = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { treatmentNoteObj } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { content } = treatmentNoteObj;

  const handleDeleteSection = (sectionIndex) => {
    dispatch(
      handleTreatmentNoteObj({
        index: sectionIndex,
        type: 'delete_section',
      })
    );
  };

  const handleSecDesc = (sectionIndex, item) => {
    dispatch(
      handleTreatmentNoteObj({
        index: sectionIndex,
        isDesc: item?.description !== '!12@' && item?.description ? true : false,
        type: 'is_sec_desc',
      })
    );
  };

  const handleAddQuestion = (secItem, index2) => {
    dispatch(
      handleTreatmentNoteObj({
        sectionIndex: index2,
        type: 'add_new_question',
      })
    );

    const quesLength = secItem?.questions?.length;
    console.log(quesLength, watch(`question_title_${index2}_${quesLength}`));

    setValue(`question_title_${index2}_${quesLength}`, '');
    setValue(`choose_type_${index2}_${quesLength}`, '');

    setValue(`para_answer_${index2}_${quesLength}`, '');
    // setValue(`other_type_${index2}_${quesLength}`, false);
    // setValue(`multiple_type_${index2}_${quesLength}_${ansIndex}`, '');
    // setValue(`other_type_${index2}_${quesLength}`, false);
    // setValue(`checkbox_type_${index2}_${quesLength}_${ansIndex}`, '');

    // secItem?.questions?.map((quesItem, quesindex) => {
    //   if (quesItem?.type === 'paragraph') {
    //   } else if (quesItem?.type === 'radiobuttons') {
    //     quesItem?.answer?.forEach((_, ansIndex) => {
    //     });
    //   } else if (quesItem?.type === 'checkboxes') {
    //     quesItem?.answer?.forEach((_, ansIndex) => {
    //     });
    //   }
    // });
  };

  const handleDeleteQuestion = (quesItem, index1, index2) => {
    

    var sectionArr = content?.sections?.map((item, index) =>
      index === index2
        ? {
            ...item,
            questions: item?.questions?.filter((_, index) => index !== index1),
          }
        : item
    );
    dispatch(
      handleTreatmentNoteObj({
        newSecArr: sectionArr,
        type: 'delete_question',
      })
    );


    // setValue(`question_title_${index2}_${index1}`, '');
    // setValue(`choose_type_${index2}_${index1}`, '');

    // if (quesItem?.type === 'paragraph') {
    //   setValue(`para_answer_${sectionIndex}_${quesindex}`, '');
    // } else if (quesItem?.type === 'radiobuttons') {
    //   setValue(`other_type_${sectionIndex}_${quesindex}`, false);
    //   quesItem?.answer?.forEach((_, ansIndex) => {
    //     setValue(`multiple_type_${sectionIndex}_${quesindex}_${ansIndex}`, '');
    //   });
    // } else if (quesItem?.type === 'checkboxes') {
    //   setValue(`other_type_${sectionIndex}_${quesindex}`, false);
    //   quesItem?.answer?.forEach((_, ansIndex) => {
    //     setValue(`checkbox_type_${sectionIndex}_${quesindex}_${ansIndex}`, '');
    //   });
    // }
  };

  const handleChooseType = (newValue, sectionIndex, index) => {
    dispatch(
      handleTreatmentNoteObj({
        index,
        selectType: newValue,
        sectionIndex,
        type: 'choose_type',
      })
    );
  };
  // console.log(content.sections);

  return (
    <>
      {content?.sections?.map((item, sectionIndex) => {
        return (
          <Grid container spacing={2} key={sectionIndex} sx={formStyle}>
            <Grid item xs={12} md={8} lg={9} className="head1">
              <MuiTextField
                name={`template_title_${sectionIndex}`}
                label={t('section title')}
                bgColor="#fff"
                inputValue={item?.name}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4} lg={3} className="head2">
              <MuiSubmitBtn
                type="button"
                text="remove section"
                width="8rem"
                variant="contained"
                onClick={() => handleDeleteSection(sectionIndex)}
              />
            </Grid>
            <Grid item xs={12} pr="1rem">
              {item?.description !== '!12@' && item?.description && (
                <MuiTextField
                  name={`template_desc_${sectionIndex}`}
                  label={t('section description')}
                  rows={3}
                  multiline={true}
                  inputValue={item?.description}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              <Typography sx={descStyle} onClick={() => handleSecDesc(sectionIndex, item)}>
                {item?.description !== '!12@' && item?.description
                  ? 'Remove section description'
                  : 'Add section description'}
              </Typography>
            </Grid>
            <Divider className="hLine" />
            {item?.questions?.map((quesItem, questIndex) => {
              return (
                <>
                  <Grid item xs={11} md={6} key={questIndex}>
                    <MuiTextField
                      name={`question_title_${sectionIndex}_${questIndex}`}
                      label={t('question title')}
                      isRequired={true}
                      inputValue={quesItem?.name}
                      control={control}
                      rules={{
                        required: 'please add question title',
                      }}
                    />
                  </Grid>
                  <Grid item xs={11} md={3} textAlign="center">
                    <MuiSelect
                      name={`choose_type_${sectionIndex}_${questIndex}`}
                      label={t('choose type')}
                      defaultValue={quesItem?.type || 'Select'}
                      changeHandler={(newValue) => handleChooseType(newValue, sectionIndex, questIndex)}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    >
                      {chooseTypeList?.map((item) => (
                        <MenuItem value={item?.type}>{item?.value}</MenuItem>
                      ))}
                    </MuiSelect>
                  </Grid>
                  <Grid item xs={11} md={3} textAlign="center">
                    <MuiSubmitBtn
                      type="button"
                      text="remove question"
                      width="8rem"
                      onClick={() => handleDeleteQuestion(quesItem, questIndex, sectionIndex)}
                    />
                  </Grid>
                  <Grid item xs={12} pr="1.4rem">
                    <Grid container spacing={1} paddingLeft={5}>
                      {watch(`choose_type_${sectionIndex}_${questIndex}`) === 'paragraph' && (
                        <ParagraphTextFormate control={control} sectionIndex={sectionIndex} questIndex={questIndex} />
                      )}
                      {watch(`choose_type_${sectionIndex}_${questIndex}`) === 'radiobuttons' && (
                        <MultipleChoiceFormate
                          control={control}
                          questionObj={quesItem}
                          sectionIndex={sectionIndex}
                          questionIndex={questIndex}
                        />
                      )}
                      {watch(`choose_type_${sectionIndex}_${questIndex}`) === 'checkboxes' && (
                        <CheckBoxFormate
                          control={control}
                          questionObj={quesItem}
                          sectionIndex={sectionIndex}
                          questionIndex={questIndex}
                        />
                      )}
                    </Grid>
                  </Grid>
                  <Divider className="hLine" />
                </>
              );
            })}
            <Grid item xs={12} className="footer">
              <MuiSubmitBtn
                type="button"
                text="add question"
                variant="contained"
                onClick={() => handleAddQuestion(item, sectionIndex)}
              />
            </Grid>
          </Grid>
        );
      })}
    </>
  );
};

export default AddNewTemplateSection;

const descStyle = {
  color: (t) => t.palette.primary.main,
  textDecoration: 'underline',
  cursor: 'pointer',
};

const formStyle = {
  boxShadow:
    'rgba(95, 116, 141, 0.03) 0px 2px 1px -1px, rgba(95, 116, 141, 0.04) 0px 1px 1px 0px, rgba(95, 116, 141, 0.08) 0px 1px 3px 0px',
  backgroundColor: '#fff',
  margin: 'auto',
  width: '100%',
  marginBottom: '1rem',
  borderRadius: '5px',

  '& .head1': {
    backgroundColor: '#deeef3',
    borderTopLeftRadius: '5px',
    paddingBottom: '.5rem',
    textAlign: 'center',
    paddingRight: { xs: '10px' },
  },
  '& .head2': {
    backgroundColor: '#deeef3',
    borderTopRightRadius: { xs: '0', md: '5px' },
    paddingBottom: '1rem',
    textAlign: 'center',
  },
  '& .footer': {
    backgroundColor: '#deeef3',
    borderRadius: '0 0 5px 5px',
    paddingBottom: '1rem',
    marginTop: '1rem',
  },
  '& .hLine': {
    width: '100%',
    margin: '1rem 0',
  },
};
