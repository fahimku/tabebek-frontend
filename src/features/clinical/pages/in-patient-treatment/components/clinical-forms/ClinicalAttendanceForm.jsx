import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Skeleton,
  Typography,
  DialogActions,
  Tooltip,
  Dialog,
  DialogTitle,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  GetPrevTreatmentNote,
  GetSingleTreatmentNote,
  GetTreatmentNotes,
  SingleAptClinicView,
  TemplateNoteSearch,
  UpdateAppointmentTemplateNote,
  storeAppointmentTemplateNote,
  viewAppointmentTemplateNote,
} from 'src/features/clinical/config/ClinicalApi';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import {
  handleBodyCharts,
  handleTreatmentNote,
  handleTreatmentSelectedServicesAndPackages,
} from 'src/features/clinical/config/ClinicalSlice';
import { t } from 'i18next';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useLocation } from 'react-router-dom';
import AddPatientTreatmentNote from 'src/features/patients/utils/patient-treatmentnotes/add-update-patient-treatment-note/AddPatientTreatmentNote';
import TreatmentCard from './TreatmentCard';
import PatientProgressNoteHistory from './patient-progress-notes-history/PatientProgressNoteHistory';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import AddUpdateTreatmentServices from './treatment-notes-services/AddUpdateTreatmentServices';
import { toast } from 'react-toastify';
import BodyCharts from './body-charts';
import AddIcon from '@mui/icons-material/Add';
import i18n from 'src/i18n/i18n';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ClinicalTreatmentTable from './ClinicalTreatmentTable';
import {
  ApptFormsSearch,
  AssignPatientTemplateToAppt,
  ViewPatientIDTemplate,
  ViewPatientTemplate,
} from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import DialogAnimate from 'src/components/ui/DialogAnimate';
import closeFill from '@iconify/icons-eva/close-fill';
import TemplateSignatureForm from 'src/components/_external-pages/template-form/templateSignatureForm';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';
import DynamicFieldNew from 'src/components/_external-pages/template-form/DynamicFieldNew';
import DiagnosisPatientForm from './DiagnosisPatientForm';
import { Cached } from '@mui/icons-material';
import { handleInsuranceProvisionalDiagnosis } from 'src/features/billing-new/service-orders/insurance-service-order/config/ServiceOrderInsuranceSlice';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

