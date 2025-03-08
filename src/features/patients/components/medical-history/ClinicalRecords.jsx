import { Box, Collapse, Grid, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import {
  GetCaseSummary,
  GetRecordSingleServiceOrderAppointment,
  getPrintClinicalNote,
  getPrintMedicalRecord,
} from 'src/features/clinical/config/ClinicalApi';
import SummaryView from 'src/features/clinical/pages/in-patient-treatment/components/blocks/SummaryView';
import MedicalRecordSkeleton from 'src/features/clinical/pages/in-patient-treatment/skeletons/MedicalRecordSkeleton';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import InvoiceVisitSummary from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceVisitSummary';
import DataTable from 'react-data-table-component';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { DeleteCustomer } from 'src/features/sales/pages/customers/config/CustomerApi';
import MuiModal from 'src/components/ui/MuiModal';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import ViewSidebar from './ViewSidebar';
import VitalSignView from './view-blocks/VitalSignView';
import MedicalHistoryView from './view-blocks/MedicalHistoryView';
import AllergyView from './view-blocks/AllergyView';
import DocumentView from './view-blocks/DocumentView';
import ReferralView from './view-blocks/ReferralView';
import NoteFormView from './view-blocks/NoteFormView';
import SoapFormsView from './view-blocks/SoapFormsView';
import PresentingComplaint from './view-blocks/CheifComplaintView';
import FinalDiagnosis from './view-blocks/FinalDiagnososView';
import TreatmentFormsView from './view-blocks/TreatmentForms';
import { HeadTitle, TitleWrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import i18n from 'src/i18n/i18n';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import InPatientDrawer from 'src/features/clinical/pages/in-patient-treatment/InPatientDrawer';
import { InvoiceToolbar } from '../../utils/patient-treatmentnotes/treatmentnote-print';
import VitalSignsPrint from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceVitalSigns';
import InvoiceAllergies from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceAllergies';
import InvoiceMedicalHistory from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceMedicalHistory';
import InvoiceCCHPI from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceCCHPI';
import InvoiceDiagnosis from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceDiagnosis';
import InvoiceSoapNotes from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceSoapNotes';
import InvoiceNotes from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceNotes';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { pWrapper } from '../AddUpdatePatient';
import CommentTableView from './view-blocks/CommentTableView';
import InvoiceComments from 'src/features/clinical/pages/in-patient-treatment/invoices/InvoiceComments';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';
import { toast } from 'react-toastify';
import moment from 'moment';
import { HtmlTooltip, boxWrapper } from 'src/services/shared/sharedStyle';
import DescriptionIcon from '@mui/icons-material/Description';
import { fTimeString } from 'src/utils/formatTime';
import MuiChip from 'src/components/form/MuiChip';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import EditIcon from '@mui/icons-material/Edit';
import PrintComponent from 'src/components/ui/PrintComponent';

export const PatientApptStatus = ({ row }) => {
  return (
    <>
      {row?.appt_status_information?.id ? (
        <MuiChip
          color={row?.appt_status_information?.font_colour}
          bgColor={row?.appt_status_information?.colour}
          label={row?.appt_status_information?.name}
        />
      ) : (
        ''
      )}
    </>
  );
};

const ClinicalRecords = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { pathname } = useLocation();

  const patientId = pathname?.split('/')[3];
  // const patientId = pathname?.split('/')[4];
  const dataFetchedRef = useRef();
  const { caseSummaryList } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { singlePatientView } = useSelector((state) => state.PatientSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const {
    clinical_vital_signs_module,
    clinical_allergies_module,
    clinical_medical_history_module,
    clinical_cchpi_module,
    clinical_investigation_module,
    clinical_prescription_medicine_module,
    clinical_final_diagnosis_module,
    clinical_treatment_forms_module,
  } = roleHasPermissionList;

  // console.log(caseSummaryList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(null);
  const [toggle, setToggle] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [printData, setPrintData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [actionId, setActionId] = useState('');
  const [appointmentData, setAppointmentData] = useState('');
  const [active, setActive] = useState('');
  const [isShowDetails, setIsShowDetails] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [totalRows, setTotalRows] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);  
  const [openM, setOpenM] = useState(false);

  const {
    vital_sign,
    vitalSignsList,
    allergies,
    medicalHistory,
    soapNoteObj,
    chief_complaints,
    body_sites,
    hpi_remarks,
    present_illness,
    provisional_diagnosis,
    final_diagnosis,
    doctor_clinic_comments,
    selectedServicesPackages,
    // SingleAptClinicObj,
    singleTreatmentNoteObj,
    treatmentNotesList,
    clinic_comment,
    singleNoteId,
    selectedServicesAndPackages,
    treatmentSelectedServicesAndPackages,
  } = useSelector((state) => state.ClinicalSlice);

  // useEffect(() => {
  //   if (dataFetchedRef.current) return;
  //   dataFetchedRef.current = true;
  //   const body = {
  //     appointment_id: aptId,
  //     patient_id: patientId,
  //     start_point: 0,
  //     limit: 10,
  //   };
  //   setLoading(true);
  //   dispatch(GetCaseSummary(body)).then(() => {
  //     setLoading(false);
  //   });
  // }, []);


  let body = {
    appointment_id: '',
    patient_id: patientId,
    start_point: page,
    limit: rowsPerPage,
    start_date: "",
    end_date: "",
    staff_id: [],
    sub_speciality_id: "",
    appointment_status: "",
    appointment_number: "",
    added_note : ""
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetCaseSummary(body)).then((res) => {
      setLoading(false);
      setTotalRows(res?.payload?.data?.total_rows);
    });
    // dispatch(GetCustomers(body))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       setLoading(false);
    //     }
    //   });
  };

  useEffect(() => {
    fetchList();
    setActive('vital-signs');
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCustomer(actionId)).then(() => {
        fetchList();
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    body.search = data.search || '';
    fetchList();
  };

  const MedicalRecordView = ({ row }) => {
    const handleOpen = () => {
      setAppointmentData(row);
      setIsShowDetails(true);
    };
    return (
      <>
        <Box className="styledLink" onClick={() => handleOpen()}>
          {row?.appointment_date || '-'}
        </Box>
      </>
    );
  };

  const handlePreviousVisitPrint = (item) => {
      setOpen(item?.id);
      setShow(null);
      dispatch(getPrintMedicalRecord(item?.id))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setPrintData(data?.data);
            // console.log('item', item);
            // dispatch(
            //   GetRecordSingleServiceOrderAppointment({
            //     appointment_id: item?.id,
            //     business_unit_id: logedinBusinessunitList[0]?.id,
            //     bill_type: item?.patient_type || 'Cash',
            //     practitioner_id: item?.staff_id,
            //     patient_id: item?.patient_id,
            //     gender: item?.gender,
            //     type: item?.class_relation_id ? 'Service Order' : 'Appointment',
            //   })
            // )
            //   .unwrap()
            //   .then(({ data }) => {
            //     if (data.success) {
            //       setServicesData(data?.data);
            //     }
            //   });
          }
        });
    };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'} />
      ),
      selector: (row) => (row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      cell: (row) => (
        <Box sx={docStrStyle}>
          <p style={{marginRight:"4px"}}>{row?.appointment_id}</p>
          {row?.clincal_icon && (
            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  There are clinical notes on this visit.
                </Typography>
              }
            >
              <DescriptionIcon />
            </HtmlTooltip>
          )}
        </Box>
      ),
      selector: (row) => <CustomTableCell value={row?.appointment_id || '-'} />,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => <CustomTableCell value={row?.staff_information.name || '-'} />,
      cell: (row) => <CustomTableCell value={row?.staff_information.name || '-'} />,
    },
    {
      name: t('speciality'),
      sortable: false,
      omit: false,
      // grow: 2,
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality} />,
      selector: (row) => row?.speciality_information?.speciality || '-',
    },
    {
      name: t('time'),
      sortable: false,
      omit: false,
      // grow: 3,
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
      selector: (row) => `${row?.start_time || ''} - ${row?.end_time || ''}`,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_status_information?.name || '-',
      cell: (row) => <PatientApptStatus row={row} />,
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpenM(!openM);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => {
        return (
          <>
            <InvoiceToolbar
              handleOpen={() => {
                setShow(null);
                dispatch(getPrintMedicalRecord(row.id))
                  .unwrap()
                  .then(({ data }) => {
                    if (data.success) {
                      setPrintData(data?.data);
                      // dispatch(
                      //   GetRecordSingleServiceOrderAppointment({
                      //     appointment_id: row.id || '',
                      //     patient_id: patientId,
                      //     business_unit_id: logedinBusinessunitList[0]?.id,
                      //     gender: singlePatientView.gender,
                      //     bill_type: singlePatientView.bill_type,
                      //     type: row?.class_relation_id ? 'Class' : 'Appointment',
                      //     practitioner_id: row?.staff_id,
                      //   })
                      // )
                      //   .unwrap()
                      //   .then(({ data }) => {
                      //     if (data.success) {
                      //       setServicesData(data?.data);
                      //     }
                      //   });
                    }
                  });
              }}
            >
              {printData && (
                <InvoiceVisitSummary
                  roleHasPermissionList={roleHasPermissionList}
                  invoice={printData}
                  printData={printData}
                  servicesData={servicesData}
                  printedName={userData?.name}
                />
              )}
            </InvoiceToolbar>
          </>
        );
      },
      allowOverflow: true,
      button: true,
    },
  ];

  // const tableColums = [
  //   {
  //     name: 'Date',
  //     sortable: false,
  //     selector: (row) => <MedicalRecordView row={row} />,
  //   },
  //   {
  //     name: 'Specialist / Doctor Name',
  //     sortable: false,
  //     selector: (row) => row?.doctor_name || '-',
  //     cell: (row) => <CustomTableCell value={row?.doctor_name} />,
  //   },
  //   {
  //     name: 'Chief Complaint',
  //     sortable: false,
  //     selector: (row) => row?.chief_complaint || '-',
  //     cell: (row) => <CustomTableCell value={row?.chief_complaint} />,
  //   },
  //   {
  //     name: 'Temperature',
  //     sortable: false,
  //     selector: (row) => row?.temperature || '-',
  //   },
  //   {
  //     name: 'BP sys/Dia',
  //     sortable: false,
  //     selector: (row) => row?.bp_sys_dia || '-',
  //   },
  //   {
  //     name: 'Diagnosis',
  //     sortable: false,
  //     selector: (row) => row?.diagnosis || '-',
  //   },
  //   {
  //     name: 'Medicine',
  //     sortable: false,
  //     selector: (row) => row?.medicine || '-',
  //   },

  //   {
  //     name: (
  //       <>
  //         <IconButton
  //           onClick={() => {
  //             setOpen(!open);
  //           }}
  //         >
  //           <SettingsIcon />
  //         </IconButton>
  //       </>
  //     ),
  //     cell: (row, index) => {
  //       return (
  //         <>
  //           {/* {printData && (
  //             <PrintComponent
  //               text={'Visit summary'}
  //               onPrintOpen={() => setPrintData(null)}
  //               child={
  //                 <InvoiceVisitSummary
  //                   roleHasPermissionList={roleHasPermissionList}
  //                   invoice={row}
  //                   printData={printData}
  //                   servicesData={servicesData}
  //                 />
  //               }
  //             />
  //           )} */}
  //           <InvoiceToolbar
  //             handleOpen={() => {
  //               setShow(null);
  //               dispatch(getPrintClinicalNote(row.id))
  //                 .unwrap()
  //                 .then(({ data }) => {
  //                   if (data.success) {
  //                     setPrintData(data?.data);
  //                     dispatch(
  //                       GetRecordSingleServiceOrderAppointment({
  //                         appointment_id: row.id || '',
  //                         patient_id: patientId,
  //                         business_unit_id: logedinBusinessunitList[0]?.id,
  //                         gender: singlePatientView.gender,
  //                         bill_type: singlePatientView.bill_type,
  //                         type: row?.class_relation_id ? 'Class' : 'Appointment',
  //                         practitioner_id: row?.staff_id,
  //                       })
  //                     )
  //                       .unwrap()
  //                       .then(({ data }) => {
  //                         if (data.success) {
  //                           setServicesData(data?.data);
  //                         }
  //                       });
  //                   }
  //                 });
  //             }}
  //           >
  //             {printData && (
  //               <InvoiceVisitSummary
  //                 roleHasPermissionList={roleHasPermissionList}
  //                 invoice={printData}
  //                 printData={printData}
  //                 servicesData={servicesData}
  //                 printedName={userData?.name}
  //               />
  //             )}
  //           </InvoiceToolbar>
  //         </>
  //       );
  //     },
  //     allowOverflow: true,
  //     button: true,
  //   },
  // ];

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage(newPerPage);
    fetchList();
  }, []);

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const patientTreatmentList = [
    {
      title: 'Vital Signs',
      to: 'vital-signs',
      role: clinical_vital_signs_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <VitalSignsPrint
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            tableData={vitalSignsList}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Allergies',
      to: 'allergies',
      role: clinical_allergies_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceAllergies
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            tableData={allergies}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Medical History',
      to: 'history-and-examination',
      role: clinical_medical_history_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceMedicalHistory
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={medicalHistory}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'CCHPI',
      to: 'complaint',
      role: clinical_cchpi_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceCCHPI
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            {...{
              body_sites,
              hpi_remarks,
              present_illness,
              provisional_diagnosis,
              chief_complaints,
            }}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },

    {
      title: 'Final Diagnosis',
      to: 'diagnosis',
      role: clinical_final_diagnosis_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceDiagnosis
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            tableData={final_diagnosis}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Assessment Forms',
      to: 'treatment-forms',
      role: clinical_treatment_forms_module?.view,
      print: <></>,
    },
    {
      title: 'SOAP Notes',
      to: 'soap-notes',
      role: clinical_treatment_forms_module?.view,
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceSoapNotes
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={soapNoteObj}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
    {
      title: 'Notes',
      to: 'notes',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceNotes
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={clinic_comment}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },

    {
      title: 'Referral',
      to: 'referral',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: <></>,
    },
    {
      title: 'Documents',
      to: 'documents',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: <></>,
    },
    {
      title: 'Comments',
      to: 'comments',
      role: clinical_treatment_forms_module?.view, // change the permission
      print: (
        <InvoiceToolbar handleOpen={() => {}}>
          <InvoiceComments
            invoice={appointmentData}
            show_only_added_clinical_notes={!buInfo?.setting?.show_only_added_clinical_notes}
            data={doctor_clinic_comments}
            printedName={userData?.name}
          />
        </InvoiceToolbar>
      ),
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <SummaryView apptId={data?.id || ''} />, []);

  return (
    <>
      <Box sx={pWrapper}>
        {/* {!isShowDetails ? ( */}
          <DataTable
            title={''}
            columns={visibleColumns}
            data={caseSummaryList?.data}
            pagination
            paginationServer
            paginationTotalRows={totalRows}
            // paginationComponent={CustomTablePagination}
            progressPending={loading}
            progressComponent={<LinearIndeterminate />}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
            // expandableRowsComponent={ExpandedComponent}
            paginationComponent={DataTablePagination}
            // expandableRows
            direction="auto"
            fixedHeaderScrollHeight="75vh"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            customStyles={customStyles}
          />
        {/* ) : (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography component="span" sx={backIconStyle} onClick={() => setIsShowDetails(false)}>
                  {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                </Typography>
                <TitleWrapper>
                  <HeadTitle>{t('Medical Records')}</HeadTitle>
                </TitleWrapper>
                <Box>
                  {patientTreatmentList?.map(({ title, to, role, print }, index) =>
                    to === active ? (
                      <span key={index + to}>
                        <PermissionsGate access={role}>{print}</PermissionsGate>
                      </span>
                    ) : (
                      <></>
                    )
                  )}
                </Box>
              </Box>
              <Box sx={{ display: { lg: 'none', xs: 'block' } }}>
                <InPatientDrawer patientTreatmentList={[]}>
                  <ViewSidebar
                    active={active}
                    isSideBar={true}
                    handleClick={(to) => setActive(to)}
                    appointmentData={appointmentData}
                  />
                </InPatientDrawer>
              </Box>
            </Grid>
            <Grid
              item
              xs={12}
              md={3}
              sx={{
                display: { xs: 'none', lg: 'block' },
              }}
            >
              <Box sx={reportTableWrapper}>
                <ViewSidebar
                  active={active}
                  isSideBar={true}
                  handleClick={(to) => setActive(to)}
                  appointmentData={appointmentData}
                />
              </Box>
            </Grid>
            <Grid item xs={12} lg={9}>
              <Box sx={reportTableWrapper}>
                {active === 'vital-signs' && <VitalSignView apptId={appointmentData?.id} />}
                {active === 'allergies' && <AllergyView apptId={appointmentData?.id} />}
                {active === 'history-and-examination' && <MedicalHistoryView apptId={appointmentData?.id} />}
                {active === 'complaint' && <PresentingComplaint apptId={appointmentData?.id} />}
                {active === 'invest-proced' && <AddUpdateInventigation apptId={appointmentData?.id} />}
                {active === 'presc-medic' && <PrescriptionMedicine apptId={appointmentData?.id} />}
                {active === 'diagnosis' && <FinalDiagnosis apptId={appointmentData?.id} />}
                {active === 'treatment-forms' && <TreatmentFormsView apptId={appointmentData?.id} />}
                {active === 'soap-notes' && <SoapFormsView apptId={appointmentData?.id} />}
                {active === 'notes' && <NoteFormView apptId={appointmentData?.id} />}
                {active === 'documents' && <DocumentView apptId={appointmentData?.id} />}
                {active === 'referral' && <ReferralView apptId={appointmentData?.id} />}
                {active === 'comments' && <CommentTableView apptId={appointmentData?.id} />}
              </Box>
            </Grid>
          </Grid>
        )} */}

        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>

        <DataTableSettingModal
          open={openM}
          close={() => setOpenM(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={[t('date')]}
          handleCheckboxChange={handleCheckboxChange}
        />
        {/* ================================== */}

        {/* <Box mt={3} sx={{ display: 'none' }}>
          {loading ? (
            <MedicalRecordSkeleton />
          ) : caseSummaryList?.data?.length !== 0 ? (
            <>
              <MuiTable headlist={tableHead}>
                {caseSummaryList?.data?.map((item) => (
                  <>
                    <TableRow
                      key={item?.id}
                      sx={{
                        cursor: 'pointer',
                        ':hover': {
                          background: '#EBFFEB',
                        },
                      }}
                      onClick={() => {
                        setOpen(item?.id);
                        setToggle(!toggle);
                      }}
                    >
                      <TableCell
                        sx={{
                          display: 'flex',
                          justifyContent: 'left',
                          alignItems: 'center',
                          height: '3rem',
                        }}
                      >
                        {/* {open === item?.id && toggle ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />} */}
                        {/* {item?.appointment_date}
                      </TableCell>
                      <TableCell>{item?.doctor_name}</TableCell>
                      <TableCell>{item?.chief_complaint}</TableCell>
                      <TableCell>{item?.temperature}</TableCell>
                      <TableCell>{item?.bp_sys_dia}</TableCell>
                      <TableCell>{item?.diagnosis}</TableCell>
                      <TableCell>{item?.medicine}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => {
                            setShow(null);
                            dispatch(getPrintClinicalNote(aptId))
                              .unwrap()
                              .then(({ data }) => {
                                if (data.success) {
                                  setPrintData(data?.data);
                                  // console.log('item', item);
                                  dispatch(
                                    GetRecordSingleServiceOrderAppointment({
                                      appointment_id: aptId,
                                      business_unit_id: logedinBusinessunitList[0]?.id,
                                      bill_type: item?.patient_type,
                                      practitioner_id: item?.staff_id,
                                      patient_id: item?.id,
                                      gender: item?.gender,
                                      type: item?.class_relation_id ? 'Service Order' : 'Appointment',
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
                          <LocalPrintshopTwoToneIcon />
                        </IconButton>
                        {/* {printData && (
                        <PrintComponent
                          text={'Visit summary'}
                          onPrintOpen={() => setPrintData(null)}
                          child={
                            <InvoiceVisitSummary
                              roleHasPermissionList={roleHasPermissionList}
                              invoice={item}
                              printData={printData}
                              servicesData={servicesData}
                            />
                          }
                        />
                      )} */}
                      {/* </TableCell> */} 
                      {/* <TableCell
                      align="center"
                      sx={{
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        navigate(`patient-view/${item}`);
                      }}
                    >
                      view
                    </TableCell> */}
                    {/* </TableRow>
                    {open === item?.id && toggle && (
                      <TableRow sx={{ backgroundColor: '#fff !important' }}>
                        <TableCell
                          colSpan={8}
                          sx={{
                            padding: '0 !important',
                          }}
                        >
                          <Collapse in={open} timeout="auto" unmountOnExit sx={{ padding: '0' }}>
                            <SummaryView apptId={item?.id} />
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </MuiTable> */}
              {/* <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t('Medical Records Per Page')}
                count={caseSummaryList?.data?.length}
              /> */}
            {/* </> */}
        {/* //   ) : (
        //     <NoData value={t('case summary')} />
        //   )}
        // </Box> */}
      </Box>
    </>
  );
};

export default ClinicalRecords;
const tableHead = [
  'Date',
  'Specialist / Doctor Name',
  'Chief Complaint',
  'Temperature',
  'BP sys/Dia',
  'Diagnosis',
  'Medicine',
  'Print',
];
const docStrStyle = {
  display: 'flex',
  alignItems: 'center',
  '.MuiSvgIcon-root': {
    fontSize: '1rem',
    fill: '#a4a3a3',
  },
};