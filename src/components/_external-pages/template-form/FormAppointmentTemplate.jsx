import { Box, Paper, Typography, Divider, Grid, Button } from '@mui/material';
import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import DynamicFields from './DynamicFields';
import DynamicFieldNew from './DynamicFieldNew';
import { ChildsparkGetAppointmentTemplate, sharePatientTemplate, SubmitChildsparkGetAppointmentTemplate, ViewPatientIDTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { getDateFormate } from 'src/constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import DataTable from 'react-data-table-component';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { TablePagination } from '@material-ui/core';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import MuiModal from 'src/components/ui/MuiModal';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const FormAppointmentTemplate = () => {
  const dispatch = useDispatch();
  const cleanUp = useRef(true);

  const { control, watch, setValue, reset, getValues } = useForm({
    defaultValues: {
      start_date: '01-01-2024',
      end_date: '01-03-2024',
      business_unit_id:77,
      start_point: 0,
      limit: 10,
    },
  });
  
  const [templateData, setTemplateData] = useState(null);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openUpdate, setOpenUpdate] = useState(false);

  const body = {
    start_date: moment(watch("start_date")).format('DD-MM-YYYY'),
    end_date: moment(watch("end_date")).format('DD-MM-YYYY'),
    business_unit_id: 77,
    start_point: page,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(ChildsparkGetAppointmentTemplate(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setTemplateData(data?.data);
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
        else {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (isConfirm) {
      setOpenUpdate(false);
      const updatedTemplateData = transformToUpdatedTemplate(templateData);
      const updatedBody = {
        attendances: updatedTemplateData
      }
      dispatch(SubmitChildsparkGetAppointmentTemplate(updatedBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);
            fetchList();
          }
        });
    }
  }, [isConfirm]);

  useEffect(() => {
    if (cleanUp.current) {
      cleanUp.current = false;
      fetchList();
    }
  }, []);

  const handleFilter = () => {
    fetchList();
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    body.start_date = moment(watch("start_date")).format('DD-MM-YYYY');
    body.end_date = moment(watch("end_date")).format('DD-MM-YYYY');
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    body.start_date = moment(watch("start_date")).format('DD-MM-YYYY');
    body.end_date = moment(watch("end_date")).format('DD-MM-YYYY');
    setRowsPerPage(newPerPage);
    fetchList();
  }, []);

  const tableColumns = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'ID',
      sortable: false,
      selector: (row) => row?.id || '-',
    },
    {
      name: 'Date',
      sortable: false,
      selector: (row) => moment(row?.created_at).format('DD-MM-YYYY') || '-' || ''
    },
    {
      name: 'Template Type',
      sortable: false,
      selector: (row) => row?.template_type || '-',
    },
    {
      name: 'Share Status',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Practitioner Status',
      sortable: false,
      selector: (row) => row?.clinic_note_status === "Finalize" ? "Approved" : row?.status,
    },
  ];

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    body.start_date = moment(newValue).format('DD-MM-YYYY');
  };

  const handleEndDate = (newValue) => {    
    setValue('end_date', newValue);
    body.end_date = moment(newValue).format('DD-MM-YYYY');
  };

  const handleUpdateRecord = () => {
  const updatedTemplateData = transformToUpdatedTemplate(templateData);
  console.log(templateData, "templateData");
  
  const updatedBody = {
    attendances: updatedTemplateData
  }
  console.log(updatedBody, "updatedBody");

  dispatch(SubmitChildsparkGetAppointmentTemplate(updatedBody))
    .unwrap()
    .then(({ data }) => {
      console.log(data,"data");
      
      if (data?.success) {
        setLoading(true);
        dispatch(ChildsparkGetAppointmentTemplate(body))
          .unwrap()
          .then(({ data }) => {            
            if (data?.success) {
              setTemplateData(data?.data);
              setLoading(false);
            } else {
              setLoading(false);
            }
          });
      }
      else {

      }
    });
  };

  function transformToUpdatedTemplate(templateData) {
    return templateData.map(item => ({
        // "id": item.id || "",
        "business_unit_id": item.business_unit_id || "",
        // "business_unit_information" : item.business_unit_information || "",
        "created_at": item.created_at || "",
        "created_by": item.created_by || "",
        // "created_by_information" : item.created_by_information || "",
        "patient_id": item.patient_id || "",
        // "patient_information" : item.patient_information || "",
        "specialty_id": item.specialty_id || "",
        // "specialty_information" : item.specialty_information || "",
        "appointment_id": item.appointment_id || "",
        // "appointment_information" : item.appointment_information || "",
        "template_id": item.template_note_id || "",
        // "template_information" : item.template_information || "",
        "staff_id": item.staff_id || "",
        // "practitioner_information" : item.practitioner_information || "",
        // "practitioner_submit_date" : item.practitioner_submit_date || null,
        "template_type": item.template_type || "",
        "version_code": item.version_code || "",
        "version_date": item.version_date || "",
        // "practitioner_status": item.clinic_note_status === "Finalize" ? "Approved" : item.status,
        "status": item.status || "",
        "updated_at": item.updated_at || "",
        // "share_submit_date": item.share_submit_date || null,
        "language": "english",
        "content": item?.content?.sections?.map(section => ({
            "id": section.id || Math.floor(Math.random() * 1000000000000) + 1,
            "sectionTitle": section?.sectionTitle || section?.name || "",
            "sectionTitleArabic": section.sectionTitleArabic || "",
            "sectionDescription": section.sectionDescription || null,
            "isShowSectionDesc": section.isShowSectionDesc || false,
            "type": section.type || "question",
            "questionsContent": section.questionsContent || section.questions?.map(question => ({
                "id": question.id ||  Math.floor(Math.random() * 1000000000000) + 1,
                "questionTitle": question.questionTitle || question.name ||"",
                "questionTitleArabic": question.questionTitleArabic || "",
                "questionDescription": question.questionDescription || null,
                "isShowQuestionDesc": question.isShowQuestionDesc || false,
                "inputLimit": question.inputLimit || 0,
                "isRequired": question.isRequired || false,
                "questionAns": question.questionAns || question.answer || null,
                "isShowDetail": question.isShowDetail || false,
                "details": question.details || null,
                "termsAndConditions": question.termsAndConditions || "",
                "termsAndConditionsArabic": question.termsAndConditionsArabic || "",
                "isAttachBodyChart": question.isAttachBodyChart || false,
                "bodyCharts": question.bodyCharts || [],
                "matrixColumnsArr": question.matrixColumnsArr || [],
                "matrixRowsArr": question.matrixRowsArr?.map(row => ({
                    "id": row.id || "",
                    "columns": row.columns || [],
                    "name": row.name || null
                })) || [],
                "signatureType": question.signatureType || "Type",
                "signature": question.signature || null,
                "alignmentRdoOrChbx": question.alignmentRdoOrChbx || "horizontal",
                "alignmentRdoOrChbxClmns": question.alignmentRdoOrChbxClmns || 3,
                "radioBtnContent": question.radioBtnContent?.map(radio => ({
                    "id": radio.id || "",
                    "isAdd": radio.isAdd || false,
                    "value": radio.value || null
                })) || [],
                "checkBoxContent": question.checkBoxContent?.map(checkbox => ({
                    "id": checkbox.id || "",
                    "isAdd": checkbox.isAdd || false,
                    "value": checkbox.value || null,
                    "valueAns": checkbox.valueAns || false
                })) || [],
                "dropDownContent": question.dropDownContent?.map(dropdown => ({
                    "id": dropdown.id || "",
                    "isAdd": dropdown.isAdd || false,
                    "value": dropdown.value || null,
                    "subDropDownContent": dropdown.subDropDownContent || []
                })) || [],
                "qType": question.qType === "Single-Line Input" ? "Short Text" : question?.type === "paragraph" ? "Short Text" : question.qType,
            })) || []
        })) || []
    }));
  }

  return (
    <>
      <Box
        sx={{
          backgroundColor: '#fff',
          padding: 2,
          borderRadius: 2,
          minWidth: "80%",
          maxWidth: { xs: '100%', md: '80%', lg: '60%' },
          margin: '1rem auto',
          boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="h6" fontWeight="500" color={"#4fb6bb"}>
            Template Form
          </Typography>
          
        </Box>
        <Grid container spacing={2} marginTop marginBottom>
            <Grid item xs={12} sx={4} md={4} lg={4} xl={4}>
              <CustomDatePicker
                label={t('Start Date')}
                selected={watch('start_date')}
                onChange={(newValue) => handleStartDate(newValue)}
              />
            </Grid>

            <Grid item xs={12} sx={4} md={4} lg={4} xl={4}>
              <CustomDatePicker
                label={t('End Date')}
                selected={watch('end_date')}
                onChange={(newValue) => handleEndDate(newValue)}
              />
            </Grid>

            <Grid
              item
              xs={12}
              md={3}
              lg={3}
              xl={2}
              sx={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <MuiSubmitBtn text={t('Filter')} onClick={() => handleFilter()} />

              <Button
              variant={"outlined"}
              type={t('submit')}
              size="medium"
              sx={{
                minWidth: '150px',
                height: '2.5rem',
                color: "#4fb6bb",
                backgroundColor: (t) => (t.palette.primary.lighter ),
                marginLeft: '.5rem',
                textTransform: 'capitalize',
                fontSize: "14px",
                '&:hover': {
                  color: (t) => (t.palette.common.white),
                  backgroundColor: (t) => (t.palette.primary.light),
                },
              }}
              // onClick={() => handleUpdateRecord()}
              onClick={() => setOpenUpdate(true)}
              >
                Update Records
              </Button>
            </Grid>
        </Grid>
    
        <DataTable
          // title={' '}
          columns={tableColumns}
          data={templateData || []}
          pagination
          paginationServer
          paginationTotalRows={totalRows || 0}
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
      </Box>
      <Box sx={{
          marginTop : "20px",
          height: "20px"
        }}></Box>
        {openUpdate && (
        <MuiModal size="xs" text2="Update" open={openUpdate} close={() => setOpenUpdate(false)} isdelete={setIsConfirm}>
          <Typography align="center">Are you sure you want to Update?</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default FormAppointmentTemplate;