let templateID = '';
const ClinicalAttendanceForm = ({
  control,
  reset,
  selectedTemplate,
  setSelectedTemplate,
  tempObj,
  setTempObj,
  prevNote,
  setPrevNote,
  setIsDraft,
  isPlan,
  disabledStatus,
}) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef(false);
  const tempSearchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const {
    SingleAptClinicObj,
    prevTreatmentNoteObj,
    treatmentNotesList,
    singleTreatmentNoteObj,
    templateNoteSearchList,
    singleNoteId,
    singleNote,
    treatmentSelectedServicesAndPackages,
    bodyCharts,
    activityLogs,
  } = useSelector((state) => state.ClinicalSlice);
  const { provisionalDiagnosisArr } = useSelector((state) => state.ClinicalSlice);

  const { attendanceFormsList, selectedTemplateAttendanceForm } = useSelector((state) => state.ApptFormsSlice);

  const { userData } = useSelector((state) => state.AuthSlice);

  const {
    handleSubmit,
    control: formControl,
    setValue,
    watch,
    reset: formReset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    // handleSubmit,
    defaultValues: {
      speciality_id: '',
      sub_speciality_id: '',
      start_time: '',
      end_time: '',
      staff_id: '',
      note: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [tempLoading, setTempLoading] = useState(false);
  const [tempSearch, setTempSearch] = useState('');
  const [mainObject, setMainObject] = useState('');
  const [show, setShow] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [templateData, setTemplateData] = useState();
  const [view, setView] = useState(false);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    // dispatch(GetTreatmentNotes(aptId));
    dispatch(
      ViewPatientTemplate({
        business_unit_id: SingleAptClinicObj?.business_unit_id || '',
        patient_id: SingleAptClinicObj?.id || '',
        practitioner_id: SingleAptClinicObj?.staff_id || '',
        specialty_id: SingleAptClinicObj?.speciality_id || '',
        appointment_id: aptId || '',
        template_id: '',
        template_type: ['For Attendance'],
        start_date: '',
        end_date: '',
        start_point: 0,
        limit: 100000,
      })
    );
    if (SingleAptClinicObj?.id) {
      dispatch(
        ApptFormsSearch({
          // search: '',
          // business_unit_id: SingleAptClinicObj?.business_unit_id,
          // speciality_id: SingleAptClinicObj?.speciality_id,
          // staff_id: SingleAptClinicObj?.staff_id,
          business_unit_id: SingleAptClinicObj?.business_unit_id,
          staff_id: SingleAptClinicObj?.staff_id,
          speciality_id: SingleAptClinicObj?.speciality_id,
          search: '',
          template_type: ['For Attendance'],
          start_point: 0,
          limit: 100000,
        })
      );
    } else {
      dispatch(SingleAptClinicView(aptId))
        .unwrap()
        .then(({ data: { data } }) => {
          dispatch(
            ApptFormsSearch({
              // search: '',
              // business_unit_id: data?.business_unit_id,
              // speciality_id: data?.speciality_id,
              // staff_id: data?.staff_id,
              business_unit_id: data?.business_unit_id,
              staff_id: data?.staff_id,
              speciality_id: data?.speciality_id,
              search: '',
              template_type: ['For Attendance'],
              start_point: 0,
              limit: 100000,
            })
          );
        });
    }
  }, []);

  //  call debounce callback for search
  const handleTemplateSearch = React.useCallback(
    debounceFunc(() => {
      if (tempSearchRef.current) {
        setTempLoading(true);
        return dispatch(
          // TemplateNoteSearch({
          //   search: tempSearchRef.current,
          //   business_unit_id: SingleAptClinicObj?.business_unit_id,
          //   speciality_id: SingleAptClinicObj?.speciality_id,
          //   staff_id: SingleAptClinicObj?.staff_id,
          // })
          ApptFormsSearch({
            business_unit_id: SingleAptClinicObj?.business_unit_id,
            staff_id: SingleAptClinicObj?.staff_id,
            speciality_id: SingleAptClinicObj?.speciality_id,
            search: tempSearchRef.current,
            template_type: ['For Attendance'],
            start_point: 0,
            limit: 100000,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setTempLoading(false);
            }
          });
      }
    }, 1000),
    [SingleAptClinicObj]
  );

  const handleTempObj = (newValue) => {
    setTempObj(newValue);
    setLoading(true);
    dispatch(handleBodyCharts());
    if (newValue?.id) {
      reset();

      dispatch(GetSingleTreatmentNote(newValue?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          if (data) {
            if (typeof data?.content === 'object' && typeof data?.content !== 'string') {
              setSelectedTemplate(data?.content);
              setTemplateData(data);
            } else {
              setSelectedTemplate(JSON.parse(data?.content));
              setTemplateData(JSON.parse(data));
            }
            // setSelectedTemplate(data?.content);
            setMainObject(data);

            setLoading(false);
            dispatch(
              GetPrevTreatmentNote({
                template_note_id: data?.template_note_id,
                patient_id: patientId,
                staff_id: SingleAptClinicObj?.staff_id,
                // sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
                specialty_id: SingleAptClinicObj?.speciality_id,
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setPrevNote(data?.data);
                }
              });
          } else {
            setLoading(false);
          }
        });
    }
  };

  const handleRefresh = () => {
    dispatch(handleTreatmentNote({ type: 'empty', singleObj: {} }));
    dispatch(handleBodyCharts());
    setTempSearch('');
    setTempObj(null);
    setPrevNote(null);
    setSelectedTemplate(null);
    dispatch(GetTreatmentNotes(aptId));
    dispatch(
      // TemplateNoteSearch({
      //   search: '',
      //   business_unit_id: SingleAptClinicObj?.business_unit_id,
      //   speciality_id: SingleAptClinicObj?.speciality_id,
      //   staff_id: SingleAptClinicObj?.staff_id,
      // })
      ApptFormsSearch({
        business_unit_id: SingleAptClinicObj?.business_unit_id,
        staff_id: SingleAptClinicObj?.staff_id,
        speciality_id: SingleAptClinicObj?.speciality_id,
        search: '',
        template_type: ['For Attendance'],
        start_point: 0,
        limit: 100000,
      })
    );
    formReset();
  };

  const refreshPatientList = () => {
    dispatch(
      ViewPatientTemplate({
        business_unit_id: SingleAptClinicObj?.business_unit_id || '',
        patient_id: SingleAptClinicObj?.id || '',
        practitioner_id: SingleAptClinicObj?.staff_id || '',
        specialty_id: SingleAptClinicObj?.speciality_id || '',
        appointment_id: aptId || '',
        template_id: '',
        template_type: ['For Attendance'],
        start_date: '',
        end_date: '',
        start_point: 0,
        limit: 100000,
      })
    );
  };

  const handleCopyPrevious = (indx) => {
    setLoading(true);
    if (typeof indx !== 'undefined' && indx !== -1) {
      const newArr = selectedTemplate;
      newArr[indx] = prevNote?.content?.sections[indx];
      setSelectedTemplate(newArr);
    } else {
      prevNote?.body_chart &&
        prevNote?.body_chart.length > 0 &&
        prevNote?.body_chart.map(({ chart }) => {
          dispatch(
            handleBodyCharts({
              check: 'add',
              imgObj: {
                id: '',
                chart: chart,
              },
            })
          );
        });

      console.log('prevNote', prevNote);
      setSelectedTemplate(prevNote?.content?.sections || prevNote?.content);
    }
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const skeletonView = [1, 2, 3, 4]?.map((item) => (
    <Grid item xs={12} key={item}>
      <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    </Grid>
  ));
  const isCalledRef = useRef(false);
  const onAddNewTemplate = (sectionContent, diagnosis) => {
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
      diagnosis: diagnosis,
      content: {
        sections: sectionContent,
      },
    };

    const saveObj = {
      business_unit_id: SingleAptClinicObj?.business_unit_id,
      practitioner_id: SingleAptClinicObj?.staff_id,
      specialty_id: SingleAptClinicObj?.speciality_id,
      appointment_id: aptId,
      patient_id: patientId,
      share_status: '',
      practitioner_status: '',
      activity_log: activityLogs?.length ? activityLogs : '',
      templates: [templateObj] || [],
    };

    dispatch(AssignPatientTemplateToAppt(saveObj)).then((res) => {
      if (res?.payload?.data?.success) {
        setShow(false);
        dispatch(
          ViewPatientTemplate({
            business_unit_id: SingleAptClinicObj?.business_unit_id || '',
            patient_id: SingleAptClinicObj?.id || '',
            practitioner_id: SingleAptClinicObj?.staff_id || '',
            specialty_id: SingleAptClinicObj?.speciality_id || '',
            appointment_id: aptId || '',
            template_id: '',
            template_type: ['For Attendance'],
            start_date: '',
            end_date: '',
            start_point: 0,
            limit: 100000,
          })
        );
      }
      isCalledRef.current = false; // Reset after API call completes
    });
  };

  const onUpdateTemplate = () => {
    setShow(false);
    dispatch(
      ViewPatientTemplate({
        business_unit_id: SingleAptClinicObj?.business_unit_id || '',
        patient_id: SingleAptClinicObj?.id || '',
        practitioner_id: SingleAptClinicObj?.staff_id || '',
        specialty_id: SingleAptClinicObj?.speciality_id || '',
        appointment_id: aptId || '',
        template_id: '',
        template_type: ['For Attendance'],
        start_date: '',
        end_date: '',
        start_point: 0,
        limit: 100000,
      })
    );
  };

  const renderSection = useCallback(
    (card, index) => {
      return (
        <Box
          sx={{
            backgroundColor: '#fff',
            padding: 2,
            borderRadius: 2,
            minWidth: '99%',
            maxWidth: { xs: '100%', md: '80%', lg: '60%' },
            margin: '1rem auto',
            boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
          }}
        >
          {templateData?.attach_diagnosis && <DiagnosisPatientForm />}
          <DynamicFieldNew
            templateData={templateData}
            content={selectedTemplate}
            newTemplate={true}
            onAddNewTemplate={onAddNewTemplate}
          />
        </Box>
      );
    },
    [selectedTemplate]
  );

  // const saveAptTmpltNote = (data) => {
  //   let err = false;
  //   selectedTemplate?.find((value) => {
  //     if (err) {
  //       return;
  //     }
  //     const chkArr = [
  //       'Short Text',
  //       'Date',
  //       'Long Text',
  //       'Terms and Conditions',
  //       'Yes/No',
  //       'Checkboxes',
  //       'Radio Button',
  //       'Star Rating',
  //     ];

  //     value?.questionsContent &&
  //       value?.questionsContent.length > 0 &&
  //       value?.questionsContent.find((item) => {
  //         if (1) {
  //           // if (item?.isRequired) {
  //           if (item.qType === 'Short Text' && (item?.questionAns?.length || 0) < Number(item?.inputLimit)) {
  //             err = true;
  //             return toast.warn(`Please Enter at least ${item?.inputLimit} characters`);
  //           }
  //           if (item.qType === 'Long Text') {
  //             const textLength = (item?.questionAns && item?.questionAns.replace(/<[^>]*>/g, '').length) || 0;

  //             if (textLength && textLength < Number(item?.inputLimit)) {
  //               err = true;
  //               return toast.warn(`Please do not exceed the limit of ${item?.inputLimit} characters`);
  //             }
  //           }
  //         }
  //         if (item?.isRequired || item?.type === 'section') {
  //           if (err) {
  //             return;
  //           }

  //           if (item?.qType === 'Drop Down' && item?.isRequired) {
  //             if (item?.questionAns?.subDropDownContent.length > 0) {
  //               if (!item?.questionAns?.value || !item?.questionAns?.subValue) {
  //                 err = true;
  //                 return;
  //               }
  //             } else {
  //               if (!item?.questionAns?.value) {
  //                 err = true;
  //                 return;
  //               }
  //             }
  //           }
  //           if (
  //             item?.qType === 'Select Matrix' &&
  //             item?.isRequired &&
  //             item?.matrixRowsArr.some((item) => item.columns.includes(true)) === false
  //           ) {
  //             err = true;
  //             return;
  //           }

  //           if (item?.type === 'section') {
  //             item?.questionsContent.find((val) => {
  //               // if (item?.isRequired) {
  //               if (1) {
  //                 if (
  //                   val?.qType &&
  //                   ['Short Text', 'Long Text'].includes(val.qType) &&
  //                   (val?.questionAns?.length || 0) < Number(val?.inputLimit)
  //                 ) {
  //                   err = true;
  //                   return toast.warn(`Please enter at least ${val?.inputLimit} characters.`);
  //                 }
  //               }
  //               if (val?.isRequired) {
  //                 if (val?.qType === 'Drop Down' && val?.isRequired) {
  //                   if (val?.questionAns?.subDropDownContent.length > 0) {
  //                     if (!val?.questionAns?.value || !val?.questionAns?.subValue) {
  //                       err = true;
  //                       return;
  //                     }
  //                   } else {
  //                     if (!val?.questionAns?.value) {
  //                       err = true;
  //                       return;
  //                     }
  //                   }
  //                 }
  //                 if (
  //                   val?.qType === 'Select Matrix' &&
  //                   val?.isRequired &&
  //                   val?.matrixRowsArr?.some((item) => item.columns.includes(true)) === false
  //                 ) {
  //                   err = true;
  //                   return;
  //                 }

  //                 if (chkArr.includes(val?.qType) && !val?.questionAns) {
  //                   err = true;
  //                   return;
  //                 } else if (val?.qType === 'Signature' && !val?.signature) {
  //                   err = true;
  //                   return;
  //                 }
  //               }
  //             });
  //           }

  //           if (chkArr.includes(item?.qType) && !item?.questionAns) {
  //             err = true;
  //             return;
  //           } else if (item?.qType === 'Signature' && !item?.signature) {
  //             err = true;
  //             return;
  //           }
  //         }
  //       });
  //   });

  //   if (err) {
  //     return toast.warning('Please fill up required fields.');
  //   }

  //   const packages = [];
  //   const services = treatmentSelectedServicesAndPackages.filter(({ type, quantity, id }) => {
  //     if (type === 'Package') {
  //       packages.push({ id, quantity });
  //     } else {
  //       return { id, quantity };
  //     }
  //   });
  //   var bChartArr = [];
  //   bodyCharts?.map((i) => {
  //     if (!i?.id) {
  //       bChartArr.push(i);
  //     }
  //   });
  //   const obj = {
  //     appointment_id: aptId,
  //     bill_type: SingleAptClinicObj?.patient_type,
  //     version_code: singleTreatmentNoteObj?.version_code,
  //     version_date: singleTreatmentNoteObj[singleNoteId ? 'version_date' : 'updated_at'],
  //     patient_id: patientId,
  //     id: singleTreatmentNoteObj?.template_note_id,
  //     content: { sections: selectedTemplate },
  //     referral_appointment: {
  //       staff_id: watch('staff_id')?.id || '',
  //       speciality_id: watch('speciality_id')?.id || '',
  //       sub_speciality_id: watch('sub_speciality_id')?.id || '',
  //       note: watch('note') || '',
  //       bill_type: SingleAptClinicObj?.patient_type,
  //       services: services,
  //       packages: packages,
  //     },
  //     body_chart: bChartArr,
  //   };

  //   dispatch(
  //     singleNoteId
  //       ? UpdateAppointmentTemplateNote({ urlId: singleTreatmentNoteObj?.id, ...obj })
  //       : storeAppointmentTemplateNote(obj)
  //   )
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data.success) {
  //         handleRefresh();
  //         setShow(false);
  //         dispatch(GetTreatmentNotes(aptId));
  //       }
  //     });
  // };

  // useEffect(() => {
  //   if (singleNoteId) {
  //     handleRefresh();
  //   }
  // }, []);
  useEffect(() => {
    // dispatch(
    if (singleNoteId) {
      // console.log('singleTreatmentNoteObj', singleTreatmentNoteObj?.referral_appointment?.speciality_information);
      // consol.log(
      //   'singleTreatmentNoteObj?.referral_appointment?.staff_information',
      //   singleTreatmentNoteObj?.referral_appointment?.staff_information
      // );
      setValue('speciality_id', {
        id: singleTreatmentNoteObj?.referral_appointment?.speciality_information?.id,
        speciality_name: singleTreatmentNoteObj?.referral_appointment?.speciality_information?.name,
      });
      setValue('staff_id', singleTreatmentNoteObj?.referral_appointment?.staff_information);

      setValue('sub_speciality_id', singleTreatmentNoteObj?.referral_appointment?.sub_speciality_information);
      setValue('note', singleTreatmentNoteObj?.referral_appointment?.note);
      dispatch(
        handleTreatmentSelectedServicesAndPackages({
          check: 'list',
          newList: [
            ...(singleTreatmentNoteObj?.referral_appointment?.services || []),
            ...(singleTreatmentNoteObj?.referral_appointment?.packages || []),
          ],
        })
      );
    }
  }, [singleNoteId]);

  const handleEdit = (data) => {
    templateID = data?.id;
    setView(false);
    setShow(true);

    // dispatch(viewAppointmentTemplateNote(data?.id))
    // dispatch(ViewPatientIDTemplate(data?.id))

    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       setSelectedTemplate(null);
    //       setLoading(true);
    //       dispatch(
    //         handleTreatmentNote({
    //           type: 'edit',
    //           singleObj: data.data,
    //           // id: data.data?.template_note_id,
    //           id: data.data?.template_id,
    //         })
    //       );
    //       setTimeout(() => {
    //         setLoading(false);
    //       }, 1000);
    //     }
    //   });
  };
  const handleView = (data) => {
    templateID = data?.id;
    setShow(true);
    setView(true);
    // dispatch(viewAppointmentTemplateNote(data?.id))
    // dispatch(ViewPatientIDTemplate(data?.id))

    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       setSelectedTemplate(null);
    //       setLoading(true);
    //       dispatch(
    //         handleTreatmentNote({
    //           type: 'edit',
    //           singleObj: data.data,
    //           // id: data.data?.template_note_id,
    //           id: data.data?.template_id,
    //         })
    //       );
    //       setTimeout(() => {
    //         setLoading(false);
    //       }, 1000);
    //     }
    //   });
  };

  const handleBackToList = () => {
    setShow(false);
    handleRefresh();
  };

  const handleNewForm = () => {
    templateID = '';
    setShow(true);
    handleRefresh();
    setView(false);
  };

  const handleEditClose = () => {
    setShowEdit(false);
    templateID = '';
  };

  return (
    <>
      <Grid container spacing={2}>
        {/* {show && !disabledStatus && ( */}
        {show && (
          <Grid item xs={12}>
            <Grid
              container
              sx={treatmentFormStyle}
              spacing={1}
              // component={'form'}
              // noValidate
              // onSubmit={handleSubmit((data) => saveAptTmpltNote(data))}
            >
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>
                    {i18n.dir() === 'ltr' ? (
                      <ArrowBackIcon onClick={() => handleBackToList()} sx={{ width: '18px', mr: 1 }} />
                    ) : (
                      <ArrowForwardIcon onClick={() => handleBackToList()} />
                    )}
                    {/* {t(singleNoteId ? 'update note' : 'add note')} */}
                    {t(templateID ? (view ? 'View template' : 'update template') : 'add template')}
                    {!templateID && (
                      <IconButton onClick={() => handleRefresh()} sx={itemStyle}>
                        <Cached />
                      </IconButton>
                    )}
                  </HeadTitle>
                </TitleWrapper>
              </Grid>
              {templateID ? (
                // <Grid item xs={12} marginBottom={2}>
                //   <MuiTextField
                //     label=""
                //     inputValue={singleTreatmentNoteObj?.template_information?.name}
                //     disabled={true}
                //   />
                // </Grid>
                ''
              ) : (
                <>
                  <Grid item xs={12} marginBottom={2}>
                    <MuiAutoComplete
                      innerRef={tempSearchRef}
                      disabled={disabledStatus || loading}
                      name="search_template"
                      label="Select Template"
                      placeholder="Choose"
                      loading={tempLoading}
                      disableClearable={true}
                      list={attendanceFormsList}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      getOptionLabel={(option) => option?.name || option?.id || ''}
                      inputValue={tempSearch}
                      onInputChange={(newValue) => {
                        tempSearchRef.current = newValue;
                        setTempSearch(newValue);
                      }}
                      handleKeyDown={(e) => handleTemplateSearch(e)}
                      value={tempObj}
                      changehandler={(newValue) => handleTempObj(newValue)}
                      endIcon={tempLoading && <CircularProgress color="inherit" size={20} />}
                    />
                  </Grid>
                  {prevNote?.id && (
                    <Grid item xs={12}>
                      <Button
                        disabled={disabledStatus}
                        width="12rem"
                        marginLeft="0px"
                        variant="outlined"
                        startIcon={<ContentCopyIcon />}
                        onClick={() => handleCopyPrevious()}
                      >
                        Copy Previous Note
                      </Button>
                    </Grid>
                  )}
                </>
              )}
              <Grid
                item
                xs={12}
                sx={{
                  height: '75vh',
                  overflow: 'scroll',
                  marginBottom: '1rem',
                }}
              >
                {templateID ? (
                  <TemplateSignatureForm
                    editTemplate={true}
                    templateID={templateID}
                    onUpdateTemplate={onUpdateTemplate}
                    view={view}
                    form="clinical"
                  />
                ) : // loading ? skeletonView : selectedTemplate?.map((item, i) => renderSection(item, i))
                loading ? (
                  skeletonView
                ) : (
                  selectedTemplate && renderSection(selectedTemplate)
                )}
                {/* <TemplateSignatureForm/> */}

                {/* {selectedTemplate && <AddUpdateTreatmentServices />} */}

                {/* {singleNoteId || tempObj ? (
                  <>
                    {singleTreatmentNoteObj.attach_service ||
                      (singleTreatmentNoteObj?.template_information?.attach_service && (
                        <AddUpdateTreatmentServices
                          control={formControl}
                          reset={formReset}
                          {...{
                            handleSubmit,
                            setValue,
                            watch,
                            setError,
                            clearErrors,
                            formState: { errors },
                          }}
                        />
                      ))}
                  </>
                ) : null}
                {loading ? skeletonView : selectedTemplate?.map((item, i) => renderSection(item, i))} */}
                {/* {singleNoteId || tempObj ? (
                  <>
                    {singleTreatmentNoteObj?.template_information?.attach_body_charts ||
                      (singleTreatmentNoteObj.attach_body_charts && <BodyCharts isMainSection={true} />)}{' '}
                  </>
                ) : null} */}
              </Grid>
              {/* <Grid xs={12} display={'flex'} justifyContent={'flex-end'}>
                <Button type="submit" disabled={singleNoteId ? false : !Boolean(tempSearch)} variant="contained">
                  Save
                </Button>
              </Grid> */}
            </Grid>
          </Grid>
        )}

        {/* right side */}
        {!show && (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Forms')}</HeadTitle>
                <Wrapper>
                  <IconButton onClick={() => refreshPatientList()} sx={itemStyle}>
                    <Cached />
                  </IconButton>

                  <MuiSubmitBtn
                    text="new"
                    type="button"
                    disabled={disabledStatus}
                    width="5rem"
                    height="2rem"
                    textSize="16px"
                    startIcon={<AddIcon />}
                    onClick={() => handleNewForm()}
                  />
                  {/* <PatientProgressNoteHistory disabledStatus={disabledStatus} /> */}
                </Wrapper>
              </TitleWrapper>
            </Grid>
            {/* {!isPlan && selectedTemplateAttendanceForm && selectedTemplateAttendanceForm.length === 0 && (
              <Grid item xs={12}>
                <Typography textAlign="center" width="100%">
                  No Record Found
                </Typography>
              </Grid>
            )} */}
            {/* {!isPlan &&
              selectedTemplateAttendanceForm?.map((item, index) => {
                return (
                  <Grid item xs={12} md={6} lg={4}>
                    <TreatmentCard
                      singleNote={item}
                      key={`${item?.id}_${index}`}
                      setSelectedTemplate={setSelectedTemplate}
                      setLoading={setLoading}
                      handleEdit={handleEdit}
                      disabledStatus={disabledStatus}
                      handleRefresh={handleRefresh}
                      singleNoteId={singleNoteId}
                    />
                  </Grid>
                );
              })} */}
            {!isPlan && (
              <Grid item xs={12}>
                <ClinicalTreatmentTable
                  data={selectedTemplateAttendanceForm}
                  setSelectedTemplate={setSelectedTemplate}
                  setLoading={setLoading}
                  disabledStatus={disabledStatus}
                  handleRefresh={handleRefresh}
                  singleNoteId={singleNoteId}
                  handleView={handleView}
                  handleEdit={handleEdit}
                  businessUnitId={SingleAptClinicObj?.business_unit_id}
                />
              </Grid>
            )}
          </>
        )}

        <Dialog fullScreen open={showEdit} onClose={handleEditClose} TransitionComponent={Transition}>
          <AppBar sx={{ position: 'relative' }}>
            <Toolbar>
              <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div"></Typography>
              <Button autoFocus color="inherit" onClick={handleEditClose}>
                <CloseIcon />
              </Button>
            </Toolbar>
          </AppBar>
          <Box>
            <TemplateSignatureForm editTemplate={true} templateID={templateID} view={view} />
          </Box>
        </Dialog>
      </Grid>
    </>
  );
};

