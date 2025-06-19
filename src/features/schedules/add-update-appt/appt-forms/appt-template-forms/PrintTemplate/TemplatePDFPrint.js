import { Box, Paper, Typography, Divider, Grid, Stack } from '@mui/material';
import React from 'react';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DynamicFieldPrint from './DynamicFieldPrint';
import DiagnosisPatientForm from 'src/features/clinical/pages/in-patient-treatment/components/clinical-forms/DiagnosisPatientForm';
const TemplatePDFPrint = ({ templateData, created_by }) => {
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
      selector: (row) => row?.appt_status_information?.name || '-',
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
  const isShowNotes = templateData?.template_information?.print_added_notes;
  const patientInfo = templateData?.patient_information;
  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;

  const buStamp = templateData?.business_unit_information;
  const staffInfo = templateData?.practitioner_information;

  if (!templateData) {
    return '';
  }

  console.log(templateData, 'templateData');

  return (
    <Box
      sx={{
        backgroundColor: '#fff',
        padding: 2,
        borderRadius: 2,
        // maxWidth: { xs: '100%', md: '80%', lg: '45%' },
        margin: '1rem auto',
        // border: "1px solid rgba(25, 39, 52, .1)"
        width: '100%',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          width: '100%',
        }}
      >
        <Typography variant="subtitle1" fontWeight="500" sx={{ width: '500px' }}>
          {templateData?.template_information?.name}
        </Typography>

        <Stack direction="column" alignItems="end">
          {templateData?.business_unit_information?.image && (
            <img src={templateData?.business_unit_information?.image} width="30%" alt="logoname" />
          )}
          <Typography variant="body2">{templateData?.business_unit_information?.name} </Typography>
        </Stack>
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
            {templateData?.template_information?.include_patient_medicare && (
              <Box className="pData">
                <Typography className="leftText" component="p">
                  MRN:
                </Typography>
                <Typography className="rightText" component="p">
                  {patientInfo?.patient_mrn || ''}
                </Typography>
              </Box>
            )}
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

            {templateData?.template_information?.include_patient_dob && (
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Date of Birth :
                </Typography>
                <Typography className="rightText" component="p">
                  {patientInfo?.date_of_birth || ''}
                </Typography>
              </Box>
            )}
            {templateData?.template_information?.print_doctor_first_and_last_name && (
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Doctor Name:
                </Typography>
                <Typography className="rightText" component="p">
                  {templateData?.practitioner_information?.name || ''}
                </Typography>
              </Box>
            )}
          </Box>
        </Grid>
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
                Practitioner Information
              </Typography>
            </Box>
            <Box className="pData">
              <Typography className="leftText" component="p">
                Full Name:
              </Typography>
              <Typography className="rightText" component="p">
                {templateData?.practitioner_information?.name || '-'}
              </Typography>
            </Box>
            {templateData?.template_information?.include_patient_medicare && (
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Specilaity
                </Typography>
                <Typography className="rightText" component="p">
                  {templateData?.specialty_information?.name || '-'}
                </Typography>
              </Box>
            )}
          </Box>
        </Grid>
        {templateData?.template_information?.show_attached_appt && (
          <Grid item xs={12}>
            <StyledDataTable
              title=""
              columns={tableColums}
              data={[templateData?.appointment_information]}
              dense
              customStyles={customStyles}
            />
          </Grid>
        )}
      </Grid>
      {/* {templateData?.template_information?.attach_diagnosis && (
        <DiagnosisPatientForm view={true} templateData={templateData} />
      )} */}
      <DynamicFieldPrint templateData={templateData} content={templateData?.content} isShowNotes={isShowNotes} />

      {/* Stamps & Signatures */}
      <Box sx={{ display: 'flex', justifyContent: 'space-evenly', mt: 4, pt: 2, borderTop: '1px solid #ddd' }}>
        {templateData?.template_information?.business_unit_stamp_print
          ? buStamp?.stamp && <img src={buStamp.stamp} alt="Stamp" style={{ height: 70, width: 80 }} />
          : null}
        {/* {staffInfo?.signature && <img src={staffInfo.signature} alt="Signature" style={{ height: 70, width: 80 }} />} */}
        {templateData?.template_information?.user_stamp_print
          ? staffInfo?.stamp && <img src={staffInfo.stamp} alt="Staff Stamp" style={{ height: 70, width: 'auto' }} />
          : null}
      </Box>

      {created_by && (
        <Box mt={1} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 400, fontSize: 12 }}>
            Created By :{' '}
          </Typography>{' '}
          <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
            {created_by}
          </Typography>
        </Box>
      )}
      {/* {templateData.template_information.business_unit_stamp_print ?
        templateData?.business_unit_information?.stamp && (
        <Box sx={{ margin: '0 auto', width: '100%', textAlign: 'center', width: '100px', height: '100px', position: "relative", top: "15px" }}>
          <img src={templateData?.business_unit_information?.stamp} alt="stamp" width="100%" height="100%" />
        </Box>
      )
    : null} */}
    </Box>
  );
};

export default TemplatePDFPrint;
