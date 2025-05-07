import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, CircularProgress, FormControlLabel, Grid, IconButton, Radio, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { GetTreatmentNotes, SinglePatientApt, TemplateNoteSearch } from 'src/features/clinical/config/ClinicalApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiRadioBtn from 'src/components/form/MuiRadioBtn';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import {
  CreatePatientTreatmentNote,
  GetPatientSingleTreatmentNote,
  GetPatientTemplateNotes,
  UpdatePatientTreatmentNote,
} from '../../config/PatientApi';
import { toast } from 'react-toastify';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { debounceFunc } from 'src/constants/helper';
import { handlePatientTreatmentForm } from '../../config/PatientSlice';
import RefreshIcon from '@mui/icons-material/Refresh';
import TemplateSignatureForm from 'src/components/_external-pages/template-form/templateSignatureForm';
// import { InvoiceToolbar } from './treatmentnote-print';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ApptFormsSearch, AssignPatientTemplateToAppt } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import DynamicFieldNew from 'src/components/_external-pages/template-form/DynamicFieldNew';
import { GetApptStaff } from '../../../schedules/add-update-appt/config/AddUpdateApptApi';

const PatientTreatmentForm = ({ watch, control, reset, setIsCreate }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const dataFetchRef = useRef(false);
  const { singlePatientAptList, templateNoteSearchList,SingleAptClinicObj  } = useSelector((state) => state.ClinicalSlice);
  const { patientSingleTreatmentNote, singleNoteId } = useSelector((state) => state.PatientSlice);
  const {attendanceFormsList } = useSelector((state) => state.ApptFormsSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;  

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [searchObj, setSearchObj] = useState(null);
  const [aptLoading, setAptLoading] = useState(false);
  const [aptsearch, setAptSearch] = useState('');
  const [aptsearchObj, setAptSearchObj] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(); 
  const [templateData, setTemplateData] = useState(); 
  const [practitionerList, setPractitionerList] = useState([]); 
  const [practitionerSearch, setPractitionerSearch] = useState('');
  const [practitionerSearchObj, setPractitionerSearchObj] = useState(null);
  const [practitionerLoading, setPractitionerLoading] = useState(false);


  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    if (!singleNoteId) {
      setPractitionerLoading(true);
      dispatch(GetApptStaff()).then((res) => {
        if(res.payload.data.success) {
          setPractitionerList(res.payload.data.data)
          setPractitionerLoading(false);
          setAptLoading(true);
          dispatch(
            SinglePatientApt({
            patient_id: id,
            text: '',
            staff_id: ''
          })).then((res) => {
            if(res.payload.data.success) {
              setAptLoading(false);
              // setAptSearchObj(res.payload.data.data[0]);
            } 
          })
          // dispatch(
          //   ApptFormsSearch({ 
          //     business_unit_id: aptsearchObj?.business_unit || '',
          //     staff_id: aptsearchObj?.staff_id || '',
          //     speciality_id: aptsearchObj?.speciality_id || '',
          //     patient_id: id,
          //     appointment_id: aptsearchObj?.id || "",
          //     search: '',
          //     template_type: '',
          //     start_point: 0,
          //     limit: 100000,
          //   })
          // );
        } 
      })
  }
    // dispatch(TemplateNoteSearch(''));
    // if (!singleNoteId) {
    //   dispatch(
    //     ApptFormsSearch({ 
    //       business_unit_id: '',
    //       staff_id: '',
    //       speciality_id: '',
    //       patient_id: id,
    //       appointment_id: '',
    //       search: '',
    //       template_type: '',
    //       start_point: 0,
    //       limit: 100000,
    //     })
    //   );
    // }
  }, []);  

  //  call debounce callback for search
  const handlePatientSearch = useCallback(
    debounceFunc(
      (value) =>
        dispatch(TemplateNoteSearch(value))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
            else {
              setLoading(false); 
            }
          }),
      1000
    ),
    []
  );

  const handleSearchKeyDown = (e) => {
    const { value } = e.target;
    if (value.length !== '' && value !== undefined) {
      setLoading(true);
      // reset();
      handlePatientSearch(value);
    }
  };

  const handleSearchObj = (newValue) => {      
    setSearchObj(newValue);
    setLoading(true);
    if (newValue?.id) {
      // reset();
      dispatch(GetPatientSingleTreatmentNote(newValue?.id)).then((res) => {
        if(res.payload.data.success) {
          setSelectedTemplate(res.payload?.data?.data?.content);
          setTemplateData(res.payload?.data?.data);
          setLoading(false);
        } 
        else {
          setLoading(false); 
        }
      });
    }
    else {
      setLoading(false);
      setTemplateData();
      setSelectedTemplate();
    }
  };

  //  call debounce callback for search
  const handleAptSearch = useCallback(
    debounceFunc(
      (value) =>
        dispatch(
          SinglePatientApt({
            patient_id: id,
            text: value,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setAptLoading(false);
            }
          }),
      1000
    ),
    []
  );

  const handleAptKeyDown = (e) => {
    const { value } = e.target;
  
    if (value.length !== '' && value !== undefined) {
      setAptLoading(true);
      // reset();
      handleAptSearch(value);
    }
  };

  const handleAptObj = (newValue) => {   
    console.log(newValue,"newValue");
    setAptSearchObj(newValue);
    if (newValue?.id) {
      // reset();
      // dispatch(GetPatientSingleTreatmentNote(newValue?.id));
      setSearchObj(null);
      setSelectedTemplate();
      setLoading(true);
      dispatch(
        ApptFormsSearch({ 
          business_unit_id: newValue?.business_unit_id || '',
          staff_id: newValue?.staff_id || '',
          speciality_id: newValue?.speciality_id || '',
          patient_id: id,
          appointment_id: newValue?.appointment_id || "",
          search: '',
          template_type: '',
          start_point: 0,
          limit: 100000,
        })
    ).then((res) => {
        if(res.payload.data.success) {
          setLoading(false);
        } 
        else {
          setLoading(false); 
        }
      })
    }
    else {
      setLoading(false);
      setTemplateData();
      setSelectedTemplate();
      setSearchObj(null);
    }
  };

  const handlePractitionerObj = (newValue) => {   
    setPractitionerSearchObj(newValue);
    if (newValue?.id) {
      setAptLoading(true);
      setAptSearchObj(null);
      dispatch(
        SinglePatientApt({
        patient_id: id,
        text: '',
        staff_id: newValue?.id
      })).then((res) => {
        if(res.payload.data.success) {
          setAptLoading(false);
        } 
        else {
          setLoading(false); 
        }
      })
    }
    else {
      setLoading(false);
      setTemplateData();
      setAptSearchObj(null);
      setSelectedTemplate();
      setSearchObj(null);
    }
    

    // if (newValue?.id) {
    //   reset();
    //   dispatch(GetPatientSingleTreatmentNote(newValue?.id));
    // }
  };

  const handleSubmitForm = (type) => {
    var newarr = [];
    let sectionCheck = [];
    patientSingleTreatmentNote?.content?.sections?.forEach((item, sectionIndex) => {
      let newquesarr = [];
      let newansarr = [];
      let ansCheck = false;
      let questionCheck = [];
      item?.questions?.forEach((quesItem, quesindex) => {
        let chooseType = quesItem?.type;
        if (chooseType === undefined || chooseType === 'Select' || chooseType === 'text') {
          newquesarr.push({
            name: quesItem?.name,
            type: chooseType,
            showStatus: watch(`text_answer_${sectionIndex}_${quesindex}`) !== '' ? true : false,
            answer: watch(`text_answer_${sectionIndex}_${quesindex}`),
          });
          watch(`text_answer_${sectionIndex}_${quesindex}`) !== '' && questionCheck.push(true);
        } else if (chooseType === 'paragraph') {
          newquesarr.push({
            name: quesItem?.name,
            type: chooseType,
            showStatus: watch(`paragraph_answer_${sectionIndex}_${quesindex}`) !== '' ? true : false,
            answer: watch(`paragraph_answer_${sectionIndex}_${quesindex}`),
          });
          watch(`paragraph_answer_${sectionIndex}_${quesindex}`) !== '' && questionCheck.push(true);
        } else if (chooseType === 'radiobuttons') {
          quesItem?.answer?.forEach((ansItem, ansIndex) => {
            newansarr.push({
              value: watch(`radiobutton_answer_${sectionIndex}_${quesindex}`),
              answer: ansItem?.value === watch(`radiobutton_answer_${sectionIndex}_${quesindex}`) ? true : false,
            });
            ansCheck = ansItem?.value === watch(`radiobutton_answer_${sectionIndex}_${quesindex}`);
          });
          ansCheck && questionCheck.push(true);

          newquesarr.push({
            name: quesItem?.name,
            type: chooseType,
            showStatus: ansCheck,
            other: {
              enabled: quesItem?.other?.enabled,
              answer: watch(`other_radio_ans_${sectionIndex}_${quesindex}`),
            },
            answer: newansarr,
          });
          newansarr = [];
          ansCheck = false;
        } else if (chooseType === 'checkboxes') {
          var checkArr = [];
          quesItem?.answer?.forEach((ansItem, ansIndex) => {
            newansarr.push({
              value: ansItem?.value,
              answer: watch(`checkbox_answer_${quesindex}_${ansIndex}`),
            });
            watch(`checkbox_answer_${quesindex}_${ansIndex}`) &&
              checkArr.push(watch(`checkbox_answer_${quesindex}_${ansIndex}`));
          });
          checkArr?.length !== 0 && questionCheck.push(true);

          newquesarr.push({
            name: quesItem?.name,
            type: chooseType,
            showStatus: checkArr?.length !== 0 ? true : false,
            other: {
              enabled: watch(`other_checkbox_${sectionIndex}_${quesindex}`),
              answer: watch(`other_checkbox_${sectionIndex}_${quesindex}`)
                ? watch(`other_checkbox_ans_${sectionIndex}_${quesindex}`)
                : '',
            },
            answer: newansarr,
          });
          newansarr = [];
          checkArr = [];
        }
      });
      console.log(questionCheck);

      newarr.push({
        name: item?.name,
        description: item?.description || '',
        showStatus: questionCheck?.length !== 0 ? true : false,
        questions: newquesarr,
      });
      questionCheck?.length !== 0 && sectionCheck.push(true);
    });
    console.log(newarr);

    const new12 = {
      id: singleNoteId,
      obj: {
        appointment_id: patientSingleTreatmentNote?.appointment_id || aptsearchObj?.id,
        patient_id: id,
        status: type,
        template_id: patientSingleTreatmentNote?.template_informaion?.id || searchObj?.id,
        content: {
          sections: newarr,
        },
      },
    };

    if (singleNoteId) {
      dispatch(UpdatePatientTreatmentNote(new12))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleRefresh();
          }
        });
    } else {
      if (patientSingleTreatmentNote?.id) {
        if (aptsearchObj?.id) {
          if (sectionCheck?.length !== 0) {
            dispatch(CreatePatientTreatmentNote(new12.obj))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  handleRefresh();
                }
              });
          } else {
            toast.warn('Please fill atlease one section question.');
          }
        } else {
          toast.warn('appointment should not be empty.');
        }
      } else {
        toast.warn('template and appointment should not be empty.');
      }
    }
  };

  const handleRefresh = () => {
    dispatch(handlePatientTreatmentForm({ type: 'empty', singleObj: {} }));
    setSearch('');
    setSearchObj(null);
    setAptSearch('');
    setAptSearchObj(null);
    dispatch(
      GetPatientTemplateNotes({
        id,
        filterObj: {
          business_unit_id: '',
          speciality_id: '',
          staff_id: '',
          start_date: '',
          end_date: '',
          appointment_id: '',
        },
      })
    );
  };

  const handleBackToList = () => {
    setIsCreate(false);
  };

  const onUpdateTemplate = () => {
    setIsCreate(false);
  }
  
  const isCalledRef = useRef(false);
  const onAddNewTemplate = (sectionContent) => {    
    

    if (isCalledRef.current) {
        return; // Prevent duplicate calls
    }
    
    isCalledRef.current = true; // Mark as called

    let templateObj = {
        template_id: templateData?.id,
        name: templateData?.name,
        template_type: templateData?.template_type,
        version_code: templateData?.version_code,
        version_date: templateData?.updated_at,
        content: {
            sections: sectionContent,
        },
    };

    const saveObj = {
        business_unit_id: aptsearchObj?.business_unit_id || "",
        practitioner_id: aptsearchObj?.staff_id || "",
        specialty_id:  aptsearchObj?.speciality_id || "",
        appointment_id: aptsearchObj?.id || "",
        patient_id: parseInt(id)|| "", 
        share_status: '',
        practitioner_status: '',
        templates: [templateObj] || [],
    };  

    dispatch(AssignPatientTemplateToAppt(saveObj)).then((res) => {
        if (res?.payload?.data?.success) {
            setIsCreate(false);
            // setShow(false);
            // dispatch(ViewPatientTemplate({
            //     business_unit_id: SingleAptClinicObj?.business_unit_id || '',
            //     patient_id: id || '',
            //     practitioner_id: SingleAptClinicObj?.staff_id || '',
            //     specialty_id: SingleAptClinicObj?.speciality_id || '',
            //     appointment_id:  '',
            //     template_id: "",
            //     template_type: "",
            //     start_date: "",
            //     end_date: "",
            //     start_point: 0,
            //     limit: 100000
            // }));
        }
        isCalledRef.current = false; // Reset after API call completes
    });
  };

  const skeletonView = [1, 2, 3, 4]?.map((item) => (
    <Grid item xs={12} key={item}>
      <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    </Grid>
  ));

  const renderSection = useCallback(
    (card, index) => {
      return (
        <Grid item xs={12}>
        <Box
            sx={{
              backgroundColor: '#fff',
              padding: 2,
              borderRadius: 2,
              minWidth: "99%",
              maxWidth: { xs: '100%', md: '80%', lg: '60%' },
              margin: '1rem auto',
              boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
            }}
          >
          <DynamicFieldNew
            templateData={templateData}
            content={selectedTemplate}
            newTemplate={true}
            onAddNewTemplate={onAddNewTemplate}
          />
        </Box>
        </Grid>
      );
    },
    [selectedTemplate]
  );

  console.log(aptsearchObj,"aptsearchObj");
  
  return (
    <>
      <Grid container sx={treatmentFormStyle} marginTop={0} spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <IconButton onClick={() => handleBackToList()} sx={{ width: '18px', mr: 1 }}>
                <ArrowBackIcon sx={{ color: "#4fb6bb" }}/>
              </IconButton>
              {singleNoteId ? 'Update Template' : 'Add Template'}
              {/* <IconButton onClick={() => handleRefresh()}>
                <RefreshIcon />
              </IconButton> */}
            </HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={6}>
          {singleNoteId ? (
            null
          ) : (
            <>
              <MuiAutoComplete
                name="select_practitioner"
                label={t('Select Practitioner')}
                placeholder="Search..."
                loading={practitionerLoading}
                list={practitionerList}
                getOptionLabel={(option) => option && option?.name}
                inputValue={practitionerSearch}
                onInputChange={(newValue) => setPractitionerSearch(newValue)}
                // handleKeyDown={(e) => handlePractitionerKeyDown(e)}
                value={practitionerSearchObj}
                changehandler={(newValue) => handlePractitionerObj(newValue)}
                endIcon={practitionerLoading && <CircularProgress color="inherit" size={20} />}
              />
            </>
          )}
        </Grid>

        <Grid item xs={12} md={6}>
          {singleNoteId ? (
            // <MuiTextField
            //   label=""
            //   inputValue={patientSingleTreatmentNote?.appointment_informaion?.appointment_date}
            //   disabled={true}
            // />
            null
          ) : (
            <>
              <MuiAutoComplete
                name="select_apt"
                label={t('Select Appointment')}
                placeholder="Search..."
                loading={aptLoading}
                list={singlePatientAptList}
                getOptionLabel={(option) => 
                  option?.appointment_id ? `Apt No.${option?.appointment_id}, ${option?.doctor_name}, ${option?.appointment_date}, ${option?.start_time}` : ''}
                inputValue={aptsearch}
                onInputChange={(newValue) => setAptSearch(newValue)}
                // handleKeyDown={(e) => handleAptKeyDown(e)}
                value={aptsearchObj}
                changehandler={(newValue) => handleAptObj(newValue)}
                endIcon={aptLoading && <CircularProgress color="inherit" size={20} />}
              />
            </>
          )}
        </Grid>

        <Grid item xs={12} md={6}>
          {singleNoteId ? (
            // <MuiTextField label="" inputValue={patientSingleTreatmentNote?.template_informaion?.name} disabled={true} />
            null
          ) : (
            <MuiAutoComplete
              name="search_template"
              label="Select Template"
              placeholder="Choose"
              loading={loading}
              list={attendanceFormsList}
              getOptionLabel={(option) => option?.name || option?.id || ''}
              inputValue={search}
              onInputChange={(newValue) => setSearch(newValue)}
              handleKeyDown={(e) => handleSearchKeyDown(e)}
              value={searchObj} 
              changehandler={(newValue) => handleSearchObj(newValue)}
              endIcon={loading && <CircularProgress color="inherit" size={20} />}
              disabled={aptsearchObj ? false : true}
            />
          )}
        </Grid>
        

        {loading ? (
          [1, 2, 3, 4, 5, 6, 7, 8]?.map((item) => (
            <Grid item xs={12} key={item}>
              <Skeleton variant="rectangular" width="100%" height={100} />
            </Grid>
          ))
        ) : (
          <>
          {singleNoteId ? 
            <Grid item xs={12}>
            <TemplateSignatureForm editTemplate={true} templateID={singleNoteId} onUpdateTemplate={onUpdateTemplate}/>
            </Grid>
            :
            loading ? skeletonView : selectedTemplate && renderSection(selectedTemplate)
          }
            {/* <Grid item xs={12}>
              <HeadTitle>{patientSingleTreatmentNote?.name}</HeadTitle>
            </Grid>
            {patientSingleTreatmentNote?.content?.sections?.map((item, sectionIndex) => {
              return (
                <>
                  <Grid item xs={12}>
                    <Typography className="sectionTitle">{`${item?.name}`}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography>{item?.description || ''}</Typography>
                  </Grid>

                  {item?.questions?.map((quesItem, questIndex) => {
                    return (
                      <>
                        {quesItem?.type === 'text' && (
                          <>
                            <Grid item xs={12}>
                              <Typography>{`${quesItem?.name}`}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <MuiTextField
                                name={`text_answer_${sectionIndex}_${questIndex}`}
                                label=""
                                control={control}
                                rules={{
                                  required: false,
                                }}
                              />
                            </Grid>
                          </>
                        )}
                        {quesItem?.type === 'paragraph' && (
                          <>
                            <Grid item xs={12}>
                              <Typography>{`${quesItem?.name}`}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <MuiTextField
                                name={`paragraph_answer_${sectionIndex}_${questIndex}`}
                                label=""
                                rows={3}
                                multiline={true}
                                control={control}
                                rules={{
                                  required: false,
                                }}
                              />
                            </Grid>
                          </>
                        )}
                        {quesItem?.type === 'date' && (
                          <>
                            <Grid item xs={12}>
                              <Typography>{`${quesItem?.name}`}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <MuiDatePicker
                                name={`date_answer_${sectionIndex}_${questIndex}`}
                                label=""
                                inputFormat="dd-MM-yyyy"
                                control={control}
                                rules={{
                                  required: false,
                                }}
                              />
                            </Grid>
                          </>
                        )}
                        {quesItem?.type === 'radiobuttons' && (
                          <>
                            <Grid item xs={12}>
                              <Typography>{`${quesItem?.name}`}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <MuiRadioBtn
                                name={`radiobutton_answer_${sectionIndex}_${questIndex}`}
                                defaultSelected="preTest"
                                radioDir="row"
                                // option={setCompanyOption}
                                control={control}
                                rules={{
                                  required: false,
                                }}
                              >
                                {quesItem?.answer?.map((ansItem, ansIndex) => {
                                  return (
                                    <>
                                      <FormControlLabel
                                        key={ansIndex + 1}
                                        value={ansItem?.value}
                                        control={<Radio size="small" />}
                                        label={ansItem?.value}
                                      />
                                    </>
                                  );
                                })}
                                {quesItem?.other?.enabled && (
                                  <FormControlLabel value="other" control={<Radio size="small" />} label="Other" />
                                )}
                              </MuiRadioBtn>
                            </Grid>
                            {watch(`radiobutton_answer_${sectionIndex}_${questIndex}`) === 'other' && (
                              <Grid item xs={12}>
                                <MuiTextField
                                  name={`other_radio_ans_${sectionIndex}_${questIndex}`}
                                  label=""
                                  control={control}
                                  rules={{
                                    required: false,
                                  }}
                                />
                              </Grid>
                            )}
                          </>
                        )}
                        {quesItem?.type === 'checkboxes' && (
                          <>
                            <Grid item xs={12}>
                              <Typography>{`${quesItem?.name}`}</Typography>
                            </Grid>
                            <Grid item xs={12} className="checkboxsMain">
                              {quesItem?.answer?.map((ansItem, ansIndex) => {
                                return (
                                  <span key={ansIndex + 4}>
                                    <MuiCheckBox
                                      name={`checkbox_answer_${questIndex}_${ansIndex}`}
                                      label={ansItem?.value}
                                      control={control}
                                      rules={{
                                        required: false,
                                      }}
                                    />
                                  </span>
                                );
                              })}
                              {quesItem?.other?.enabled && (
                                <MuiCheckBox
                                  name={`other_checkbox_${sectionIndex}_${questIndex}`}
                                  label="Other"
                                  control={control}
                                  rules={{
                                    required: false,
                                  }}
                                />
                              )}
                            </Grid>
                            {watch(`other_checkbox_${sectionIndex}_${questIndex}`) && (
                              <Grid item xs={12}>
                                <MuiTextField
                                  name={`other_checkbox_ans_${sectionIndex}_${questIndex}`}
                                  label=""
                                  control={control}
                                  rules={{
                                    required: false,
                                  }}
                                />
                              </Grid>
                            )}
                          </>
                        )}
                      </>
                    );
                  })}
                </>
              );
            })} */}
          </>
        )}

        {/* {patientSingleTreatmentNote?.content && (
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'end',
            }}
          >
            <MuiSubmitBtn variant="contained" text="save" onClick={() => handleSubmitForm('save')} />
            <MuiSubmitBtn variant="contained" text="draft" onClick={() => handleSubmitForm('Finalize')} />
          </Grid>
        )} */}
      </Grid>
    </>
  );
};

export default PatientTreatmentForm;

const treatmentFormStyle = {
  marginBottom: '1rem',
  '& .sectionTitle': {
    textAlign: 'center',
    backgroundColor: '#5fd0ef',
    padding: '6px',
    borderRadius: '5px',
    color: '#fff',
    fontWeight: 'bold',
  },
  '& .checkboxsMain': {
    display: 'flex',
  },
  '& .HLine': {
    width: '100%',
    margin: '1rem 0',
  },
};
