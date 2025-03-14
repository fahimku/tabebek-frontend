import {
  Box,
  Collapse,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  TableCell,
  TableRow,
  Typography,Grid, Autocomplete, FormControlLabel, TextField, Checkbox, Chip
} from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { GetCaseSummary, GetRecordSingleServiceOrderAppointment, getPrintClinicalNote, getPrintMedicalRecord } from '../../config/ClinicalApi';
import SummaryView from '../in-patient-treatment/components/blocks/SummaryView';
import MedicalRecordSkeleton from '../in-patient-treatment/skeletons/MedicalRecordSkeleton';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import InvoiceVisitSummary from '../in-patient-treatment/invoices/InvoiceVisitSummary';
import DescriptionIcon from '@mui/icons-material/Description';
import { HtmlTooltip, boxWrapper } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTable from 'react-data-table-component';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleClinicalReset } from '../../config/ClinicalSlice';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import EditIcon from '@mui/icons-material/Edit';
import { fTimeString } from 'src/utils/formatTime';
import MuiChip from 'src/components/form/MuiChip';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import { handleSearchApptFilters } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { CalendarSpStaff, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { id } from 'date-fns/locale';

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

const MedicalRecords = ({ close }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const dataFetchedRef = useRef();
  const { caseSummaryList } = useSelector((state) => state.ClinicalSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const apptListRef = useRef(null);
  const listApptRef = useRef(null);
  
  const { calendarStaffList, isShowApptFilter, apptListReset } = useSelector((state) => state.ApptCalendarSlice);
  const { aptPatientsList, searchAppointmentList, searchApptFilterObj, calendarSpList } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  
  const { control, watch, reset, setValue } = useForm({
      defaultValues: {
        // start_date: searchApptFilterObj?.start_date,
        // end_date: searchApptFilterObj?.end_date || '',
        start_date: null,
        end_date: null,
        appointment_status: searchApptFilterObj?.appt_status?.id || '',
        patient_id: searchApptFilterObj?.patient_id,
        staff_id: searchApptFilterObj?.staff_id,
        appointment_id: searchApptFilterObj?.appointment_id || '',
        speciality_id: searchApptFilterObj?.sp_id,
      },
  });  

  console.log(searchApptFilterObj,"searchApptFilterObj");
  

  const [startPoint, setStartPoint] = useState(0);
  

  const [page, setPage] = useState(0);
  // const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(null);
  const [toggle, setToggle] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [printData, setPrintData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [totalRows, setTotalRows] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [openM, setOpenM] = useState(false);

  let body = {
    // bagicha sir removed
    // appointment_id: aptId,
    appointment_id: aptId,
    patient_id: patientId,
    start_point: 0,
    limit: 10,
    // start_date: moment(searchApptFilterObj?.start_date || '2020-01-01').format('DD-MM-YYYY'),
    // end_date: searchApptFilterObj?.end_date ? moment(searchApptFilterObj?.end_date).format('DD-MM-YYYY') : '',
    staff_id: searchApptFilterObj?.staff_id?.map((item) => item?.id) || watch('staff_id').map((item) => item?.id) || [],
    specialty_id: searchApptFilterObj?.sp_id?.id || watch('sp_id')?.id || '',
    sub_speciality_id: searchApptFilterObj?.sp_id?.id ? searchApptFilterObj?.sub_sp_id : '',
    appointment_status: searchApptFilterObj?.appt_status?.id || watch('appt_status')?.id || '',
    appointment_number: watch('appointment_id') || '',
    added_note : watch('added_note')?.id || '',
    start_date: getDateFormate(watch('start_date')) || '',
    end_date: getDateFormate(watch('end_date')) || '',
  };
  
  const fetchList = () => {
    setLoading(true);
    dispatch(GetCaseSummary(body)).then((res) => {
      setLoading(false);
      setTotalRows(res?.payload?.data?.total_rows);
    });
  };
  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    fetchList();
  }, []);

  useEffect(() => {
    if (calendarStaffList?.length === 0) {
          dispatch(CalendarStaff())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id === userData?.id);
                if (findOne?.id) {
                  handleDoctorChange([findOne]);
                  dispatch(
                    handleSearchApptFilters({
                      check: 'staff_id',
                      value: findOne,
                    })
                  );
                }
              }
            });
        }
      dispatch(GetApptStatus('Appointment Calendar Filter'));
  }, []);

  useEffect(() => {
    return () => {
      console.log("cleaned up");
      reset();
      dispatch(
        handleSearchApptFilters({
          check: 'reset',
        })
      );
      };
  }, []);

  const handlePreviousVisitPrint = (item) => {
    setOpen(item?.id);
    setShow(null);
    // dispatch(getPrintClinicalNote(item?.id))
    dispatch(getPrintMedicalRecord(item?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setPrintData(data?.data);
          // console.log('item', item);
          dispatch(
            GetRecordSingleServiceOrderAppointment({
              appointment_id: item?.id,
              business_unit_id: logedinBusinessunitList[0]?.id,
              bill_type: item?.patient_type || 'Cash',
              practitioner_id: item?.staff_id,
              patient_id: item?.patient_id,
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
  };

  const handleOpenMedicalRecord = (row) => {
    dispatch(handleClinicalReset());
    navigate(`/clinical/patient-view/${row?.id}/${row?.patient_id}#invest-proced`, {
      state: {
        fromPrevRecords: true,
      },
    });
    close();
  };

  const handleOpen = (event, row) => {
    setOpen(row?.id);
    setAnchorEl(event.currentTarget);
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
    // {
    //   name: 'Appt. ID',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => <CustomTableCell value={row?.appointment_id || '-'} />,
    //   cell: (row) => <CustomTableCell value={row?.appointment_id || '-'} />,
    // },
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
    
    // {
    //   name: 'Specialist / Doctor Name',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => (
    //     <Box sx={docStrStyle}>
    //       <p>{row?.doctor_name}</p>
    //       {row?.clincal_icon && (
    //         <HtmlTooltip
    //           title={
    //             <Typography variant="caption" color="inherit">
    //               There are clinical notes on this visit.
    //             </Typography>
    //           }
    //         >
    //           <DescriptionIcon />
    //         </HtmlTooltip>
    //       )}
    //     </Box>
    //   ),
    //   selector: (row) => (
    //     <CustomTableCell
    //       value={row?.speciality_information?.speciality_name || '-' + ' / ' + row?.staff_information?.name || '-'}
    //     />
    //   ),
    // },
    // {
    //   name: 'Chief Complaint',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => <CustomTableCell value={row?.chief_complaint || '-'} />,
    //   cell: (row) => <CustomTableCell value={row?.chief_complaint || '-'} />,
    // },
    // {
    //   name: 'Temperature',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.temperature || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.temperature || '-'} />,
    // },
    // {
    //   name: 'BP sys/Dia',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.bp_sys_dia || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.bp_sys_dia || '-'} />,
    // },
    // {
    //   name: 'Diagnosis',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.diagnosis || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.diagnosis || '-'} />,
    // },
    // {
    //   name: 'Medicine',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.medicine || '-'} />,
    //   selector: (row) => <CustomTableCell value={row?.medicine || '-'} />,
    // },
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
                  {/* {printData && (
                    <PrintComponent
                      text={'Visit summary'}
                      onPrintOpen={() => setPrintData(null)}
                      child={
                        <InvoiceVisitSummary
                          roleHasPermissionList={roleHasPermissionList}
                          invoice={row}
                          printData={printData}
                          servicesData={servicesData}
                        />
                      }
                    />
                  )} */}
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
      // cell: (row) => {
      //   return (
      //     <>
      //       <IconButton onClick={() => handlePreviousVisitPrint(row)}>
      //         <LocalPrintshopTwoToneIcon />
      //       </IconButton>
      //       <IconButton onClick={(event) => handleOpen(event, row)}>
      //         <MoreVertIcon />
      //       </IconButton>
      //       {printData && open === row?.id && (
      //         <PrintComponent
      //           text={'Visit summary'}
      //           onPrintOpen={() => setPrintData(null)}
      //           child={
      //             <InvoiceVisitSummary
      //               roleHasPermissionList={roleHasPermissionList}
      //               invoice={row}
      //               printData={printData}
      //               servicesData={servicesData}
      //               printedName={userData?.name}
      //             />
      //           }
      //         />
      //       )}
      //       {anchorEl && open === row?.id && (
      //         <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
      //           <MenuItem onClick={() => handleOpenMedicalRecord(row)}>
      //             <ListItemIcon>
      //               <EditIcon fontSize="small" />
      //             </ListItemIcon>
      //             <ListItemText>{t('Edit')}</ListItemText>
      //           </MenuItem>
      //         </DropDown>
      //       )}
      //     </>
      //   );
      // },
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <SummaryView apptId={data?.id || ''} />, []);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    // setPage(page - 1);
    // fetchList();
    setLoading(true);
    var body1 = {
      appointment_id: aptId,
      patient_id: patientId,
      start_point: page - 1,
      limit: 10,
      staff_id:  watch('staff_id').map((item) => item?.id) || [],
      specialty_id:  watch('sp_id')?.id || '',
      sub_speciality_id: watch('sp_id')?.id ? searchApptFilterObj?.sub_sp_id : '',
      appointment_status: watch('appt_status')?.id || '',
      appointment_number: watch('appointment_id') || '',
      added_note : watch('added_note')?.id || '',
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
    };
    dispatch(GetCaseSummary(body1)).then((res) => {
      setLoading(false);
      setTotalRows(res?.payload?.data?.total_rows);
    });
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage(newPerPage);
    // fetchList();
    setLoading(true);
    var body1 = {
      appointment_id: aptId,
      patient_id: patientId,
      start_point: 0,
      limit: newPerPage,
      staff_id:  watch('staff_id').map((item) => item?.id) || [],
      specialty_id:  watch('sp_id')?.id || '',
      sub_speciality_id: watch('sp_id')?.id ? searchApptFilterObj?.sub_sp_id : '',
      appointment_status: watch('appt_status')?.id || '',
      appointment_number: watch('appointment_id') || '',
      added_note : watch('added_note')?.id || '',
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
    };
    dispatch(GetCaseSummary(body1)).then((res) => {
      setLoading(false);
      setTotalRows(res?.payload?.data?.total_rows);
    });
  }, []);
    
  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  const clearFilters = () => {
      reset();
      dispatch(
        handleSearchApptFilters({
          check: 'reset',
        })
      );
      setStartPoint(0);
      setPage(0);
      setLoading(true);
      var body = {
        appointment_id: aptId,
        patient_id: patientId,
        start_point: 0,
        limit: rowsPerPage,
        start_date: "",
        end_date: "",
        staff_id: [],
        sub_speciality_id: '',
        appointment_status: '',
        appointment_number: '',
        added_note : ""
      };
      dispatch(GetCaseSummary(body)).then((res) => {
        setLoading(false);
        setTotalRows(res?.payload?.data?.total_rows);
      });
  };

  const handleApptStatus = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'appt_status',
        newValue,
      })
    );
  };
  const handleDocApi = (newValue) => {
    var lastItem = newValue[newValue?.length - 1];
    if (!lastItem?.id) return;
    dispatch(
      CalendarSpStaff({
        date: searchApptFilterObj?.appt_date ? moment(searchApptFilterObj?.appt_date).format('DD-MM-YYYY') : '',
        practitioner_id: lastItem?.id,
        allow_multiple_appointments: lastItem?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // setSpeciality(data?.data);
        }
      });
  };
  const handleDoctorChange = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'staff',
        newValue,
      })
    );
    if (newValue?.length > 0) {
      handleDocApi(newValue);
    } else {
      // handleSp(null);
    }
  };
  const Tags = (tagValue, getTagProps) =>
    tagValue?.slice(0, 1)?.map((option, index) => {
      return (
        <>
          <Chip {...getTagProps({ index })} label={option?.name} />
          {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
        </>
      );
    });

  const CustomOptions = (props, option, { selected }) => {
    return (
      <li {...props}>
        <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
      </li>
    );
  };
  const InputField = (params) => <TextField focused {...params} label="Practitioners" placeholder="Choose" />;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      setStartPoint(0);
      body.start_point = 0;
      fetchList();
      if (apptListRef?.current) {
        apptListRef?.current?.scrollTo(0, 0);
      }
    }
  };

  const handleFilter = () => {
    setStartPoint(0);
    body.start_point = 0;
    fetchList();
    if (apptListRef?.current) {
      apptListRef?.current?.scrollTo(0, 0);
    }
  };

  const handleSp = (newValue) => {
      var subSpValue = null;
      if (newValue?.id !== -1) {
        const findObj = calendarSpList?.find((i) => i?.id === newValue?.id);
        subSpValue = findObj?.sub_specialities?.length > 0 ? findObj?.sub_specialities[0]?.id : '';
      } else {
        subSpValue = '';
      }
      dispatch(
        handleSearchApptFilters({
          check: 'sp',
          newValue,
          subSpValue,
        })
      );
    };

  const handleStartDate = (newValue) => {
      // console.log('newValue', newValue);
      dispatch(
        handleSearchApptFilters({
          check: 'start_date',
          newValue,
        })
      );
  };
  
  const handleEndDate = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'end_date',
        newValue,
      })
    );
  };

  const handleAppointmentId = (newValue) => {
      dispatch(
        handleSearchApptFilters({
          check: 'appointment_id',
          newValue,
        })
      );
    };

  const addedNoteList = [
    {id:"Yes", name:"Yes"},
    {id:"No", name:"No"}
  ]
  
  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      ref={listApptRef}
      // noValidate
      // onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={calendatDocStyle}
          limitTags={1}
          size="small"
          options={calendarStaffList || []}
          disableCloseOnSelect
          value={searchApptFilterObj?.staff_id}
          onChange={(_, data) => {handleDoctorChange(data); setValue('staff_id', data)}}
          renderTags={Tags}
          getOptionLabel={(option) => option?.name}
          renderOption={CustomOptions}
          renderInput={InputField}
          handleKeyDown={handleKeyDown}
        />
      </Grid>
       <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          id="sp_id"
          size="small"
          // disableClearable
          disablePortal
          disabled={searchApptFilterObj?.staff_id?.length === 0}
          options={calendarSpList}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={searchApptFilterObj?.sp_id}
          handleKeyDown={handleKeyDown}
          onChange={(_, value) => {
            handleSp(value);
            setValue('sp_id', value)
          }}
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('speciality')}
              variant="outlined"
              placeholder="Choose"
            />
          )}
        />
      </Grid>
      
      {/* <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_id"
          control={control}
          isRequired={false}
          label="Appointment ID"
          inputValue={searchApptFilterObj?.appointment_id}
          handleKeyDown={handleKeyDown}
          placeholder="123456"
          changehandler={(newValue) => {handleAppointmentId(newValue); setValue('appointment_id', newValue)}}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      {/*
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="patient_id"
          label={t('patient_name')}
          placeholder={t('search_patient_by_placeholder')}
          list={aptPatientsList}
          inputValue={searchApptFilterObj?.patient_id}
          getOptionLabel={(option) => option?.name || ''}
          onInputChange={(newValue) => handlePatientSearch(newValue)}
          handleKeyDown={handleKeyDown}
          changehandler={(newValue) => handlePatient(newValue)}
          //   handleKeyDown={(e) => handleSearchKeyDown(e)}
          endIcon={isPatient && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>*/}
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          id="appointment_status"
          size="small"
          disableClearable
          disablePortal
          options={[{ id: 999, name: 'All' }, ...apptStatusList]}
          handleKeyDown={handleKeyDown}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={searchApptFilterObj?.appt_status || { id: 999, name: 'All' }}
          onChange={(_, value) => {
            handleApptStatus(value);
            setValue('appt_status', value)
          }}
          control
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('appointment_status')}
              variant="outlined"
              placeholder="Choose"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          id="added_note"
          size="small"
          // disableClearable
          disablePortal
          options={addedNoteList}
          // handleKeyDown={handleKeyDown}
          getOptionLabel={(option) => option?.name || ''}
          // isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={watch('added_note') || null}
          onChange={(_, value) => {
            setValue('added_note', value)
          }}
          control
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('Added Note')}
              variant="outlined"
              placeholder="Choose"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          // selected={searchApptFilterObj?.start_date}
          selected={watch('start_date')}
          handleKeyDown={handleKeyDown}
          // maxDate={searchApptFilterObj?.end_date}
          // onChange={(date) => {
          //   handleStartDate(date);
          // }}
          onChange={(date) => setValue('start_date', date)}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          // selected={searchApptFilterObj?.end_date}
          selected={watch('end_date')}
          handleKeyDown={handleKeyDown}
          // minDate={searchApptFilterObj?.start_date}
          // onChange={(date) => {
          //   handleEndDate(date);
          // }}
          onChange={(date) => setValue('end_date', date)}
        />
      </Grid> 
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn
          type="button"
          marginLeft="0px"
          // width="5rem"
          // height="2rem"
          text={t('filter')}
          onClick={() => handleFilter()}
        />
        <MuiSubmitBtn
            type="button"
            marginLeft="5px"
            // width="5rem"
            // height="2rem"
            text={t('Clear')}
            onClick={() => clearFilters()}
          />
      </Grid>
    </Grid>
  );

  return (
    <>
      {filters}
      {!1 && (
        <Box>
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
                      // onClick={() => {
                      //   setOpen(item?.id);
                      //   setToggle(!toggle);
                      // }}
                    >
                      <TableCell
                        sx={{
                          display: 'flex',
                          justifyContent: 'left',
                          alignItems: 'center',
                          height: '3rem',
                        }}
                      >
                        <IconButton
                          onClick={() => {
                            setOpen(item?.id);
                            setToggle(!toggle);
                          }}
                        >
                          {open === item?.id && toggle ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                        </IconButton>
                        {item?.appointment_date ? moment(item?.appointment_date).format('DD-MM-YYYY') : '-'}
                      </TableCell>
                      <TableCell>
                        <Box sx={docStrStyle}>
                          <p>{item?.doctor_name}</p>
                          {item?.clincal_icon && (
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
                      </TableCell>
                      <TableCell>{item?.chief_complaint || '-'}</TableCell>
                      <TableCell>{item?.temperature || '-'}</TableCell>
                      <TableCell>{item?.bp_sys_dia || '-'}</TableCell>
                      <TableCell>{item?.diagnosis || '-'}</TableCell>
                      <TableCell>{item?.medicine || '-'}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => handlePreviousVisitPrint(item)}>
                          <LocalPrintshopTwoToneIcon />
                        </IconButton>
                        {printData && open === item?.id && (
                          <PrintComponent
                            text={'Visit summary'}
                            onPrintOpen={() => setPrintData(null)}
                            child={
                              <InvoiceVisitSummary
                                roleHasPermissionList={roleHasPermissionList}
                                invoice={item}
                                printData={printData}
                                servicesData={servicesData}
                                printedName={userData?.name}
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
              {/* <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage1={setRowsPerPage1}
                label={t('Medical Records Per Page')}
                count={caseSummaryList?.data?.length}
              /> */}
            </>
          ) : (
            <NoData value={t('case summary')} />
          )}
        </Box>
      )}
      <Box>
        <DataTable
          title={''}
          columns={visibleColumns}
          data={caseSummaryList?.data || []}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          paginationComponent={DataTablePagination}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          customStyles={customStyles}
        />

        <DataTableSettingModal
          open={openM}
          close={() => setOpenM(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={[t('date')]}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Box>
    </>
  );
};

export default MedicalRecords;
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

const calendatDocStyle = {
  '&  .MuiAutocomplete-input': {
    // height: '1rem',
  },
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '14px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};