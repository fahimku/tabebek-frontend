import React from 'react';
import { useState, useCallback } from 'react';
import update from 'immutability-helper';
import { Grid, MenuItem } from '@mui/material';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import SectionAccordion from './section-part/SectionAccordion';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { v4 as uuidv4 } from 'uuid';
import {
  AddTemplateNotes,
  TempNoteCode,
  UpdateTemplateNotes,
  ViewSingleTreatmentNote,
} from '../config/TreatmentNotesTemplatesApi';
import { useDispatch } from 'react-redux';
import TreatmentFormPrintSettings from './TreatmentFormPrintSettings';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useRef } from 'react';
import MuiSelect from 'src/components/form/MuiSelect';

export const newTempQstObj = () => ({
  id: uuidv4(),
  questionTitle: '',
  questionDescription: '',
  isShowQuestionDesc: false,
  qType: 'Single-Line Input',
  isRequired: false,
  questionAns: '',
  isShowDetail: false,
  details: '',
  termsAndConditions: '',

  isAttachBodyChart: false,
  bodyCharts: [],
  matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  matrixRowsArr: [{ id: 1, columns: Array(3).fill(false), name: '' }],

  radioBtnContent: [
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
  ],
  checkBoxContent: [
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
  ],
  dropDownContent: [
    {
      id: uuidv4(),
      isAdd: true,
      value: '',
    },
  ],
});

export const newTempObj = (type) => {
  return {
    id: uuidv4(),
    sectionTitle: '',
    sectionDescription: '',
    isShowSectionDesc: false,
    type: type || 'question',
    questionsContent: [newTempQstObj()],
  };
};

const tempState = [newTempObj()];

const AddUpdateTreatmentForm = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      template_name: '',
      template_type: '',
      template_code: null,
      include_patient_address: false,
      include_patient_dob: false,
      include_patient_medicare: false,
      include_patient_occupation: false,
      include_patient_reference_number: false,
      attach_service: false,
      attach_diagnosis: false,
      attach_body_charts: false,
    },
  });
  const [sectionContent, setSectionContent] = useState([]);

  useEffect(() => {
    if (id) {
      // if (fetchRef.current) return;
      // fetchRef.current = true;
      dispatch(ViewSingleTreatmentNote(id))
        .unwrap()
        .then(({ data: { data } }) => {
          console.log(JSON.parse(data?.content));
          setSectionContent(JSON.parse(data?.content));

          setValue('template_code', data?.template_code);
          setValue('template_ver', data?.version_code);
          setValue('template_name', data?.name);
          setValue('template_type', data?.template_type);
          setValue('include_patient_address', data?.include_patient_address);
          setValue('include_patient_dob', data?.include_patient_dob);
          setValue('include_patient_medicare', data?.include_patient_medicare);
          setValue('include_patient_occupation', data?.include_patient_occupation);
          setValue('include_patient_reference_number', data?.include_patient_reference_number);
          setValue('attach_service', data?.attach_service);
          setValue('attach_diagnosis', data?.attach_diagnosis);
          setValue('attach_body_charts', data?.attach_body_charts);
        });
    } else {
      if (fetchRef.current) return;
      fetchRef.current = true;
      dispatch(TempNoteCode())
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('template_code', data?.code);
          setValue('template_ver', 'V1');
        });
      setSectionContent(tempState);
    }
  }, []);

  // console.log('IGGGG', sectionContent);

  const renderCard = useCallback(
    (card, index) => {
      return (
        <SectionAccordion
          key={card.id}
          index={index}
          sectionItem={card}
          sectionContent={sectionContent}
          setSectionContent={setSectionContent}
          moveCard={moveCard}
        />
      );
    },
    [sectionContent]
  );

  const moveCard = useCallback((dragIndex, hoverIndex) => {
    setSectionContent((prevCards) => {
      return update(prevCards, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, prevCards[dragIndex]],
        ],
      });
    });
  }, []);

  const handleAddTemp = () => {
    setSectionContent((prevCards) => {
      return update(prevCards, {
        $push: [newTempObj()],
      });
    });
  };

  const handleSubmitForm = (data) => {
    var qCount = 0;
    sectionContent?.map((item) => {
      qCount += item?.questionsContent?.length;
    });

    console.log('sectionContent :::', data);

    const body = {
      id,
      obj: {
        name: data?.template_name,
        template_type: data?.template_type,
        content: sectionContent,
        section_count: sectionContent?.length || 0,
        question_count: qCount,
        print_title: 'Treatment note Template 111',
        template_code: data?.template_code,
        version_code: data?.template_ver,

        include_patient_address: data?.include_patient_address,
        include_patient_dob: data?.include_patient_dob,
        include_patient_medicare: data?.include_patient_medicare,
        include_patient_occupation: data?.include_patient_occupation,
        include_patient_reference_number: data?.include_patient_reference_number,

        attach_service: data?.attach_service,
        attach_diagnosis: data?.attach_diagnosis,
        attach_body_charts: data?.attach_body_charts,
      },
    };

    if (id) {
      var get2ndChar = Number(data?.template_ver?.split('V')[1]) + 1;
      body.obj.version_code = data?.template_ver?.slice(0, 1) + get2ndChar;
      dispatch(UpdateTemplateNotes(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // navigate(`/forms/update-treatement-note/${id}`, { replace: true });
          }
        });
    } else {
      dispatch(AddTemplateNotes(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // navigate(`/forms/update-treatement-note/${id}`, { replace: true });
          }
        });
    }
  };

  const templateTypeArr = [
    'For Intake Forms',
    'For Progress Notes',
    'For Template Planes',
    'For Other Documents',
    'For Summary',
    'For Policy',
    'For Assessment Form',
    'For Attendance',
  ];

  return (
    <>
      <Grid
        container
        component="form"
        noValidate
        spacing={3}
        marginBottom="2rem"
        onSubmit={handleSubmit((data) => handleSubmitForm(data))}
      >
        <Grid item xs={12}>
          <HeadTitle>
            <GoBack to="/forms/treatment-note-templates" />
            {!id ? 'New treatment note template' : 'Update treatment note template'}
          </HeadTitle>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="template_ver"
            label={t('Template Version')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="template_code"
            label={t('Template Code')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="template_name"
                label={t('Template Name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                name="template_type"
                label={t('Template Type')}
                isRequired={true}
                changeHandler={(newValue) => setValue('template_type', newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              >
                <MenuItem disabled value="">
                  Choose
                </MenuItem>
                {templateTypeArr?.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
          </Grid>
        </Grid>
        {console.log({ sectionContent })}

        <Grid item xs={12} md={8}>
          {sectionContent && sectionContent?.length > 0 && sectionContent?.map((card, i) => renderCard(card, i))}
        </Grid>
        <Grid item xs={12} md={8}>
          <MuiSubmitBtn
            type="button"
            variant="contained"
            marginLeft="0"
            text="Add Section"
            onClick={() => handleAddTemp()}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <TreatmentFormPrintSettings control={control} />
        </Grid>
        <Grid item xs={12} md={8} textAlign="right">
          <MuiSubmitBtn type="submit" variant="contained" marginLeft="0" text="Save Form" />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateTreatmentForm;
