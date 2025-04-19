import React from 'react';
import { useState, useCallback } from 'react';
import update from 'immutability-helper';

import { Grid, MenuItem, Fab, Zoom, Button, Skeleton, Dialog, Typography, Box } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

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
import { useParams } from 'react-router-dom';
import { useRef } from 'react';
import MuiSelect from 'src/components/form/MuiSelect';
import CfSectionAccordion from './consent-forms/CfSectionAccordion';
import { useNavigate } from 'react-router-dom';
import DynamicFieldNew from 'src/components/_external-pages/template-form/DynamicFieldNew';
import { GetSingleTreatmentNote } from 'src/features/clinical/config/ClinicalApi';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';

export const newConFrmTempQstObj = () => ({
  id: uuidv4(),
  questionTitle: '',
  questionTitleArabic: '',
  questionDescriptionArabic: '',
  longText: '',
  longTextArabic: '',
  isShowQuestionDesc: false,
  qType: 'Short Text',
  isRequired: false,
  questionAns: '',
  isShowDetail: false,
  details: '',
  detailsArabic: '',
  termsAndConditions: '',
  termsAndConditionsArabic: '',
  alignmentRdoOrChbx: 'horizontal',
  alignmentRdoOrChbxClmns: 3,
  matrixType: 'checkbox',
  matrixFirstRowName: "",
  radioBtnContent: [
    {
      id: uuidv4(),
      isAdd: true,
      value: '',
      valueArabic: '',
    },
    {
      id: uuidv4(),
      isAdd: true,
      value: '',
      valueArabic: '',
    },
    {
      id: uuidv4(),
      isAdd: false,
      valueArabic: '',
      value: '',
    },
    {
      id: uuidv4(),
      isAdd: false,
      value: 'None',
      value: 'None Arabic',
    },
    {
      id: uuidv4(),
      isAdd: false,
      value: 'Other',
      value: 'Other Arabic',
    },
  ],
  checkBoxContent: [
    {
      id: uuidv4(),
      isAdd: true,
      value: '',
      valueArabic: '',
      valueAns: false,
    },
    {
      id: uuidv4(),
      isAdd: true,
      value: '',
      valueArabic: '',
      valueAns: false,
    },
    {
      id: uuidv4(),
      isAdd: false,
      value: '',
      valueArabic: '',
      valueAns: false,
    },
    {
      id: uuidv4(),
      isAdd: false,
      value: 'None',
      valueArabic: 'None Arabic',
      valueAns: false,
    },
    {
      id: uuidv4(),
      isAdd: false,
      value: 'Other',
      valueArabic: 'Other Arabic',
      valueAns: false,
    },
  ],
  scaleRating: {
    lowestText: 'Worst',
    highestText: 'Best',
    min: 1,
    max: 10,
  },
});
export const newTempQstObj = () => ({
  id: uuidv4(),
  questionTitle: '',
  questionDescription: '',
  isShowQuestionDesc: false,
  qType: 'Short Text',
  inputLimit: 0,
  isRequired: false,
  questionAns: '',
  isShowDetail: false,
  details: '',
  termsAndConditions: '',
  isAttachBodyChart: false,
  bodyCharts: [],
  matrixType: 'checkbox',
  matrixFirstRowName: "",
  matrixColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  matrixRowsArr: [{ id: 1, columns: Array(3).fill(false), name: '' }],
  gridColumnsArr: ['Column 1', 'Column 2', 'Column 3'],
  gridRowsArr: [{ id: 1, columns: Array(2).fill(), name: '' }],
  signatureType: 'Type',
  signature: '',
  alignmentRdoOrChbx: 'horizontal',
  alignmentRdoOrChbxClmns: 3,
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
      subDropDownContent: [],
    },
  ],
  scaleRating: {
    lowestText: 'Worst',
    highestText: 'Best',
    min: 1,
    max: 10,
  },
});

export const newConFrmTempObj = () => {
  return [newConFrmTempQstObj()];
};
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

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const tempState = [newTempObj()];
const tempCfState = newConFrmTempObj();

