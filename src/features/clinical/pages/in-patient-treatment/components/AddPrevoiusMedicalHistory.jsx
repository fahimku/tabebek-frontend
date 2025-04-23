import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton, Box, Typography, Autocomplete, TextField } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { useLocation } from 'react-router-dom';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { GetPreviousAllMedicalHistory } from 'src/features/clinical/config/ClinicalApi';
import {
  handleSelectedServicesAndPackages,
  handleServicePackageList,
  handleReferralServicesAndPackages,
  selectedServicesAndPackages,
} from 'src/features/clinical/config/ClinicalSlice';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import ReactQuill from 'react-quill';
import styled from "styled-components";
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { getDateFormate } from 'src/constants/helper';
import { CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';

const AddPrevoiusMedicalHistory = ({handleAdd, show_all_clinical_notes, viewSidebar}) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      staff_id: '',
      start_date: '',
      end_date: '',
      appointment_number: '',
    },
  });
  
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { calendarStaffList } = useSelector((state) => state.ApptCalendarSlice);
  const [displayData, setDisplayData] = useState([]);  

  const body = {
    buId: logedinBusinessunitList[0]?.id,
    obj: {
      patient_id: patientId || "",
      staff_id: show_all_clinical_notes === 1 ? "" : SingleAptClinicObj?.staff_id || "",
      sub_specialty_id: SingleAptClinicObj?.sub_specialty_id || "",
      appointment_id: aptId || "",
      appointment_number:"",
      appointment_status:"",
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
      start_point: 0,
      limit: 10000
    },
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetPreviousAllMedicalHistory(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDisplayData(data?.data);
        }
      });
  }, []);

  useEffect(() => {
    if (calendarStaffList?.length === 0) {
      dispatch(CalendarStaff())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const findOne = data?.data?.find((i) => i?.id === userData?.id);
            // if (findOne?.id) {
            //   handleDoctorChange([findOne]);
            //   dispatch(
            //     handleSearchApptFilters({
            //       check: 'staff_id',
            //       value: findOne,
            //     })
            //   );
            // }
          }
        });
    }
  }, []);

  const TableApptType = ({ row }) => {
    const dispatch = useDispatch();
    const handleViewAppt = () => {
      dispatch(setApptModal(true));
      dispatch(handleAptFrom('apptList'));
      dispatch(
        handleCalSlot({
          check: 'event',
          sObj: row,
        })
      );
    };
  
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Box className="styledLink" onClick={() => handleViewAppt()}>
          {row?.appointment_id}
        </Box>
        {/* {row?.is_recurring_appt && (
          <HtmlTooltip
            title={
              <Typography color="inherit" variant="caption">
                Repeat appointment
              </Typography>
            }
          >
            <IconButton size="small">®</IconButton>
          </HtmlTooltip>
        )}
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {row?.patient_information?.gender}
            </Typography>
          }
        >
          {row?.class_relation_id ? (
            row?.patient_information?.gender === 'Male' ? (
              <GroupsIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
            ) : (
              <Groups2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
            )
          ) : row?.patient_information?.gender === 'Male' ? (
            <PersonIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
          ) : (
            <Person2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
          )}
        </HtmlTooltip> */}
      </Box>
    );
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      grow: 0,
      // minWidth: '8rem',
      cell: (_, index) => {
        return (
          <Box display="flex" alignItems="center">
            <span>{`${index + 1}.`}</span>
          </Box>
        );
      },
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      grow: 0,
      minWidth: '8rem',
      cell: (row) => {
        // const handleViewAppt = () => {
        //   dispatch(setApptModal(true));
        //   dispatch(handleAptFrom('apptList'));
        //   dispatch(
        //     handleCalSlot({
        //       check: 'event',
        //       sObj: row,
        //     })
        //   );
        // };

        const newValue = (
          <Box 
          // className="styledLink" 
          // onClick={() => handleViewAppt()}
          >
            {moment(row?.appointment_date).format('DD-MM-YYYY') || '-' || ''}
          </Box>
        );
        return <CustomTableCell value={newValue} />;
      },
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('appt_id'),
      sortable: false,
      omit: false,
      cell: (row) => <TableApptType row={row} />,
      selector: (row) => row?.appointment_id,
      // minWidth: '8rem',
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      grow: 3,
      // minWidth: '8rem',
      // cell: (row) => <PractitionerCell row={row} />,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: t('time'),
      sortable: false,
      omit: false,
      grow: 3,
      // minWidth: '10rem',
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
      selector: (row) => `${row?.start_time || ''} - ${row?.end_time || ''}`,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton
          onClick={() => {
            handleAdd(row);
          }}
        >
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
      omit: viewSidebar,
    }
  ];

  useEffect(() => {
    if (show_all_clinical_notes !== 1 && SingleAptClinicObj?.staff_id) {
      const matchedStaff = calendarStaffList?.find(item => item?.id === SingleAptClinicObj?.staff_id);
      if (matchedStaff) {
        setValue('staff_id', matchedStaff);
      }
    }
  }, [show_all_clinical_notes, SingleAptClinicObj, calendarStaffList]);

  const handleFilter = useCallback(
    (data) => {
      const filterBody = {
        buId: logedinBusinessunitList[0]?.id,
        obj: {
          appointment_number: data?.appointment_number || "",
          appointment_status : "",
          end_date: watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : "",
          start_date: watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : "",
          staff_id: show_all_clinical_notes === 1 ? data?.staff_id?.id || "" : SingleAptClinicObj?.staff_id || "",
          patient_id: patientId || "",
          sub_specialty_id: SingleAptClinicObj?.sub_specialty_id || "",
          appointment_id: aptId || "",
          start_point: 0,
          limit: 10000
        }
      };
      dispatch(GetPreviousAllMedicalHistory(filterBody))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDisplayData(data?.data);
        }
      });
    },
    []
  );

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
  };

  const clearFilters = () => {
      reset();

      const filterBody = {
        buId: logedinBusinessunitList[0]?.id,
        obj: {
          appointment_number: "",
          appointment_status: "",
          end_date: "",
          start_date: "",
          staff_id: show_all_clinical_notes === 1 ? "" : SingleAptClinicObj?.staff_id || "",
          patient_id: patientId || "",
          sub_specialty_id: SingleAptClinicObj?.sub_specialty_id || "",
          appointment_id: aptId || "",
          start_point: 0,
          limit: 10000
        }
      };

      dispatch(GetPreviousAllMedicalHistory(filterBody))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDisplayData(data?.data);
        }
      });
  };

  const handleDoctorChange = (newValue) => {
  console.log(newValue,"newValue");
  setValue('staff_id', newValue)
    // dispatch(
    //   handleSearchApptFilters({
    //     check: 'staff',
    //     newValue,
    //   })
    // );
    // if (newValue?.length > 0) {
    //   handleDocApi(newValue);
    // } else {
    //   // handleSp(null);
    // }
  };

  const handleAppointmentId = (newValue) => {
    setValue('appointment_number', newValue)
  };

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
      <Grid item xs={12} md={3}>
        <Autocomplete
          size="small"
          id="staff_id"
          options={calendarStaffList}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={
            show_all_clinical_notes === 1
              ? watch('staff_id') || ''
              : calendarStaffList?.find(item => item?.id === SingleAptClinicObj?.staff_id) || ''
          }
          onChange={(_, data) => {
            if (show_all_clinical_notes === 1) {
              handleDoctorChange(data);
            }
          }}
          disabled={show_all_clinical_notes !== 1}
          renderInput={(params) => (
            <TextField
              {...params}
              id="staff_id"
              label={t('practitioner')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="appointment_number"
          control={control}
          isRequired={false}
          label="Appointment ID"
          // inputValue={searchApptFilterObj?.appointment_id}
          inputValue={watch('appointment_number') || ""}
          // handleKeyDown={handleKeyDown}
          placeholder="123456"
          changehandler={(newValue) => handleAppointmentId(newValue)}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
      <CustomDatePicker
          label={t('Start Date')}
          selected={watch('start_date')}
          onChange={(date) => {
            handleStartDate(date);
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
      <CustomDatePicker
        label={t('Start Date')}
        selected={watch('end_date')}
        onChange={(date) => {
          handleEndDate(date);
        }}
      />
      </Grid>
      <Grid item xs={12} md={3} textAlign="left">
        <MuiSubmitBtn variant="contained" marginLeft="0" text={t('filter')} />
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

  const ExpandedComponent = useCallback(({ data }) => <ExpandView data={data} />, []);

  const ExpandView = ({ data }) => {
    const reactQuillRef = useRef(null);

    const transformSoapNotes = (medical_history) => {
      return medical_history.reduce((acc, curr) => {
        acc[curr.keyword] = { title: curr.title };
        return acc;
      }, {});
    };
    
    const transformedData = transformSoapNotes(data?.medical_history);
    
    return (
      <Grid container spacing={2} marginTop={2}>
        <Grid item xs={12} md={6}>
          <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Diagnosis')}:</Typography>
          <StyledQuillWrapper>
            <ReactQuill
              ref={reactQuillRef} // Correctly passing ref
              style={{ width: "100%" }}
              id={`diagnosis_medical_history`}
              // placeholder="Enter Subjective..."
              value={transformedData?.diagnosis_medical_history?.title}
              // onChange={(val) => {
              //   handleChange(val, 'subjective_soap');
              // }}
              readOnly={true}
              modules={{ toolbar: false }} 
              sx={{
                direction: "ltr",
              }}
            />
          </StyledQuillWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Chief complaint')}:</Typography>
          <StyledQuillWrapper>
            <ReactQuill
              ref={reactQuillRef} // Correctly passing ref
              style={{ width: "100%" }}
              id={`chief_complaint_medical_history`}
              // placeholder="Enter Subjective..."
              value={transformedData?.chief_complaint_medical_history?.title}
              // onChange={(val) => {
              //   handleChange(val, 'objective_soap');
              // }}
              readOnly={true}
              modules={{ toolbar: false }} 
              sx={{
                direction: "ltr",
              }}
            />
          </StyledQuillWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Patient history')}:</Typography>
          <StyledQuillWrapper>
            <ReactQuill
              ref={reactQuillRef} // Correctly passing ref
              style={{ width: "100%" }}
              id={`patient_history_medical_history`}
              // placeholder="Enter Subjective..."
              value={transformedData?.patient_history_medical_history?.title}
              // onChange={(val) => {
              //   handleChange(val, 'assessment_soap');
              // }}
              readOnly={true}
              modules={{ toolbar: false }} 
              sx={{
                direction: "ltr",
              }}
            />
          </StyledQuillWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('History of patient illness')}:</Typography>
          <StyledQuillWrapper>
            <ReactQuill
              ref={reactQuillRef} // Correctly passing ref
              style={{ width: "100%" }}
              id={`patient_illness_medical_history`}
              // placeholder="Enter Subjective..."
              value={transformedData?.patient_illness_medical_history?.title}
              // onChange={(val) => {
              //   handleChange(val, 'plan_soap');
              // }}
              readOnly={true}
              modules={{ toolbar: false }} 
              sx={{
                direction: "ltr",
              }}
            />
          </StyledQuillWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Physical examination')}:</Typography>
          <StyledQuillWrapper>
            <ReactQuill
              ref={reactQuillRef} // Correctly passing ref
              style={{ width: "100%" }}
              id={`physical_examination_medical_history`}
              // placeholder="Enter Subjective..."
              value={transformedData?.physical_examination_medical_history?.title}
              // onChange={(val) => {
              //   handleChange(val, 'plan_soap');
              // }}
              readOnly={true}
              modules={{ toolbar: false }} 
              sx={{
                direction: "ltr",
              }}
            />
          </StyledQuillWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Treatment plan')}:</Typography>
          <StyledQuillWrapper>
            <ReactQuill
              ref={reactQuillRef} // Correctly passing ref
              style={{ width: "100%" }}
              id={`treatment_plan_medical_history`}
              // placeholder="Enter Subjective..."
              value={transformedData?.treatment_plan_medical_history?.title}
              // onChange={(val) => {
              //   handleChange(val, 'plan_soap');
              // }}
              readOnly={true}
              modules={{ toolbar: false }} 
              sx={{
                direction: "ltr",
              }}
            />
          </StyledQuillWrapper>
        </Grid>
      </Grid>
    );
  };
  
  return (<>
    <Box mb={2}>{filters}</Box>
    <DataTable
      // title={filters}
      columns={tableColums}
      data={displayData}
      pagination
      paginationComponent={DataTablePagination}
      expandableRows
      expandableRowsComponent={ExpandedComponent}
      direction="auto"
      responsive
      subHeaderAlign="right"
      fixedHeader
      highlightOnHover
      pointerOnHover
      customStyles={customStyles}
    />
    </>
  );
};

export default AddPrevoiusMedicalHistory;

const StyledQuillWrapper = styled.div`
  .ql-toolbar {
    background-color: #F4F6F8 !important;
    padding-top: 2px;
    padding-bottom: 2px;
    border-bottom: none;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }
    .quill {
    transition: box-shadow 0.3s ease;
    border: 1px solid #ccc;
    border-radius: 5px;
    }
    .ql-container.ql-snow {
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
    
    }

    & .quill:focus-within {
    box-shadow: 0 0 0 2px rgba(79, 182, 187, 0.5);
    border-color: #4fb6bb;
  }

`;