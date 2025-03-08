import { Box, Paper, Typography, Divider, Grid, Skeleton, Stack } from '@mui/material';
import React, { useState, useCallback } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

import { sharePatientTemplate, ViewPatientIDTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { GetSingleTreatmentNote } from 'src/features/clinical/config/ClinicalApi';
import DynamicFieldPreview from './DynamicFieldPreview';
const token = localStorage.getItem('bearerToken');

const TemplatePDFPreview = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const [templateData, setTemplateData] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(token,"token");
  

  useEffect(() => {
      if (token) {
        if(id) {
        dispatch(GetSingleTreatmentNote(id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setTemplateData(data?.data);
              setLoading(false);
            } else {
              setLoading(false);
              setTemplateData(null);
            }
          });
        } 
      }
      else {
        setLoading(false);
      }
  }, []);

  console.log(templateData, 'templateData');

  const isShowNotes = templateData?.template_information?.print_added_notes;
  const patientInfo = templateData?.patient_information;

  const skeletonView = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((item) => (
    <Grid item xs={12} key={item}>
      <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
    </Grid>
  ));

  if (loading) {
    return skeletonView;
  }
  if (!token) {
    return 'UnAuthorize Access User';
  } 
  if (!templateData) {
    return 'No Data Found';
  }  
  return (
    <>
      <Box
        sx={{
          backgroundColor: '#fff',
          padding: 2,
          borderRadius: 2,
          minWidth: "auto",
          maxWidth: { xs: '100%', md: '80%', lg: '60%' },
          margin: '1rem auto',
          boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
        }}
      >
        {/* <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="h6" fontWeight="500">
            {templateData?.name}
          </Typography>
          {templateData?.print_business_unit_info?.image && 
          <img src={templateData?.print_business_unit_info?.image} width="20%" alt="logoname" />
          }
        </Box> */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            width: '100%',
          }}
        >
          <Typography variant="subtitle1" fontWeight="500" sx={{ width: "500px" }}>
            {templateData?.name}
          </Typography>

          <Stack direction="column" alignItems="end">
            {templateData?.print_business_unit_info?.image && (
              <img src={templateData?.print_business_unit_info?.image} width="15%" alt="Businesslogo" />
            )}
            <Typography variant="body2">{templateData?.print_business_unit_info?.name} </Typography>
          </Stack>
        </Box>
        <Divider sx={{ marginY: 2 }} />
        <DynamicFieldPreview
          templateData={templateData}
          content={templateData?.content}
          isShowNotes={isShowNotes}
        />

        {templateData?.print_business_unit_info?.stamp && (
            <Box sx={{ margin: '0 auto', width: '100%', textAlign: 'center', width: '100px', height: '100px', position: "relative", top: "15px" }}>
              <img src={templateData?.print_business_unit_info?.stamp} alt="stamp" width="100%" height="100%" />
            </Box>
          )}
      </Box>
    </>
  );
};

export default TemplatePDFPreview;