const AddUpdateTreatmentForm = ({ setValue: setNextStep }) => {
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
      language: 'english',
    },
  });
  const [sectionContent, setSectionContent] = useState([]);

  const [isVisible, setIsVisible] = useState(false);
  const [isBottomVisible, setIsBottomVisible] = useState(true); // State to control Scroll to Bottom button visibility
  const [openPreview, setOpenPreview] = useState(false);
  const [templateData, setTemplateData] = useState();
  const [selectedTemplate, setSelectedTemplate] = useState();
  const [loading, setLoading] = useState(false);

  // const handleOpenPreview = (e) => {
  //     e.preventDefault();
  //     setOpenPreview(true);
  //     // setLoading(true);
  //     // dispatch(GetSingleTreatmentNote(id))
  //     // .unwrap()
  //     // .then(({ data: { data } }) => {
  //     //   if(data){
  //     //   if (typeof data?.content === 'object' && typeof data?.content !== 'string') {
  //     //     setSelectedTemplate(data?.content);
  //     //     setTemplateData(data);
  //     //   } else {
  //     //     setSelectedTemplate(JSON.parse(data?.content));
  //     //     setTemplateData(data);
  //     //   }
  //     // }
  //     //   setLoading(false);
  //     // });
  //   };

  // const handleClosePreview = () => {
  //   setOpenPreview(false);
  //   // setSelectedTemplate();
  //   // setTemplateData();
  // };
  // const skeletonView = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((item) => (
  //   <Grid item xs={12} key={item}>
  //     <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
  //   </Grid>
  // ));

  // const renderSection = useCallback(
  //   (card, index) => {
  //     return (
  //       <Box
  //           sx={{
  //             backgroundColor: '#fff',
  //             padding: 2,
  //             borderRadius: 2,
  //             minWidth: "70%",
  //             maxWidth: { xs: '100%', md: '80%', lg: '60%' },
  //             margin: '1rem auto',
  //             boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  //           }}
  //         >
  //         <DynamicFieldNew
  //           templateData={templateData}
  //           content={selectedTemplate}
  //           preview={true}
  //           // newTemplate={true}
  //           // onAddNewTemplate={true}
  //         />
  //         </Box>
  //     );
  //   },
  //   [selectedTemplate]
  // );
  // Extended toggleVisibility function
  const toggleVisibilityTop = () => {
    const scrolled = window.pageYOffset; // Current scroll position
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Show/hide "Scroll to Top" button
    setIsVisible(scrolled > 400);

    // Show/hide "Scroll to Bottom" button
    setIsBottomVisible(scrolled < scrollableHeight - 400); // Hide if close to bottom
  };

  // Handle scrolling
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  };
  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Attach the scroll listener
  useEffect(() => {
    window.addEventListener('scroll', toggleVisibilityTop);
    return () => window.removeEventListener('scroll', toggleVisibilityTop);
  }, []);

  useEffect(() => {
    if (id) {
      dispatch(ViewSingleTreatmentNote(id))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data?.content);
          // if (data?.content) {
          //   setSectionContent(data?.content);
          //   // setSectionContent(JSON.parse(data?.content));
          // } else {
          //   setSectionContent([]);
          // }

          if (typeof data?.content === 'object' && typeof data?.content !== 'string') {
            setSectionContent(data?.content);
            setSelectedTemplate(data?.content);
            setTemplateData(data);
            // FOR PREVIOUS CONSENT FORMS UPLOAD
            // setSectionContent([
            //   {
            //     id: '',
            //     sectionTitle: 'Consent Form',
            //     sectionDescription: null,
            //     isShowSectionDesc: false,
            //     type: 'question',
            //     questionsContent: data?.content,
            //   },
            // ]);
          } else {
            setSectionContent(JSON.parse(data?.content));
            setSelectedTemplate(JSON.parse(data?.content));
            setTemplateData(data);
          }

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
          setValue('language', data?.language || 'english');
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
          language={watch('language')}
        />
      );
      // return watch('template_type') === 'For Consent' || watch('template_type') === 'For Attendance' ? (
      //   <></>
      // ) : (
      //   <SectionAccordion
      //     key={card.id}
      //     index={index}
      //     sectionItem={card}
      //     sectionContent={sectionContent}
      //     setSectionContent={setSectionContent}
      //     moveCard={moveCard}
      //     language={watch("language")}
      //   />
      // );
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

    const body = {
      id,
      obj: {
        name: data?.template_name,
        template_type: data?.template_type,
        content: sectionContent,
        section_count: sectionContent?.length || 0,
        question_count: qCount,
        // data?.template_type === 'For Consent' || data?.template_type === 'For Attendance'
        //   ? sectionContent?.length
        //   : qCount,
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
        language: data?.language,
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
            // setNextStep((o) => o + 1);
            navigate(`/forms/update-treatement-note/${data?.id}`, { replace: true });
          }
        });
    }
  };

  const templateTypeArr = [
    'For Intake Forms',
    'For Progress Notes',
    // 'For Template Planes', Before used type
    'For Treatment Plans',
    'For Other Documents',
    'For Summary',
    'For Policy',
    'For Assessment Form',
    'For Attendance',
    'For Consent',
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
        <Grid item xs={12} md={5}>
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
        <Grid item xs={12} md={5}>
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
        <Grid item xs={12} md={2}>
          <Button
            variant="contained"
            color="primary"
            data-html2canvas-ignore
            // onClick={handleOpenPreview}
            onClick={() => {
              window.open(`/preview-template-form/${id}`);
            }}
          >
            {t('preview')}
          </Button>
        </Grid>
        <Grid item xs={12} md={10}>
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
                changeHandler={(newValue) => {
                  // setSectionContent(
                  //   // newValue === 'For Consent' || newValue === 'For Attendance' ? tempCfState : tempState
                  //   tempState
                  // );
                  setValue('template_type', newValue);
                }}
                control={control}
                rules={{
                  required: true,
                }}
              >
                <MenuItem disabled value="">
                  {t('choose')}
                </MenuItem>
                {templateTypeArr?.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                label={t('Select Language')}
                changeHandler={(newValue) => {
                  setValue('language', newValue);
                }}
                name="language"
                control={control}
                rules={{
                  required: false,
                }}
              >
                <MenuItem value={'english'}>{'English'}</MenuItem>
                <MenuItem value={'arabic'}>{'Arabic'}</MenuItem>
                <MenuItem value={'both'}>{'English & Arabic'}</MenuItem>
              </MuiSelect>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={10}>
          {/* {watch('template_type') === 'For Consent' || watch('template_type') === 'For Attendance' ? (
            <CfSectionAccordion
              // key={card.id}
              // index={index}
              // sectionItem={card}
              sectionContent={sectionContent}
              setSectionContent={setSectionContent}
              moveCard={moveCard}
            />
          ) : ( */}
          {sectionContent && sectionContent?.length > 0 && sectionContent?.map((card, i) => renderCard(card, i))}
          {/* )} */}
        </Grid>
        {/* {(watch('template_type') !== 'For Consent' || watch('template_type') !== 'For Attendance') && ( */}
        <Grid item xs={12} md={10}>
          <MuiSubmitBtn
            type="button"
            variant="contained"
            marginLeft="0"
            text={t('add_section')}
            onClick={() => handleAddTemp()}
          />
        </Grid>
        {/* )} */}
        {/* <Grid item xs={12} md={10}>
          <TreatmentFormPrintSettings control={control} />
        </Grid> */}
        <Grid item xs={12} md={10} textAlign="right">
          <MuiSubmitBtn type="submit" variant="contained" marginLeft="0" text={t('save_form')} />
        </Grid>
      </Grid>
      {/* Scroll to Top Button */}
      <Zoom in={isVisible}>
        <Fab
          color="primary"
          size="medium"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 1000,
          }}
        >
          <KeyboardArrowUpIcon sx={{ fontSize: '2rem' }} />
        </Fab>
      </Zoom>
      <Zoom in={isBottomVisible}>
        <Fab
          color="primary"
          size="medium"
          onClick={scrollToBottom}
          sx={{
            position: 'fixed',
            top: 97.5,
            right: 20,
            zIndex: 1000,
          }}
        >
          <KeyboardArrowUpIcon sx={{ fontSize: '2rem', transform: 'rotate(180deg)' }} />
        </Fab>
      </Zoom>
      {/* <Dialog
        fullScreen
        open={openPreview}
        onClose={handleClosePreview}
        TransitionComponent={Transition}
      >
        <AppBar sx={{ position: 'relative' }}>
          <Toolbar>     
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">{templateData?.name}
            </Typography>
            <Button autoFocus color="inherit" onClick={handleClosePreview}>
              <CloseIcon />
            </Button>
          </Toolbar>
        </AppBar>
        <Box>
           {loading ? skeletonView : templateData && renderSection(templateData) }
        </Box>
      </Dialog> */}
    </>
  );
};

export default AddUpdateTreatmentForm;
