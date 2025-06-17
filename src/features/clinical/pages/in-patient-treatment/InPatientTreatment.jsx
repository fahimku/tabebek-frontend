import React, { useCallback, useRef } from 'react';
import { useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, Typography, Drawer } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import VitalSigns from './components/VitalSigns';
import AllergiesAndImmunization from './components/AllergiesAndImmunization';
import PresentingComplaint from './components/PresentingComplaint';
import HistoryAndExamination from './components/HistoryAndExamination';
import AddUpdateInventigation from './components/AddUpdateInventigation';
import PrescriptionMedicine from './components/PrescriptionMedicine';
import FinalDiagnosis from './components/FinalDiagnosis';
import { boxWrapper, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { useForm } from 'react-hook-form';
import {
  handleOpenMedicalRecord,
  handleTreatmentNote,
  handleVitalSigns,
  storeAppointmentID,
  handleOpenMedicalHistory,
  handleResetAllClinical,
} from '../../config/ClinicalSlice';
import {
  CreateAptNotes,
  GetClinicalMedicalhistory,
  GetRecordSingleServiceOrderAppointment,
  SingleAptClinicVitalSigns,
  getPrintMedicalRecord,
} from '../../config/ClinicalApi';
import ClinicalTreatmentForm from './components/clinical-forms/ClinicalTreatmentForm';
import InpatientSideList from './InpatientSideList';
import SoapForms from './components/SoapForms';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import VitalSignsPrint from './invoices/InvoiceVitalSigns';
import InvoiceAllergies from './invoices/InvoiceAllergies';
import InvoiceDiagnosis from './invoices/InvoiceDiagnosis';
import InvoiceMedicalHistory from './invoices/InvoiceMedicalHistory';
import InvoiceSoapNotes from './invoices/InvoiceSoapNotes';
import InvoiceInvestigation from './invoices/InvoiceInvestigation';
import InvoiceCCHPI from './invoices/InvoiceCCHPI';
import InvoiceVisitSummary from './invoices/InvoiceVisitSummary';
import NoteForms from './components/NoteForms';
import DocumentForm from './components/DocumentForm';
import Referral from './components/Referral';
import MuiDialog from 'src/components/form/MuiDialog';
import InvoiceNotes from './invoices/InvoiceNotes';
import Comments from './components/comments';
import InvoiceComments from './invoices/InvoiceComments';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MedicalRecords from '../medical-records/MedicalRecords';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import UnSavedChangedDialog from './components/UnSavedChangedDialog';
import TreatmentConsentForms from './components/consent-forms';
import { ViewPatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import PatientMedicalHistory from 'src/features/patients/components/patient-medical-history/PatientMedicalHistory';
import useFileAccess from 'src/hooks/useFileAccess';
import FileAccessPasswordModal from 'src/features/patients/components/FileAccessPasswordModal';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import InvoiceAssessmentForm from './invoices/InvoiceAssessmentForm';
import InvoiceNewToolbar from '../../../patients/utils/patient-treatmentnotes/treatmentnote-print/InvoiceNewToolbar';
import { toast } from 'react-toastify';
import ClinicalTreatmentPlan from './components/clinical-forms/ClinicalTreatmentPlan';
import ClinicaConsentForm from './components/clinical-forms/ClinicaConsentForm';
import ClinicalAttendanceForm from './components/clinical-forms/ClinicalAttendanceForm';
import ClinicalPolicyForm from './components/clinical-forms/ClinicalPolicyForm';
import Logs from './components/logs';

const InPatientTreatment = ({ setShowPtDetails, showPtDetails }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const {
    vital_sign,
    vitalSignsList,
    allergies,
    medicalHistory,
    soapNoteObj,
    doctor_clinic_comments,
    chief_complaints,
    body_sites,
    hpi_remarks,
    present_illness,
    provisional_diagnosis,
    final_diagnosis,
    selectedServicesPackages,
    SingleAptClinicObj,
    singleTreatmentNoteObj,
    treatmentNotesList,
    clinic_comment,
    singleNoteId,
    selectedServicesAndPackages,
    treatmentSelectedServicesAndPackages,
    isOpenMedicalRecord,
    isOpenMedicalHistory,
    provisionalDiagnosisArr,
    activityLogs,
  } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  var noEdit = SingleAptClinicObj?.appt_status_information?.no_edit;

  const {
    selectedTemplateForm,
    selectedTemplateTreatmentPlan,
    selectedTemplateAttendanceForm,
    selectedTemplatePolicyForm,
    selectedTemplateConsentForm,
  } = useSelector((state) => state.ApptFormsSlice);

  const { hasAccess, setHasAccess, showPasswordModal, checkAccess, closePasswordModal } = useFileAccess(
    SingleAptClinicObj?.patient_file_credential_status,
    SingleAptClinicObj?.user_patient_file_access
  );

  console.log(
    SingleAptClinicObj?.patient_file_credential_status,
    SingleAptClinicObj?.user_patient_file_access,
    hasAccess
  );

  const {
    clinical_vital_signs_module,
    clinical_allergies_module,
    clinical_medical_history_module,
    clinical_patient_medical_history,
    clinical_cchpi_module,
    clinical_bill_item,
    clinical_prescription_medicine_module,
    clinical_final_diagnosis_module,
    clinical_treatment_forms_module,
    clinical_soap_notes,
    clinical_notes,
    clinical_medicines,
    clinical_documents,
    clinical_comments,
    clinical_consent_forms,
  } = roleHasPermissionList;

  const { watch, setValue, control, reset } = useForm({
    defaultValues: {
      search_template: '',
    },
  });

  const [active, setActive] = useState('');
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [prevNote, setPrevNote] = useState(null);
  const [tempObj, setTempObj] = useState(null);
  const [isDraft, setIsDraft] = useState(false);
  const [printData, setPrintData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [openDialog, setOpenDialog] = useState(false);
  const [nextPath, setNextPath] = useState(null);
  const [isBlocking, setIsBlocking] = useState(false);
  const [preventNavigation, setPreventNavigation] = useState(false);

  // Add loading state to handle initialization
  const [isLoading, setIsLoading] = useState(true);
  const initialSoapNoteRef = useRef(null); // Ref for initial soapNoteObj
  const initialClinicalCommentRef = useRef(null); // Ref for initial clinic_comment
  const initialMedicalHistoryRef = useRef(null);

  // Initialize when data is first loaded
  useEffect(() => {
    if (soapNoteObj && medicalHistory && clinic_comment && isLoading) {
      // console.log('Initial data loaded:', { soapNoteObj, clinic_comment, medicalHistory });

      // Store deep copies of the initial states
      initialSoapNoteRef.current = JSON.parse(JSON.stringify(soapNoteObj));
      initialClinicalCommentRef.current = JSON.parse(JSON.stringify(clinic_comment));
      initialMedicalHistoryRef.current = JSON.parse(JSON.stringify(medicalHistory));

      setIsLoading(false);
    }
  }, [soapNoteObj, clinic_comment, medicalHistory]);

  // Reset when navigating
  useEffect(() => {
    if (pathname.includes('patient-view')) {
      setIsLoading(true);
      initialSoapNoteRef.current = null;
      initialClinicalCommentRef.current = null;
      initialMedicalHistoryRef.current = null;
    }
  }, [pathname]);

  const initialSoapNote = initialSoapNoteRef.current;
  const initialClinicalComment = initialClinicalCommentRef.current;
  const initialMedicalHistory = initialMedicalHistoryRef.current;
  const currentSoapNote = soapNoteObj;
  const currentClinicalComment = clinic_comment;
  const currentMedicalHistort = medicalHistory;

  // Simple change detection
  const hasChanges = useCallback(() => {
    // Don't check for changes while loading or if data is missing
    if (
      isLoading ||
      !initialSoapNote ||
      !initialClinicalComment ||
      !initialMedicalHistory ||
      !currentSoapNote ||
      !currentClinicalComment ||
      !currentMedicalHistort
    ) {
      return false;
    }

    const initialJson = JSON.stringify({
      soapNote: initialSoapNote,
      clinicalComment: initialClinicalComment,
      medicalHistory: initialMedicalHistory,
    });

    const currentJson = JSON.stringify({
      soapNote: currentSoapNote,
      clinicalComment: currentClinicalComment,
      medicalHistory: currentMedicalHistort,
    });

    return initialJson !== currentJson;
  }, [
    isLoading,
    initialSoapNote,
    initialClinicalComment,
    initialMedicalHistory,
    currentMedicalHistort,
    currentSoapNote,
    currentClinicalComment,
  ]);

  // Navigation prevention
  useEffect(() => {
    const shouldPrevent = !isLoading && hasChanges() && !pathname.includes('patient-view');
    // console.log('Navigation state:', {
    //   shouldPrevent,
    //   isLoading,
    //   hasChanges: hasChanges(),
    //   pathname,
    //   initial: initialSoapNoteRef.current,
    //   current: soapNoteObj,
    // });
    setPreventNavigation(shouldPrevent);
  }, [hasChanges, pathname, isLoading]);
  // Handle all navigation events
  useEffect(() => {
    let isHandlingNavigation = false;

    const preventReload = (e) => {
      const shouldPrevent = preventNavigation && hasChanges();
      if (shouldPrevent) {
        e.preventDefault();
        e.returnValue = '';
        setOpenDialog(true);
        return e.returnValue;
      }
    };

    const preventNavigation = (e) => {
      const shouldPrevent = preventNavigation && hasChanges() && !isHandlingNavigation;
      if (shouldPrevent) {
        e.preventDefault();
        e.stopPropagation();
        setOpenDialog(true);
        return false;
      }
    };

    // Intercept all clicks
    const handleClick = (e) => {
      const shouldPrevent = preventNavigation && hasChanges() && !isHandlingNavigation;
      if (shouldPrevent) {
        const target = e.target.closest('a');
        if (target) {
          e.preventDefault();
          e.stopPropagation();

          // Extract the correct path from the href
          const fullUrl = new URL(target.href);
          const path = fullUrl.pathname;

          setNextPath(path);
          isHandlingNavigation = true;
          setOpenDialog(true);
        }
      }
    };

    // Set up event listeners
    window.addEventListener('beforeunload', preventReload);
    window.addEventListener('popstate', preventNavigation);
    document.addEventListener('click', handleClick, true);

    return () => {
      window.removeEventListener('beforeunload', preventReload);
      window.removeEventListener('popstate', preventNavigation);
      document.removeEventListener('click', handleClick, true);
      isHandlingNavigation = false;
    };
  }, [preventNavigation, pathname, hasChanges]);

  const onClose = () => {
    setOpenDialog(false);
  };

  console.log(activityLogs, 'activityLogs');

  const handleSave = (status) => {
    var vitalArr = [];
    var newArr = [];
    selectedServicesPackages?.map((item) => {
      newArr.push({
        ...item,
        service_type: item?.service_type_information?.title || item?.type,
        classification: item?.classification_information?.name || item?.classification,
      });
    });

    const isEmpty = Object.values(vital_sign).some((x) => x !== null && x !== '');
    if (isEmpty) {
      vitalArr = [...vitalSignsList, vital_sign];
    } else {
      vitalArr = vitalSignsList;
    }

    const index = treatmentNotesList?.findIndex((item) => item?.id === singleTreatmentNoteObj?.id);
    // let tempArr = [...treatmentNotesList];
    // let tempArr = [];
    // if (selectedTemplate) {
    //   // if (index !== -1) {
    //   //   tempArr[index] = {
    //   //     id: singleTreatmentNoteObj?.id,
    //   //     appointment_id: singleTreatmentNoteObj?.appointment_id || '',
    //   //     version_code: singleTreatmentNoteObj?.version_code || '',
    //   //     version_date: singleTreatmentNoteObj?.updated_at || '',
    //   //     patient_id: patientId || '',
    //   //     template_id: singleTreatmentNoteObj?.template_note_id || '',
    //   //     content: {
    //   //       sections: selectedTemplate || [],
    //   //     },
    //   //   };
    //   // } else {
    //   //   if (status !== 'Finalize') {
    //   //     tempArr.push({
    //   //       id: '',
    //   //       appointment_id: singleTreatmentNoteObj?.appointment_id || '',
    //   //       version_code: singleTreatmentNoteObj?.version_code || '',
    //   //       version_date: singleTreatmentNoteObj?.updated_at || '',
    //   //       patient_id: patientId || '',
    //   //       template_id: singleTreatmentNoteObj?.template_note_id || '',
    //   //       content: {
    //   //         sections: selectedTemplate || [],
    //   //       },
    //   //     });
    //   //   }
    //   // }

    //   tempArr.push({
    //     id: index !== -1 ? singleTreatmentNoteObj?.id : '',
    //     appointment_id: singleTreatmentNoteObj?.appointment_id || '',
    //     version_code: singleTreatmentNoteObj?.version_code || '',
    //     version_date: singleTreatmentNoteObj?.updated_at || '',
    //     patient_id: patientId || '',
    //     template_id: singleTreatmentNoteObj?.template_note_id || '',
    //     content: {
    //       sections: selectedTemplate || [],
    //     },
    //   });
    // }

    // console.log({ tempArr, singleTreatmentNoteObj, treatmentNotesList, selectedTemplate });

    // const past_medical_history =
    //   medicalHistory?.past_medical_history !== null
    //     ? {
    //       title: medicalHistory?.past_medical_history,
    //     }
    //     : null;
    // const past_surgical_history =
    //   medicalHistory?.past_surgical_history !== null
    //     ? {
    //       title: medicalHistory?.past_surgical_history,
    //     }
    //     : null;
    // const birth_history =
    //   medicalHistory?.birth_history !== null
    //     ? {
    //       title: medicalHistory?.birth_history,
    //     }
    //     : null;
    // const vaccination_history =
    //   medicalHistory?.vaccination_history !== null
    //     ? {
    //       title: medicalHistory?.vaccination_history,
    //     }
    //     : null;
    // const past_dental_history =
    //   medicalHistory?.past_dental_history !== null
    //     ? {
    //       title: medicalHistory?.past_dental_history,
    //     }
    //     : null;

    const proVisiionalDiagnosis = provisional_diagnosis?.map((i) => ({ diagnosis_id: i?.id, type: i?.status?.type }));
    const finalDiagnosis = final_diagnosis?.map((i) => ({ diagnosis_id: i?.id, type: i?.status?.type }));
    const diagnosis_medical_history =
      medicalHistory?.diagnosis_medical_history !== null
        ? medicalHistory?.diagnosis_medical_history === '<p><br></p>'
          ? null
          : {
              title: medicalHistory?.diagnosis_medical_history || '',
            }
        : null;

    const chief_complaint_medical_history =
      medicalHistory?.chief_complaint_medical_history !== null
        ? medicalHistory?.chief_complaint_medical_history === '<p><br></p>'
          ? null
          : {
              title: medicalHistory?.chief_complaint_medical_history || '',
            }
        : null;

    const patient_history_medical_history =
      medicalHistory?.patient_history_medical_history !== null
        ? medicalHistory?.patient_history_medical_history === '<p><br></p>'
          ? null
          : {
              title: medicalHistory?.patient_history_medical_history || '',
            }
        : null;
    const patient_illness_medical_history =
      medicalHistory?.patient_illness_medical_history !== null
        ? medicalHistory?.patient_illness_medical_history === '<p><br></p>'
          ? null
          : {
              title: medicalHistory?.patient_illness_medical_history || '',
            }
        : null;

    const physical_examination_medical_history =
      medicalHistory?.physical_examination_medical_history !== null
        ? medicalHistory?.physical_examination_medical_history === '<p><br></p>'
          ? null
          : {
              title: medicalHistory?.physical_examination_medical_history || '',
            }
        : null;

    const treatment_plan_medical_history =
      medicalHistory?.treatment_plan_medical_history !== null
        ? medicalHistory?.treatment_plan_medical_history === '<p><br></p>'
          ? null
          : {
              title: medicalHistory?.treatment_plan_medical_history || '',
            }
        : null;

    const subjective_soap =
      soapNoteObj?.subjective_soap !== null
        ? soapNoteObj?.subjective_soap === '<p><br></p>'
          ? null
          : {
              title: soapNoteObj?.subjective_soap,
            }
        : null;
    const objective_soap =
      soapNoteObj?.objective_soap !== null
        ? soapNoteObj?.objective_soap === '<p><br></p>'
          ? null
          : {
              title: soapNoteObj?.objective_soap,
            }
        : null;
    const assessment_soap =
      soapNoteObj?.assessment_soap !== null
        ? soapNoteObj?.assessment_soap === '<p><br></p>'
          ? null
          : {
              title: soapNoteObj?.assessment_soap,
            }
        : null;
    const plan_soap =
      soapNoteObj?.plan_soap !== null
        ? soapNoteObj?.plan_soap === '<p><br></p>'
          ? null
          : {
              title: soapNoteObj?.plan_soap,
            }
        : null;

    const body = {
      appointment_id: aptId,
      patient_id: patientId,
      patient_type: SingleAptClinicObj?.patient_type,
      staff_id: SingleAptClinicObj?.staff_id,
      sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
      patient_mrn: SingleAptClinicObj?.patient_mrn,
      status: status,
      vital_sign: vitalArr,
      allergies,
      // past_medical_history,
      // past_surgical_history,
      // birth_history,
      // vaccination_history,
      // past_dental_history,
      diagnosis_medical_history,
      chief_complaint_medical_history,
      patient_history_medical_history,
      patient_illness_medical_history,
      physical_examination_medical_history,
      treatment_plan_medical_history,
      subjective_soap,
      objective_soap,
      assessment_soap,
      plan_soap,
      presenting_complaint: chief_complaints,
      body_sites,
      hpi_remarks: hpi_remarks?.title !== '' ? hpi_remarks : null,
      present_illness,
      provisional_diagnosis: proVisiionalDiagnosis,
      final_diagnosis: finalDiagnosis,
      cash_billing: newArr,
      // template_note: tempArr || [],
      billing: makeBillingObject(),
      speciality_id: SingleAptClinicObj?.speciality_id,
      clinic_comment: clinic_comment?.title === '<p><br></p>' || clinic_comment?.title === '' ? null : clinic_comment,
      activity_log: activityLogs?.length ? activityLogs : '',
      comment: '',
    };

    dispatch(CreateAptNotes(body)).then(() => {
      dispatch(
        handleVitalSigns({
          type: '',
        })
      );
      // Reset application state after saving
      initialSoapNoteRef.current = JSON.parse(JSON.stringify(soapNoteObj));
      initialClinicalCommentRef.current = JSON.parse(JSON.stringify(clinic_comment));
      initialMedicalHistoryRef.current = JSON.parse(JSON.stringify(medicalHistory));

      // Clear other states
      setIsBlocking(false);
      setPreventNavigation(false);
      dispatch(handleResetAllClinical());
      setValue('search_template', null);
      // dispatch(GetTreatmentNotes(aptId));
      dispatch(
        ViewPatientTemplate({
          business_unit_id: SingleAptClinicObj?.business_unit_id || '',
          patient_id: SingleAptClinicObj?.id || '',
          practitioner_id: SingleAptClinicObj?.staff_id || '',
          specialty_id: SingleAptClinicObj?.speciality_id || '',
          appointment_id: aptId || '',
          template_id: '',
          template_type: '',
          start_date: '',
          end_date: '',
          start_point: 0,
          limit: 100000,
        })
      );
      dispatch(handleTreatmentNote({ type: 'empty', singleObj: {} }));
      setSelectedTemplate(null);
      setTempObj(null);

      // console.log('com3e here :::');
      setPrevNote(null);
      reset();
      if (active === 'vital-signs') {
        dispatch(SingleAptClinicVitalSigns(aptId));
        dispatch(handleVitalSigns({ type: 'reset' }));
      }
      setOpen(false);
    });
  };

  const clearHistoryAndNavigate = (path) => {
    // Ensure we're using just the pathname
    const cleanPath = new URL(path, window.location.origin).pathname;

    // Update URL and navigate without reload
    window.history.replaceState(null, '', cleanPath);
    navigate(cleanPath, { replace: true });
  };

  const handleSavedAsDraft = () => {
    handleSave('Save');
    setTimeout(() => {
      if (nextPath) {
        setPreventNavigation(false);
        // history.pushState(null, '', nextPath);
        clearHistoryAndNavigate(nextPath);
        setNextPath(null);
      }
    }, 1750);
    // Reset states
    onClose();
  };

  const handleClose = () => {
    if (nextPath) {
      clearHistoryAndNavigate(nextPath);
      window.history.replaceState(null, '', nextPath);
      navigate(nextPath, { replace: true });
    }

    // Reset states
    setPreventNavigation(false);
    setIsBlocking(false);
    onClose();
  };
  // Modify your click handler
  const handleClick = (to) => {
    if (to === 'referral' && SingleAptClinicObj?.staff_information?.allow_referral !== 1) {
      toast.warn('Practitioner don’t have permission for referral');
      return;
    } else {
      navigate(`/clinical/patient-view/${aptId}/${patientId}#${to}`);
      setActive(to);
    }
  };

  const makeBillingObject = () => {
    var sArr = [];
    var grandQty = 0;
    var grandGross = 0;
    var grandDiscAmt = 0;
    var grandBeforeVatAmt = 0;
    var grandVatAmt = 0;
    var grandVatExmptAmt = 0;
    var grandTotal = 0;
    selectedServicesAndPackages?.map((i) => {
      if (i.status == 'Approved') {
        return;
      }
      var taxCountryId = i?.tax_information?.exclude_nationality
        ?.split(',')
        ?.find((x) => x == SingleAptClinicObj?.country_id);
      var servicePkgObj = { ...i };
      var iPrice = parseFloat(i?.price) || 0;
      var iQty = parseFloat(i?.quantity) || 0;
      var iDisc = parseFloat(i?.discount) || 0;
      // var iDiscAmt = parseFloat(i?.discount_amount);
      var iTax = parseFloat(i?.tax_information?.precentage) || 0;

      var sGrossAmt = getGrossAmount(iQty, iPrice);
      var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
      var sNetBeforeVat = sGrossAmt - sDiscAmt;
      var sVatAmt = (sNetBeforeVat / 100) * iTax;
      var sVatExmpt = taxCountryId ? sVatAmt : 0;
      var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

      var servicePkgObj = {
        id: i?.id,
        code: i?.code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
        english_description: i?.english_description,
        arabic_description: i?.arabic_description,
        classification: i?.classification_information?.name,
        sub_classification: i?.sub_classification_information?.name,
        price: i?.price,
        gross_amount: sGrossAmt,
        discount: i?.discount,
        discount_amount: sDiscAmt,
        before_vat: sNetBeforeVat,
        vat: sVatAmt,
        vat_exemption: sVatExmpt,
        net_amount: sNetAmt,
        service_duration: i?.service_duration || '',
        tax: i?.tax_information?.precentage || '',
        no_of_session: i?.no_of_session || '',
        discount_type: i?.discount_type || '%',
        quantity: i?.quantity,
        type: i?.type || '',
        approval: 'No',
        ins_credit_vat_exempt: '',
        allow_bulk: i?.inventory_setting_information?.allow_bulk || false,
      };
      if (i?.type === 'Service') {
        servicePkgObj.service_type = i?.service_type;
        grandQty += i?.quantity;
        grandGross += sGrossAmt;
        grandDiscAmt += sDiscAmt;
        grandBeforeVatAmt += sNetBeforeVat;
        grandVatAmt += sVatAmt;
        grandVatExmptAmt += sVatExmpt;
        grandTotal += sNetAmt;
      } else {
        var pkgPrice = 0;
        var pkgNetAmt = 0;
        var pkgGross = 0;
        var pkgBeforeVat = 0;
        var pkgDiscAmt = 0;
        var pkgVatExmpt = 0;
        var pkgVatAmt = 0;
        var pkgServices = [];
        var orderTypeList = i?.services?.map((sI) => {
          var taxCountryId = sI?.tax_information?.exclude_nationality
            ?.split(',')
            ?.find((x) => x == SingleAptClinicObj?.country_id);
          var sIPrice = parseFloat(sI?.price);
          var sIQty = parseFloat(sI?.quantity);
          var sIDisc = parseFloat(sI?.discount);
          var iTax = parseFloat(sI?.tax_information?.precentage);

          var newQty = iQty * sIQty;
          var newGrossAmount = getGrossAmount(newQty, sIPrice);
          var newDiscAmt = getDiscountAmount(sIDisc, newQty, sIPrice);
          // var newDiscAmt = iQty * sI?.discount_amount;
          var newBeforeVat = newGrossAmount - newDiscAmt;
          var newVatAmount = (newBeforeVat / 100) * iTax;
          var newVatExmpt = taxCountryId ? newVatAmount : 0;
          var newNetAmt = newBeforeVat + newVatAmount - newVatExmpt;

          var innerServiceObj = {
            id: sI?.id,
            code: sI?.code,
            nphies_code: sI?.nphies_code,
            other_code: sI?.other_code || '',
            service_type: sI?.service_type,
            english_description: sI?.english_description,
            arabic_description: sI?.arabic_description,
            classification: sI?.classification_information?.name,
            sub_classification: sI?.sub_classification_information?.name,
            price: sIPrice,
            gross_amount: newGrossAmount,
            discount: sI?.discount,
            discount_amount: newDiscAmt,
            before_vat: newBeforeVat,
            vat: newVatAmount,
            vat_exemption: newVatExmpt,
            net_amount: newNetAmt,
            service_duration: sI?.service_duration || '',
            tax: sI?.tax_information?.precentage || '',
            no_of_session: sI?.no_of_session || '',
            quantity: newQty,
            type: sI?.type || '',
            discount_type: sI?.discount_type || '%',
            approval: 'No',
            allow_bulk: sI?.inventory_setting_information?.allow_bulk || false,
          };

          pkgServices.push(innerServiceObj);

          pkgPrice += sIPrice;
          pkgNetAmt += newNetAmt;
          pkgGross += newGrossAmount;
          pkgBeforeVat += newBeforeVat;
          pkgDiscAmt += newDiscAmt;
          pkgVatExmpt += newVatExmpt;
          pkgVatAmt += newVatAmount;

          grandQty += newQty;
          grandGross += newGrossAmount;
          grandDiscAmt += newDiscAmt;
          grandBeforeVatAmt += newBeforeVat;
          grandVatAmt += newVatAmount;
          grandVatExmptAmt += newVatExmpt;
          grandTotal += newNetAmt;
          return sI?.service_type;
        });
        const uniqueArray = [...new Set(orderTypeList)];
        servicePkgObj.price = pkgPrice;
        servicePkgObj.net_amount = pkgNetAmt;
        servicePkgObj.gross_amount = pkgGross;
        servicePkgObj.before_vat = pkgBeforeVat;
        servicePkgObj.discount_amount = pkgDiscAmt;
        servicePkgObj.vat_exemption = pkgVatExmpt;
        servicePkgObj.vat = pkgVatAmt;
        servicePkgObj.services = pkgServices;
        servicePkgObj.start_date = i?.start_date;
        servicePkgObj.end_date = i?.end_date;
        servicePkgObj.service_type = uniqueArray?.toString();
      }
      sArr.push(servicePkgObj);
    });

    var mainOrderTypeList = sArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];
    return {
      gross_amt: grandGross || 0,
      discount_amt: grandDiscAmt || 0,
      before_vat_amt: grandBeforeVatAmt || 0,
      vat_amt: grandVatAmt || 0,
      vat_exempt_amt: grandVatExmptAmt || 0,
      grand_total: grandTotal || 0,
      quantity: grandQty || 0,
      so_type: 'Cash',
      paid_status: 'Unpaid',
      pending_total: 0,
      paid_total: 0,
      so_section: 'Single',
      service_type: getUniqueOrderArr?.toString(),
      so_information: {
        net_before_vat: grandBeforeVatAmt || 0,
        tax: grandVatAmt || 0,
        citizen_vat_exemption: grandVatExmptAmt || 0,
        net_amount: grandTotal || 0,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: grandTotal || 0,
        insurance_credit_receivable: 0,
        vat_on_insurance_credit_receivable: 0,
        net_insurance_credit_receivable: 0,
        coInsurance: 0,
        policy_id: '',
        coInsuranceMax: 0,
        class_id: '',
        insurance_id: '',
        credit_by_id: '',
        credit_company_id: '',
        credit_id: '',
      },
      bill_services: sArr,
      // added 09-10-24
      cash_customer_id: '',
      ins_credit_customer_id: '',
    };
  };

  useEffect(() => {
    dispatch(storeAppointmentID(aptId));
  }, []);

  useEffect(() => {
    if (hasAccess) {
      setHasAccess(false);
      dispatch(handleOpenMedicalRecord(true));
    }
  }, [hasAccess]);

  const patientTreatmentList = [
    {
      title: 'Bill Items',
      to: 'invest-proced',
      role: clinical_bill_item?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceInvestigation
            invoice={SingleAptClinicObj}
            tableData={selectedServicesAndPackages}
            SingleAptClinicObj={SingleAptClinicObj}
            printedName={userData?.name}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Vital Signs',
      to: 'vital-signs',
      role: clinical_vital_signs_module?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <VitalSignsPrint
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            tableData={vitalSignsList}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Allergies',
      to: 'allergies',
      role: clinical_allergies_module?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceAllergies
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            tableData={allergies}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Medical History',
      to: 'history-and-examination',
      role: clinical_medical_history_module?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceMedicalHistory
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            data={medicalHistory}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'CCHPI',
      to: 'complaint',
      role: clinical_cchpi_module?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceCCHPI
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            {...{
              body_sites,
              hpi_remarks,
              present_illness,
              provisional_diagnosis,
              chief_complaints,
            }}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Final Diagnosis',
      to: 'diagnosis',
      role: clinical_final_diagnosis_module?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceDiagnosis
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            tableData={final_diagnosis}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Assessment Forms',
      to: 'treatment-forms',
      role: clinical_treatment_forms_module?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          {/* <InvoiceDiagnosis
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            tableData={final_diagnosis}
            printedName={userData?.name}
          /> */}
          <InvoiceAssessmentForm
            invoice={SingleAptClinicObj}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={selectedTemplateForm || []}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Treatment Plans',
      to: 'treatment-plan',
      role: clinical_treatment_forms_module?.view,
      print: (
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceAssessmentForm
            invoice={SingleAptClinicObj}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={selectedTemplateTreatmentPlan || []}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Attendance Forms',
      to: 'attendance-form',
      role: clinical_treatment_forms_module?.view,
      print: (
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceAssessmentForm
            invoice={SingleAptClinicObj}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={selectedTemplateAttendanceForm || []}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Policy Forms',
      to: 'policy-form',
      role: clinical_treatment_forms_module?.view,
      print: (
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceAssessmentForm
            invoice={SingleAptClinicObj}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={selectedTemplatePolicyForm || []}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Consent Forms',
      to: 'consent-forms',
      role: clinical_treatment_forms_module?.view,
      print: (
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceAssessmentForm
            invoice={SingleAptClinicObj}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={selectedTemplateConsentForm || []}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'SOAP Notes',
      to: 'soap-notes',
      role: clinical_soap_notes?.view,
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceSoapNotes
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            data={soapNoteObj}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Notes',
      to: 'notes',
      role: clinical_notes?.view,
      print: (
        <>
          <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
            <InvoiceNotes
              show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
              invoice={SingleAptClinicObj}
              data={clinic_comment}
              printedName={userData?.name}
            />
          </InvoiceNewToolbar>
        </>
      ),
    },
    {
      title: 'Referral',
      to: 'referral',
      // role: clinical_treatment_forms_module?.view, // change the permission
      role: clinical_treatment_forms_module?.view, // change the permission
      print: <></>,
    },
    {
      title: 'Documents',
      to: 'documents',
      role: clinical_documents?.view, // change the permission
      print: <></>,
    },
    {
      title: 'Comments',
      to: 'comments',
      role: clinical_comments?.view, // change the permission
      print: (
        // <InvoiceToolbar handleOpen={() => { }}>
        <InvoiceNewToolbar documentTitle={userData?.name} handleOpen={() => {}}>
          <InvoiceComments
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            invoice={SingleAptClinicObj}
            data={doctor_clinic_comments}
            printedName={userData?.name}
          />
        </InvoiceNewToolbar>
      ),
    },
    {
      title: 'Consent Forms',
      to: 'consent-forms',
      role: clinical_consent_forms?.view, // change the permission
      print: <></>,
    },
    // {
    //   title: 'Prescription Medicine',
    //   to: 'presc-medic',
    //   role: clinical_prescription_medicine_module?.view,
    // },
  ];

  useEffect(() => {
    var defaultHash = hash?.split('#')[1];
    if (defaultHash === 'invest-proced') {
      const findOne = patientTreatmentList?.find((item) => item?.to === defaultHash);
      if (findOne?.role) {
        setActive(hash?.split('#')[1] || 'invest-proced');
        navigate(`/clinical/patient-view/${aptId}/${patientId}#${hash?.split('#')[1] || 'invest-proced'}`);
      } else {
        const findOne = patientTreatmentList?.find((item) => item?.role);
        // console.log({ findOne, hash: hash?.split('#')[1] });
        setActive(findOne?.to || 'invest-proced');
        navigate(`/clinical/patient-view/${aptId}/${patientId}#${findOne?.to || 'invest-proced'}`);
      }
    } else {
      const findOne = patientTreatmentList?.find((item) => item?.role);
      // console.log({ findOne, hash: hash?.split('#')[1] });
      setActive(findOne?.to || 'invest-proced');
      navigate(`/clinical/patient-view/${aptId}/${patientId}#${findOne?.to || 'invest-proced'}`);
    }

    if (singleNoteId) {
      setSelectedTemplate(singleTreatmentNoteObj?.content?.sections);
    }
  }, [singleNoteId]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const sidebarStyle = {
    position: 'relative',
    height: '100%',
    width: { xs: isSidebarOpen ? '100%' : '0', xs: isSidebarOpen ? '60%' : '0', md: isSidebarOpen ? '25%' : '0' },
    overflow: 'hidden',
    transition: 'width 0.3s ease-in-out',
    borderLeft: isSidebarOpen ? '2px 0 5px rgba(0,0,0,0.3)' : 'none',
  };

  const contentStyle = {
    width: { xs: isSidebarOpen ? '0%' : '100%', sm: isSidebarOpen ? '75%' : '100%' },
    transition: 'margin-left 0.3s ease-in-out, width 0.3s ease-in-out',
  };

  const handleDisableFile = () => {
    var isDisabled = false;
    if (noEdit) isDisabled = true;
    else if (SingleAptClinicObj?.clinic_note_status === 'Finalize') {
      if (buInfo?.setting?.edit_finilize_clinical_notes) {
        if (SingleAptClinicObj?.staff_id == userData?.id) {
          if (userData?.user_settings?.edit_my_clinic_notes) {
            isDisabled = false;
          } else {
            isDisabled = true;
          }
        } else {
          if (userData?.user_settings?.edit_all_clinic_notes) {
            isDisabled = false;
          } else {
            isDisabled = true;
          }
        }
      } else {
        isDisabled = true;
      }
    }
    return isDisabled;
  };

  const disabledStatus = handleDisableFile();

  const handleViewAppt = () => {
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: { id: aptId },
      })
    );
  };

  return (
    <>
      <Grid container spacing={1} marginTop={0}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/clinical" />
              {t('Treatment details')}
              <IconButton
                onClick={toggleSidebar}
                sx={{
                  ml: 2,
                }}
              >
                <SlideshowIcon sx={{ transform: `rotate(${!isSidebarOpen ? '0' : '180deg'})` }} />
              </IconButton>
            </HeadTitle>
            <Wrapper>
              {clinical_patient_medical_history?.view && (
                <MuiSubmitBtn
                  text={t('Medical History')}
                  // disabled={disabledStatus}
                  width="9rem"
                  height="2rem"
                  onClick={() => dispatch(handleOpenMedicalHistory(true))}
                />
              )}
              <MuiSubmitBtn
                text={t('medical_records')}
                // disabled={disabledStatus}
                width="9rem"
                height="2rem"
                onClick={() => {
                  checkAccess();
                  // dispatch(handleOpenMedicalRecord(true));
                }}
              />
              <MuiSubmitBtn
                text="Save as draft"
                // disabled={!isDraft}
                disabled={disabledStatus}
                width="9rem"
                height="2rem"
                onClick={() => handleSave('Save')}
              />
              <MuiSubmitBtn
                text="Save as finalize"
                // disabled={isDraft}
                disabled={disabledStatus}
                width="9rem"
                height="2rem"
                onClick={() => setOpen(true)}
              />
              {patientTreatmentList.map(({ print, to }) => {
                if (to === active) {
                  return print;
                } else {
                  return <></>;
                }
              })}

              <IconButton onClick={(event) => setShow(event.currentTarget)}>
                <MoreVertIcon />
              </IconButton>
              <IconButton onClick={() => setShowPtDetails((o) => !o)}>
                <SlideshowIcon sx={{ transform: `rotate(${showPtDetails ? '0' : '180deg'})` }} />
              </IconButton>
              <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                <MenuItem
                  onClick={() => {
                    setShow(null);
                    // dispatch(getPrintClinicalNote(aptId))
                    dispatch(getPrintMedicalRecord(aptId))
                      .unwrap()
                      .then(({ data }) => {
                        if (data.success) {
                          setPrintData(data?.data);
                          dispatch(
                            GetRecordSingleServiceOrderAppointment({
                              appointment_id: aptId,
                              business_unit_id: buInfo?.id,
                              bill_type: SingleAptClinicObj?.patient_type || 'Cash',
                              practitioner_id: SingleAptClinicObj?.staff_id,
                              patient_id: SingleAptClinicObj?.id,
                              gender: SingleAptClinicObj?.gender,
                              type: SingleAptClinicObj?.class_relation_id ? 'Service Order' : 'Appointment',
                            })
                          )
                            .unwrap()
                            .then(({ data }) => {
                              if (data.success) {
                                setServicesData(data?.data);
                              }
                            });
                        }
                      });
                  }}
                >
                  Visit summary
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    // setShow(null);
                    handleViewAppt();
                  }}
                >
                  View appointment
                </MenuItem>
                {/* <MenuItem
                  onClick={() => {
                    setShow(null);
                  }}
                >
                  Add image
                </MenuItem> */}
              </DropDown>
            </Wrapper>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} sx={{ display: 'flex', overflow: 'hidden' }}>
          <Box sx={{ ...sidebarStyle }}>
            <Box sx={{ padding: '1rem' }}>
              <InpatientSideList active={active} handleClick={handleClick} isSideBar={false} />
            </Box>
          </Box>
          <Box sx={{ ...contentStyle, ...boxWrapper, display: { sm: 'block', xs: isSidebarOpen ? 'none' : 'block' } }}>
            <Box>
              {active === 'invest-proced' && (
                <AddUpdateInventigation setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
              )}
              {active === 'vital-signs' && clinical_vital_signs_module?.view && (
                <VitalSigns setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
              )}
              {active === 'allergies' && (
                <AllergiesAndImmunization setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
              )}
              {active === 'history-and-examination' && (
                <HistoryAndExamination setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
              )}
              {active === 'complaint' && (
                <PresentingComplaint setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
              )}
              {active === 'presc-medic' && (
                <PrescriptionMedicine setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
              )}
              {active === 'diagnosis' && <FinalDiagnosis setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'soap-notes' && <SoapForms setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'notes' && <NoteForms setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'medicines' && <>Medicines</>}
              {active === 'documents' && <DocumentForm setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'referral' && <Referral setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'comments' && <Comments setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'logs' && <Logs setIsDraft={setIsDraft} disabledStatus={disabledStatus} />}
              {active === 'treatment-forms' && (
                <ClinicalTreatmentForm
                  watch={watch}
                  control={control}
                  reset={reset}
                  selectedTemplate={selectedTemplate}
                  setSelectedTemplate={setSelectedTemplate}
                  prevNote={prevNote}
                  setPrevNote={setPrevNote}
                  tempObj={tempObj}
                  setTempObj={setTempObj}
                  setIsDraft={setIsDraft}
                  disabledStatus={disabledStatus}
                />
              )}
              {active === 'treatment-plan' && (
                <ClinicalTreatmentPlan
                  watch={watch}
                  control={control}
                  reset={reset}
                  selectedTemplate={selectedTemplate}
                  setSelectedTemplate={setSelectedTemplate}
                  prevNote={prevNote}
                  setPrevNote={setPrevNote}
                  tempObj={tempObj}
                  setTempObj={setTempObj}
                  setIsDraft={setIsDraft}
                  // isPlan={true}
                  disabledStatus={disabledStatus}
                />
              )}
              {active === 'attendance-form' && (
                <ClinicalAttendanceForm
                  watch={watch}
                  control={control}
                  reset={reset}
                  selectedTemplate={selectedTemplate}
                  setSelectedTemplate={setSelectedTemplate}
                  prevNote={prevNote}
                  setPrevNote={setPrevNote}
                  tempObj={tempObj}
                  setTempObj={setTempObj}
                  setIsDraft={setIsDraft}
                  disabledStatus={disabledStatus}
                />
              )}
              {active === 'policy-form' && (
                <ClinicalPolicyForm
                  watch={watch}
                  control={control}
                  reset={reset}
                  selectedTemplate={selectedTemplate}
                  setSelectedTemplate={setSelectedTemplate}
                  prevNote={prevNote}
                  setPrevNote={setPrevNote}
                  tempObj={tempObj}
                  setTempObj={setTempObj}
                  setIsDraft={setIsDraft}
                  disabledStatus={disabledStatus}
                />
              )}
              {active === 'consent-forms' && (
                // <TreatmentConsentForms setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
                <ClinicaConsentForm
                  watch={watch}
                  control={control}
                  reset={reset}
                  selectedTemplate={selectedTemplate}
                  setSelectedTemplate={setSelectedTemplate}
                  prevNote={prevNote}
                  setPrevNote={setPrevNote}
                  tempObj={tempObj}
                  setTempObj={setTempObj}
                  setIsDraft={setIsDraft}
                  disabledStatus={disabledStatus}
                />
              )}
            </Box>
          </Box>
        </Grid>
      </Grid>

      <MuiDialog open={open} title={''} size="xs">
        <Grid container>
          <Grid item xs={12}>
            <Box>
              <Typography color={'primary'} fontWeight={'600'}>
                By clicking on this all your clinical notes shall finalized and can not be edited. Are you sure?
              </Typography>
            </Box>
            <Box sx={{ ml: 'auto', mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="outlined" size="small" color={'error'} onClick={() => setOpen(false)}>
                cancel
              </Button>
              <MuiSubmitBtn
                variant="contained"
                text="okay"
                height="30px"
                width=""
                onClick={() => handleSave('Finalize')}
              />
            </Box>
          </Grid>
        </Grid>
      </MuiDialog>
      {isOpenMedicalRecord && (
        <MuiSideModal
          width={75}
          title={t('medical_records')}
          open={isOpenMedicalRecord}
          close={() => {
            dispatch(handleOpenMedicalRecord(false));
            dispatch(GetClinicalMedicalhistory(aptId))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  // setLoading(false);
                }
              });
          }}
        >
          <MedicalRecords
            close={() => {
              dispatch(handleOpenMedicalRecord(false));
            }}
          />
        </MuiSideModal>
      )}

      {isOpenMedicalHistory && (
        <MuiSideModal
          width={75}
          title={t('Medical History')}
          open={isOpenMedicalHistory}
          close={() => {
            dispatch(handleOpenMedicalHistory(false));
          }}
        >
          <PatientMedicalHistory />
        </MuiSideModal>
      )}
      <UnSavedChangedDialog openDialog={openDialog} handleSaveAsDraft={handleSavedAsDraft} handleClose={handleClose} />
      <FileAccessPasswordModal
        pID={patientId}
        buID={buInfo?.id}
        setHasAccess={setHasAccess}
        showPasswordModal={showPasswordModal}
        closePasswordModal={closePasswordModal}
      />
      {printData && (
        // <PrintComponent
        //   text={'Visit summary'}
        //   onPrintOpen={() => setPrintData(null)}
        //   child={
        //     <InvoiceVisitSummary
        //       roleHasPermissionList={roleHasPermissionList}
        //       invoice={SingleAptClinicObj}
        //       printData={printData}
        //       servicesData={servicesData}
        //       printedName={userData?.name}
        //       show_only_added_clinical_notes={
        //         !logedinBusinessunitList[0]?.setting?.show_only_added_clinical_notes
        //       }
        //     />
        //   }
        // />
        <>
          <InvoiceNewToolbar
            documentTitle={userData?.name}
            handleOpen={() => {}}
            isOpen={true}
            onPrintOpen={() => setPrintData(null)}
          >
            <InvoiceVisitSummary
              roleHasPermissionList={roleHasPermissionList}
              invoice={SingleAptClinicObj}
              printData={printData}
              servicesData={servicesData}
              printedName={userData?.name}
              show_only_added_clinical_notes={!logedinBusinessunitList[0]?.setting?.show_only_added_clinical_notes}
            />
          </InvoiceNewToolbar>
        </>
      )}
    </>
  );
};

export default InPatientTreatment;