export default ClinicalAttendanceForm;

const treatmentFormStyle = {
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
    flexWrap: 'wrap',
  },
  '& .HLine': {
    width: '100%',
    margin: '1rem 0',
  },
};
const itemStyle = {
  backgroundColor: (t) => t.palette.grey[300],
  mx: '3px',
};
{
  /* <MuiSubmitBtn
        type="button"
        width="10.5rem"
        variant="contained"
        height="2rem"
        text={t('Add Template Note')}
        onClick={() => {
          setOpen(true);
        }}
      /> */
}

{
  /* <Grid item xs={12} md={6} xl={4}>
            <MuiAutoComplete
              name="select_apt"
              label={t('select appointment')}
              disableClearable={true}
              list={singlePatientAptList}
              getOptionLabel={(option) => option?.practitioner_name || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */
}
{
  /* <Grid
item
xs={12}
// md={disabledStatus ? 12 : 5}
// xl={disabledStatus ? 12 : 4}
sx={{
  height: '75vh',
  overflow: 'scroll',
  marginBottom: '1rem',
  display: 'flex',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  // ...(disabledStatus && { display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }),
}}
>
{treatmentNotesList && treatmentNotesList.length === 0 && (
  <Typography textAlign="center" width="100%">
    No Record Found
  </Typography>
)}
{treatmentNotesList?.map((item, index) => {
  return (
    <TreatmentCard
      singleNote={item}
      key={`${item?.id}_${index}`}
      setSelectedTemplate={setSelectedTemplate}
      setLoading={setLoading}
      handleEdit={handleEdit}
      disabledStatus={disabledStatus}
      handleRefresh={handleRefresh}
      singleNoteId={singleNoteId}
    />
  );
})}
</Grid> */
}
