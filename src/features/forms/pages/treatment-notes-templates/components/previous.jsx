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
import DropdownFormate from './DropdownFormate';

const AddNewTemplateSection = ({ section, index }) => {
  const dispatch = useDispatch();
  const sectionIndex = index;

  const handleDeleteSection = () => {
    dispatch(
      handleTreatmentNoteObj({
        index,
        type: 'delete_section',
      })
    );
  };

  const handleSecDesc = () => {
    dispatch(
      handleTreatmentNoteObj({
        index,
        isDesc: section?.description !== '!12@' && section?.description ? true : false,
        type: 'is_sec_desc',
      })
    );
  };

  const handleAddQuestion = () => {
    dispatch(
      handleTreatmentNoteObj({
        index,
        sectionIndex,
        type: 'add_new_question',
      })
    );
  };

  const handleDeleteQuestion = () => {
    dispatch(
      handleTreatmentNoteObj({
        index,
        sectionIndex,
        type: 'delete_question',
      })
    );
  };

  return (
    <>
      <Grid container spacing={2} key={index} sx={formStyle}>
        <Grid item xs={12} md={10} className="head1">
          <MuiTextField
            name="template_name"
            label={t('section title')}
            bgColor="#fff"
            inputValue={section?.name || ''}
            changehandler={(newValue) =>
              dispatch(
                handleTreatmentNoteObj({
                  index,
                  name: newValue,
                  type: 'section_title',
                })
              )
            }
          />
        </Grid>
        <Grid item xs={12} md={2} className="head2">
          <MuiSubmitBtn text="remove section" width="8rem" variant="contained" onClick={() => handleDeleteSection()} />
        </Grid>
        <Grid item xs={12} pr="1rem">
          {section?.description !== '!12@' && section?.description && (
            <MuiTextField
              label={t('section description')}
              rows={3}
              multiline={true}
              inputValue={section?.description}
              changehandler={(newValue) =>
                dispatch(
                  handleTreatmentNoteObj({
                    index,
                    desc: newValue,
                    type: 'section_desc',
                  })
                )
              }
            />
          )}
          <Typography sx={descStyle} onClick={() => handleSecDesc()}>
            {section?.description !== '!12@' && section?.description
              ? 'Remove section description'
              : 'Add section description'}
          </Typography>
        </Grid>
        <Divider className="hLine" />
        {section?.questions?.map((item, index) => (
          <>
            <Grid item xs={12} md={8} key={index}>
              <MuiTextField
                label={t('question title')}
                inputValue={item?.name}
                changehandler={(newValue) => {
                  dispatch(
                    handleTreatmentNoteObj({
                      index,
                      name: newValue,
                      sectionIndex,
                      type: 'question_title',
                    })
                  );
                }}
              />
            </Grid>
            <Grid item xs={6} md={2} textAlign="center">
              <MuiSelect
                label={t('choose type')}
                value={item?.type}
                changeHandler={(newValue) =>
                  dispatch(
                    handleTreatmentNoteObj({
                      index,
                      selectType: newValue,
                      sectionIndex,
                      type: 'choose_type',
                    })
                  )
                }
              >
                {chooseTypeList?.map((item) => (
                  <MenuItem value={item?.type}>{item?.value}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={6} md={2} textAlign="center">
              <MuiSubmitBtn text="remove question" width="8rem" onClick={() => handleDeleteQuestion()} />
            </Grid>
            <Grid item xs={12} pr="1.4rem">
              <Grid container spacing={1} paddingLeft={5}>
                {item?.type === 'paragraph' && (
                  <ParagraphTextFormate questionObj={item} questionIndex={index} sectionIndex={sectionIndex} />
                )}
                {item?.type === 'radiobuttons' && (
                  <MultipleChoiceFormate questionObj={item} questionIndex={index} sectionIndex={sectionIndex} />
                )}
                {item?.type === 'checkboxes' && (
                  <CheckBoxFormate questionObj={item} questionIndex={index} sectionIndex={sectionIndex} />
                )}
               
              </Grid>
            </Grid>
            <Divider className="hLine" />
          </>
        ))}
        <Grid item xs={12} className="footer">
          <MuiSubmitBtn text="add question" variant="contained" onClick={() => handleAddQuestion()} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddNewTemplateSection;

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
  {
    type: 'bodycharts',
    value: 'Body chart',
  },
];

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
    borderTopRightRadius: { xs: '5px', md: '0' },
    paddingBottom: '1rem',
    textAlign: 'center',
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
