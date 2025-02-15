import { Box, Paper, Typography, Divider, Grid } from '@mui/material';
import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import DynamicFields from './DynamicFields';
import DynamicFieldNew from './DynamicFieldNew';
import { ChildsparkGetAppointmentTemplate, sharePatientTemplate, ViewPatientIDTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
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

const FormAppointmentTemplate = () => {
  const dispatch = useDispatch();

  const { control, watch, setValue, reset, getValues } = useForm({
    defaultValues: {
      start_date: '01-01-2024',
      end_date: '03-01-2024',
      business_unit_id:77,
      start_point: 0,
      limit: 20,
    },
  });
  
  const [templateData, setTemplateData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState('');
  const [loading, setLoading] = useState(true);
  
  const body = {
    start_date: moment(getValues("start_date")).format('MM-DD-YYYY'),
    end_date: moment(getValues("end_date")).format('MM-DD-YYYY'),
    business_unit_id: 77,
    start_point: 0,
    limit: 20,
  };

  useEffect(() => {
        dispatch(ChildsparkGetAppointmentTemplate(body))
          .unwrap()
          .then(({ data }) => {
            console.log(data,"data");
            
            if (data?.success) {
              setTemplateData(data?.data);
              setLoading(false);
            } else {
              setLoading(false);
            }
          });
    
  }, []);

  const handleFilter = () => {
    setLoading(true);
    dispatch(ChildsparkGetAppointmentTemplate(body))
    .unwrap()
    .then(({ data }) => {
      console.log(data,"data");
      
      if (data?.success) {
        setTemplateData(data?.data);
        setLoading(false);
      } else {
        setLoading(false);
      }
    });
  };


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
      name: 'Status',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
  ];

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    body.start_date = getDateFormate(newValue);
  };

  const handleEndDate = (newValue) => {    
    setValue('end_date', newValue);
    body.end_date = getDateFormate(newValue);
  };

  const handleUpdateRecord = () => {
    console.log(templateData,"templateData");
  };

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
              // onChange={(date) => {
              //   handleStartDate(date);
              // }}
              onChange={(newValue) => handleStartDate(newValue)}
            />
          </Grid>

          <Grid item xs={12} sx={4} md={4} lg={4} xl={4}>
            <CustomDatePicker
              label={t('End Date')}
              selected={watch('end_date')}
              // onChange={(date) => {
              //   handleEndDate(date);
              // }}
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
            
          </Grid>

          <Grid
            item
            xs={12}
            md={4}
            lg={3}
            xl={2}
            sx={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <MuiSubmitBtn text={t('Update Records')} onClick={() => handleUpdateRecord()} />
            
          </Grid>
      </Grid>

      <DataTable
          // title={' '}
          columns={tableColumns}
          data={templateData || []}
          pagination
          paginationServer
          // paginationTotalRows={vendorsList?.total_rows || 0}
          // paginationComponent={DataTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          // onChangeRowsPerPage={handlePerRowsChange}
          // onChangePage={handlePageChange}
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
    </>
  );
};

export default FormAppointmentTemplate;
