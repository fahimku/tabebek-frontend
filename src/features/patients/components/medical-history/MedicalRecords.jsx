import { Box, Collapse, Grid, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import {
  GetCaseSummary,
  GetRecordSingleServiceOrderAppointment,
  getPrintClinicalNote,
} from 'src/features/clinical/config/ClinicalApi';
import SummaryView from 'src/features/clinical/pages/in-patient-treatment/components/blocks/SummaryView';
import MedicalRecordSkeleton from 'src/features/clinical/pages/in-patient-treatment/skeletons/MedicalRecordSkeleton';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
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
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';

const MedicalRecords = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[3];
  // const patientId = pathname?.split('/')[4];
  const dataFetchedRef = useRef();
  const { caseSummaryList } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);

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
  const [active, setActive] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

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

  const body = {
    appointment_id: aptId,
    patient_id: patientId,
    start_point: page1,
    limit: rowsPerPage1,
  };

  const fetchList = () => {
    dispatch(GetCaseSummary(body)).then(() => {
      setLoading(false);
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
    setLoading(true);
    fetchList();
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

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      selector: (row) => row?.appointment_date || '-',
    },
    {
      name: 'Doctor Name',
      sortable: false,
      selector: (row) => row?.doctor_name || '-',
    },
    {
      name: 'Chief Complaint',
      sortable: false,
      selector: (row) => row?.chief_complaint || '-',
    },
    {
      name: 'Temperature',
      sortable: false,
      selector: (row) => row?.temperature || '-',
    },
    {
      name: 'BP sys/Dia',
      sortable: false,
      selector: (row) => row?.bp_sys_dia || '-',
    },
    {
      name: 'Diagnosis',
      sortable: false,
      selector: (row) => row?.diagnosis || '-',
    },
    {
      name: 'Medicine',
      sortable: false,
      selector: (row) => row?.medicine || '-',
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => (
        <>
          <IconButton
            onClick={() => {
              setShow(null);
              dispatch(getPrintClinicalNote(aptId))
                .unwrap()
                .then(({ data }) => {
                  if (data.success) {
                    setPrintData(data?.data);
                    dispatch(
                      GetRecordSingleServiceOrderAppointment({
                        appointment_id: aptId,
                        business_unit_id: userData?.default_login_business_unit_id,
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
          {printData && (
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
          )}
        </>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList();
  }, []);

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <DataTable
        title={''}
        columns={visibleColumns}
        data={caseSummaryList?.data}
        pagination
        paginationServer
        paginationTotalRows={caseSummaryList?.data?.length}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['']}
        handleCheckboxChange={handleCheckboxChange}
      />
      {/* ================================== */}

      <Grid container spacing={2}>
        <Grid
          item
          xs={12}
          md={3}
          sx={{
            display: { xs: 'none', lg: 'block' },
          }}
        >
          <Box sx={reportTableWrapper}>
            <ViewSidebar active={active} isSideBar={true} />
          </Box>
        </Grid>
        <Grid item xs={12} lg={9}>
          <Box sx={reportTableWrapper}>
            coming soon
            {/* {active === 'vital-signs' && clinical_vital_signs_module?.view && <VitalSigns setIsDraft={setIsDraft} />}
          {active === 'allergies' && <AllergiesAndImmunization setIsDraft={setIsDraft} />}
          {active === 'history-and-examination' && <HistoryAndExamination setIsDraft={setIsDraft} />}
          {active === 'complaint' && <PresentingComplaint setIsDraft={setIsDraft} />}
          {active === 'invest-proced' && <AddUpdateInventigation setIsDraft={setIsDraft} />}
          {active === 'presc-medic' && <PrescriptionMedicine setIsDraft={setIsDraft} />}
          {active === 'diagnosis' && <FinalDiagnosis setIsDraft={setIsDraft} />}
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
            />
          )}
          {active === 'soap-notes' && <SoapForms setIsDraft={setIsDraft} />}
          {active === 'notes' && <NoteForms setIsDraft={setIsDraft} />}
          {active === 'documents' && <DocumentForm setIsDraft={setIsDraft} />}
          {active === 'referral' && <Referral setIsDraft={setIsDraft} />} */}
          </Box>
        </Grid>
      </Grid>

      <Box mt={3} sx={{ display: 'none' }}>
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
                      {item?.appointment_date}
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
                                console.log('item', item);
                                dispatch(
                                  GetRecordSingleServiceOrderAppointment({
                                    appointment_id: aptId,
                                    business_unit_id: userData?.default_login_business_unit_id,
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
                      {printData && (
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
                      )}
                    </TableCell>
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
                  </TableRow>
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
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('Medical Records Per Page')}
              count={caseSummaryList?.data?.length}
            />
          </>
        ) : (
          <NoData value={t('case summary')} />
        )}
      </Box>
    </>
  );
};

export default MedicalRecords;
const tableHead = [
  'Date',
  'Doctor Name',
  'Chief Complaint',
  'Temperature',
  'BP sys/Dia',
  'Diagnosis',
  'Medicine',
  'Print',
];
