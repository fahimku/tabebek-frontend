import { Box, Paper, Typography, Divider, Grid } from '@mui/material';
import React from 'react';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DynamicFieldPrint from './DynamicFieldPrint';
import { getDateFormate } from 'src/constants/helper';

const TemplatePDFPrint = ({templateData, printedName}) => {

  console.log(templateData, 'print');

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Appt. No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Appt. Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
      // cell: (row) => (
      //   <CustomTableCell
      //     value={row?.services?.map((i) => `${i?.service_code} - ${i?.service_description_english}`)?.toString() || '-'}
      //   />
      // ),
      // selector: (row) =>
      //   row?.services?.map((i) => `${i?.service_code} - ${i?.service_description_english}`)?.toString() || '-',
    },
    {
      name: 'Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Start Time',
      sortable: false,
      omit: false,
      selector: (row) => fTimeString(row?.start_time),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'End Time',
      sortable: false,
      omit: false,
      selector: (row) => fTimeString(row?.end_time),
      style: {
        minWidth: '0 !important',
      },
    },
    // {
    //   name: 'Appointment Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.appointment_status || '-',
    // },
  ];

  const patientInfo = templateData?.patient_information;
  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;
  
  if (!templateData) {
    return '';
  }
  return (
          <Box
            sx={{
              backgroundColor: '#fff',
              padding: 2,
              borderRadius: 2,
              maxWidth: { xs: '100%', md: '80%', lg: '45%' },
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
              <Typography variant="h6" fontWeight="500">
                {templateData?.template_information?.name}
              </Typography>
              <img src={templateData?.business_unit_information?.image} width="10%" alt="logoname" />
            </Box>
            <Divider sx={{ marginY: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Box
                  sx={{
                    border: '1px solid #f4f6f8',
                    borderRadius: '5px',
                    '.pTitle': {
                      display: 'flex',
                      alignItems: 'center',
                      padding: '2px 5px',
                      backgroundColor: '#f4f6f8',
                      fontSize: '12px',
                      minHeight: '32px',
                      background: 'linear-gradient(90deg, rgba(79,182,187,1) 0%, rgba(0,224,255,1) 100%)',
                    },
                    '.pData': {
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '2px 5px',
                      '.leftText': {
                        width: { xs: '25%', md: '40%' },
                        textAlign: 'left',
                        fontSize: '12px',
                      },
                      '.centerText': {
                        width: { xs: '50%', md: '40%' },
                        textAlign: 'center',
                        fontSize: '12px',
                      },
                      '.rightText': {
                        width: { xs: '25%', md: '40%' },
                        textAlign: 'right',
                        fontSize: '12px',
                        direction: 'rtl', // Ensures Arabic text flows correctly
                      },
                    },
                  }}
                >
                  <Box className="pTitle">
                    <Typography variant="p" fontWeight="500">
                      Patient Information
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      Patient’s Full Name:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {pName}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      MRN:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {patientInfo?.patient_mrn || ''}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      Identification No:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {patientInfo?.iqama_id_no || ''}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      Nationality:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {patientInfo?.country_information?.name || ''}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      Doctor Name:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {templateData?.practitioner_information?.name || ''}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                    Speciality:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {templateData?.specialty_information?.name || ''}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      Appointment Date:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {
                        templateData?.appointment_information?.appointment_date
                        ? getDateFormate(new Date(templateData?.appointment_information?.appointment_date))
                        : ''
                      }
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                      Visit No:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {templateData?.appointment_information?.appointment_id || ""}
                    </Typography>
                  </Box>
                  <Box className="pData">
                    <Typography className="leftText" component="p">
                    Created by:
                    </Typography>
                    <Typography className="rightText" component="p">
                      {templateData?.created_by_information?.name || ""}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <StyledDataTable
                  title=""
                  columns={tableColums}
                  data={[templateData?.appointment_information]}
                  dense
                  customStyles={customStyles}
                />
              </Grid>
            </Grid>
            <DynamicFieldPrint
              templateData={templateData}
              content={templateData?.content}
            />
          </Box>
  );
};

export default TemplatePDFPrint;
