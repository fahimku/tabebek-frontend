import React, { useState } from 'react';
import { HtmlTooltip, StyledDataTable } from 'src/services/shared/sharedStyle';
import SearchPatientInput from '../../pages/appointment-classes/add-update-appt-class/assigned-patients/SearchPatientInput';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { handlePatientJson } from '../../pages/appointment-classes/config/ApptClassSlice';
import { useDispatch } from 'react-redux';
import { Box, Button, Checkbox, CircularProgress, Grid, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import AssignedPatientsTableAction from '../../pages/appointment-classes/add-update-appt-class/assigned-patients/AssignedPatientsTableAction';
import { toast } from 'react-toastify';
import { ClassPatientConfirmed } from '../../pages/appointment-classes/config/ApptClassApi';
import DropDown from 'src/components/ui/DropDown';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { AppointmentStatus, AptPatients, AssignPatientClassRecurring, FutureClassAppointment } from '../../pages/appointments/config/AppointmentApi';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import { FindPatient } from 'src/features/billing/config/BillingApi';
import { useForm } from 'react-hook-form';
import { GetSingleClassAppt } from '../config/ClassApptApi';
import { fTimeString } from 'src/utils/formatTime';
import { CalendarApptsDayView } from '../../appt-calendar/config/ApptCalendarApi';
import moment from 'moment';

const ClassApptPatients = ({ addPatient, closePatient }) => {
  const dispatch = useDispatch();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);
  const { classApptObj } = useSelector((state) => state.ClassApptSlice);

  console.log(classApptObj, "classApptObj");

  const [paientModal, setPaientModal] = useState(false);
  const [patientData, setPatientData] = useState([]);
  const [isPatient, setIsPatient] = useState(false);
  const [searchList, setSearchList] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [search, setSearch] = useState([]);


  const { control, watch, reset, getValues } = useForm({
    // defaultValues: {
    //   start_date: searchApptFilterObj?.start_date,
    //   end_date: searchApptFilterObj?.end_date || '',
    //   appointment_status: searchApptFilterObj?.appointment_status || '',
    //   patient_id: searchApptFilterObj?.patient_id,
    //   staff_id: searchApptFilterObj?.staff_id,
    // },
  });

  const TableApptStatus = ({ selectedItem, index }) => {
    const dispatch = useDispatch();
    const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
    const selectedStatus = apptStatusList?.find((i) => i?.id === selectedItem?.appointment_status);

    const [show1, setShow1] = React.useState(null);

    const handleStatus = (item) => {
      setShow1(null);

      // if (selectedItem?.status === 'prev') {
      const body1 = {
        id: selectedItem?.appointment_id,
        appointment_status: item?.id,
      };

      dispatch(AppointmentStatus(body1))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetSingleClassAppt(classApptObj?.id))
            dispatch(
              handlePatientJson({
                check: 'apptStatus',
                newValue: item?.id,
                index,
              })
            );
          }
        });

      // dispatch(
      //   ClassPatientConfirmed({
      //     appointment_id: row?.patientData?.appointment_id,
      //     patient_confirmed: newValue,
      //   })
      // )
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data?.success) {
      //       dispatch(
      //         handlePatientJson({
      //           check: 'patientConfirm',
      //           newValue,
      //           index,
      //         })
      //       );
      //     }
      //   });
      // } else {
      //   dispatch(
      //     handlePatientJson({
      //       check: 'apptStatus',
      //       newValue: item?.id,
      //       index,
      //     })
      //   );
      // }
    };

    return (
      <>
        <Button
          variant="outlined"
          disabled={
            !selectedItem ||
            // selectedItem?.patientData?.status === 'prev' ||
            selectedStatus?.name === 'Cancelled' ||
            selectedStatus?.name === 'Completed'
          }
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            // width: '100%',
            height: '27px',
            fontSize: '11px',
            textTransform: 'capitalize',
            color: `${selectedItem?.colour} !important`,
            border: `1px solid ${selectedItem?.colour} !important`,
            '&:hover': {
              border: `1px solid ${selectedItem?.colour} !important`,
            },

            '& .MuiButton-endIcon>*:nth-of-type(1)': {
              fontSize: '11px',
            },
          }}
          onClick={(event) => {
            setShow1(event.currentTarget);
          }}
          endIcon={<KeyboardArrowDownIcon />}
        >
          {selectedStatus?.name || apptStatusList[0]?.name}
        </Button>
        <DropDown ddWidth="6rem" control={show1} setcontrol={setShow1} mtop="1.7rem">
          {apptStatusList?.map((item) => (
            <MenuItem
              sx={{
                fontSize: '14px !important',
                width: '7rem',
                color:
                  selectedItem?.appointment_status === item?.id
                    ? selectedItem?.appt_status_information?.font_colour
                    : '#000',
                backgroundColor:
                  selectedItem?.appointment_status === item?.id ? selectedItem?.appt_status_information?.colour : '',
                '&:hover': {
                  backgroundColor:
                    selectedItem?.appointment_status === item?.id ? selectedItem?.appt_status_information?.colour : '',
                  color:
                    selectedItem?.appointment_status === item?.id
                      ? selectedItem?.appt_status_information?.font_colour
                      : '#000',
                },
              }}
              onClick={() => handleStatus(item)}
            >
              {item?.name}
            </MenuItem>
          ))}
        </DropDown>
      </>
    );
  };

  const handlePatientConfirmed = (newValue, row, index) => {
    // if (row?.status !== 'prev') {
    dispatch(
      ClassPatientConfirmed({
        appointment_id: row?.appointment_id,
        patient_confirmed: newValue,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(GetSingleClassAppt(classApptObj?.id))
          dispatch(
            handlePatientJson({
              check: 'patientConfirm',
              newValue,
              index,
            })
          );
        }
      });
    // } else {
    //   dispatch(
    //     handlePatientJson({
    //       check: 'patientConfirm',
    //       newValue,
    //       index,
    //     })
    //   );
    // }
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      grow: '0',
      minWidth: '3rem',
      cell: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Patient',
      sortable: false,
      minWidth: '8rem',
      cell: (row, index) => (
        `${row?.patient_information?.patient_mrn === 0 ? "0" : row?.patient_information?.patient_mrn} - 
        ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`
      ),
      // selector: (row) => row?.patient_information?.patient_mrn + " - " + 
      // row?.patient_information?.first_name ? row?.patient_information?.first_name + " "  : "" +
      // row?.patient_information?.family_name ? row?.patient_information?.family_name || '-' : ""
    },
    {
      name: 'ID',
      sortable: false,
      maxWidth: '7rem',
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: 'Gender',
      maxWidth: '5rem',

      sortable: false,
      selector: (row) => row?.patient_information?.gender || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      maxWidth: '10rem',
      selector: (row) => row?.patient_information?.phone || '-',
      cell: (row, index) => <CustomTableCell value={row.patient_information?.phone || ''} />,
    },

    {
      name: <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        Status
      </Box>,
      sortable: false,
      minWidth: '8rem',
      selector: (row, index) => {
        return (
          <Box sx={{ display: 'flex', justifyContent: "center" }}>
            <Box pt={0.75}>
              <TableApptStatus selectedItem={row} index={index} />
            </Box>
            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  {row?.patient_confirmed ? 'Patient confirmed' : 'Confirm patient'}
                </Typography>
              }
            >
              <Checkbox
                disabled={
                  !row ||
                  row?.appointment_status === 'Cancelled' ||
                  row?.appointment_status === 'Completed'
                }
                size="small"
                checked={row?.patient_confirmed}
                onChange={(e) => handlePatientConfirmed(e.target.checked, row, index)}
              />
            </HtmlTooltip>
          </Box>
        );
      },
    },
    // {
    //   name: 'Action',
    //   maxWidth: '4rem',
    //   cell: (row, index) => <AssignedPatientsTableAction row={row} index={index} viewOnly={false} />,
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  // const handleAddRow = () => {
  //   if (assignPatientJson?.length < classApptObj?.patient_count) {
  //     dispatch(
  //       handlePatientJson({
  //         check: 'addPatient',
  //       })
  //     );
  //   } else {
  //     toast.warn(`You can link only ${classApptObj?.patient_count} Patients with this class.`);
  //   }
  // };

  const AddPatients = () => {
    setPaientModal(true)
    const body = {
      business_unit_id: classApptObj?.business_unit_id,
      class_id: classApptObj?.class_id,
    };
    dispatch(FutureClassAppointment(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPatientData(data?.data);
          // dispatch(
          //   handlePatientJson({
          //     check: 'apptStatus',
          //     newValue: item?.id,
          //     index,
          //   })
          // );
        }
      });

  };

  const handleClosePatient = () => {
    setPaientModal(false);
    setSearchList([]);
    setPatientData([]);
    reset({
      app_patient_id: ""
    });
    // watch();
    // reset();
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc((value) => {
      if (value !== '') {
        if (!value.includes("|")) {
          setIsPatient(true);
          setSelectedRows([]);
          return dispatch(
            FindPatient({
              search: value,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                setSearchList(data?.data);
                setIsPatient(false);
              }
              else {
                setSearchList([]);
                setIsPatient(false);
              }

            });
        }
      }

    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    console.log(newValue, "newValue");
    setSelectedRows([]);
  };

  const patientTableColums = [
    {
      name: '#',
      sortable: false,
      grow: '0',
      minWidth: '4rem',
      cell: (_, index) => `${index + 1}.`,
    },
    // {
    //   name: 'Class Name',
    //   sortable: false,
    //   minWidth: '6rem',
    //   selector: (row) => row?.name || '-',
    // },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      // maxWidth: '8rem',
      cell: (row) => <CustomTableCell value={row?.staff_information?.name} />,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Count',
      sortable: false,
      // maxWidth: '6rem',
      selector: (row) => `${row?.added_patient_count} / ${row?.patient_count}` || '-',
    },

    {
      name: 'Appt Date',
      // maxWidth: '8rem',

      sortable: false,
      selector: (row) => <CustomTableCell value={`${getDateFormate(new Date(row?.appointment_date)) || ''}`} />,
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}` || '-',
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
    },
    // {
    //   name: 'Start Time',
    //   sortable: false,
    //   maxWidth: '7rem',
    //   selector: (row) => row?.start_time,
    // },
    // {
    //   name: 'End Time',
    //   sortable: false,
    //   maxWidth: '7rem',
    //   selector: (row) => row?.end_time,
    // },

    // {
    //   name: 'Action',
    //   maxWidth: '4rem',
    //   // cell: (row, index) => <AssignedPatientsTableAction row={row} index={index} viewOnly={false} />,
    //   allowOverflow: true,
    //   button: true,
    // },
  ]

  const pName = (option) =>
    option ?
      `${option?.patient_mrn === 0 ? "0" : option?.patient_mrn} | ${option?.first_name || ''}${option?.middle_name || ' '}${option?.family_name || ''
      } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  // const maxPatientsAllowed = patientData[0]?.patient_count || 0;
  // const alreadyAddedPatients = patientData[0]?.added_patient_count || 0;
  // const totalAllowed = maxPatientsAllowed - alreadyAddedPatients;

  const handleRowSelected = React.useCallback(
    (state) => {
      const selectedData = state.selectedRows;

      // if (selectedData.length > totalAllowed) {
      //   toast.warn(`You cannot select more than ${totalAllowed} patients!`);
      //   return; // Prevent adding more selections
      // }

      setSelectedRows(selectedData);
    },
    [selectedRows]
  );

  const handleAssignPatientClass = () => {
    const transformedData = selectedRows.map((row, index) => ({
      id: row.id,
      class_id: classApptObj?.class_id,
      appointment_date: row.appointment_date,
      staff_id: row.staff_id,
      sub_speciality_id: row.sub_speciality_id,
      speciality_id : classApptObj?.speciality_id || "",
      start_time: row.start_time,
      duration: row.duration,
      end_time: row.end_time,
      service_type: row.service_type,
      appointment_status: row.appointment_status,
      appointment_type: ''
    }));
    const body = {
      patient_id: getValues("app_patient_id")?.id,
      classes: transformedData
    }

    dispatch(AssignPatientClassRecurring(body))
      .unwrap()
      .then((res) => {

        if (res?.data?.success) {
          handleClosePatient();
          dispatch(
            handlePatientJson({
              check: 'addPatient',
            })
          );
          dispatch(GetSingleClassAppt(classApptObj?.id))
          dispatch(CalendarApptsDayView({
            appointment_status: "",
            // date: "10-03-2025",
            date: classApptObj?.appointment_date ? moment(classApptObj?.appointment_date).format('DD-MM-YYYY') : '',
            patient_id: null,
            practitioner_id: [classApptObj?.staff_id],
            sub_speciality_id: ""
          }))
        }
        else {

        }
      });

  };
  
  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12}>
          <StyledDataTable
            title=""
            columns={tableColums}
            // data={assignPatientJson}
            data={classApptObj?.patients || []}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeaderScrollHeight="75vh"
            fixedHeader
            highlightOnHover
            pointerOnHover
            sx={{ maxHeight: "100px" }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            variant="contained"
            textSize="1rem"
            marginLeft="0px"
            width="6rem"
            height="2.3rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('Patient')}
            // onClick={() => handleAddRow()}
            onClick={() => AddPatients()}
          />
        </Grid>
      </Grid>
      <MuiDialog open={paientModal} close={handleClosePatient} title={`Add Patients - ${`CLS#${classApptObj?.code} - ${classApptObj?.name} `}`} size="md" height="39rem">
        <Grid
          container
          spacing={2}
          marginTop
          marginBottom
          component="form"
        // noValidate
        // onSubmit={handleSubmit((data) => handleFilter(data))}
        >
          <Grid item xs={12}>
            <MuiAutoComplete
              name="app_patient_id"
              label={t('patient_name')}
              placeholder="Search patient by name/ MRN/ Phone/ ID"
              list={searchList || []}
              getOptionLabel={(option) => pName(option)}
              onInputChange={(newValue) => { handlePatientSearch(newValue) }}
              changehandler={(newValue) => handlePatient(newValue)}
              endIcon={isPatient && <CircularProgress color="inherit" size={20} />}
              control={control}
            />
          </Grid>
        </Grid>
        {watch("app_patient_id") &&
          <>
            <Grid item xs={12}>
              <StyledDataTable
                title={selectedRows?.length > 0 ? ' ' : ''}
                // title={
                //   selectedRows?.length === 0 ? false : 
                //   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                //     <span>{selectedRows.length > 0 ? `${selectedRows.length} item(s) selected` : ""}</span>
                //     {selectedRows.length > 0 && (
                //       <button
                //         style={{
                //           background: "#ff4d4f",
                //           color: "#fff",
                //           border: "none",
                //           padding: "5px 10px",
                //           borderRadius: "4px",
                //           cursor: "pointer",
                //           fontSize: "14px"
                //         }}
                //         onClick={() => setSelectedRows([])} // Uncheck all
                //       >
                //         Uncheck All
                //       </button>
                //     )}
                //   </div>
                // }
                columns={patientTableColums}
                data={patientData}
                direction="auto"
                responsive
                subHeaderAlign="right"
                subHeaderWrap
                fixedHeader
                highlightOnHover
                pointerOnHover
                selectableRows
                onSelectedRowsChange={handleRowSelected}
                // selectableRowsNoSelectAll 
                // selectableRowDisabled={(row) =>
                //   selectedRows.length >= totalAllowed && !selectedRows.some((s) => s.id === row.id)
                // }
                selectableRowDisabled={(row) =>
                  row.added_patient_count >= row.patient_count
                }
                sx={{ maxHeight: "450px" }}
              />
            </Grid>
            <Grid item xs={12} align="right" marginTop={2}>
              <Button
                variant="contained"
                type="button"
                id="move_forward"
                size="medium"
                // sx={moveForwardStyle}
                onClick={() => handleAssignPatientClass()}
                disabled={selectedRows?.length > 0 ? false : true}
              >
                Save
              </Button>
            </Grid>
          </>
        }
      </MuiDialog>
    </>
  );
};

export default ClassApptPatients;
