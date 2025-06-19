import { Box, Paper, Typography, Divider, Grid } from '@mui/material';
import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import DynamicFields from './DynamicFields';
import DynamicFieldNew from './DynamicFieldNew';
import {
  sharePatientTemplate,
  ViewPatientIDTemplate,
} from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DiagnosisPatientForm from '../../../features/clinical/pages/in-patient-treatment/components/clinical-forms/DiagnosisPatientForm';

const SuccessBox = ({ isSubmitted }) => {
  return (
    <Paper
      sx={{
        width: '80%',
        margin: 'auto',
        marginTop: '1rem',
        // borderTopLeftRadius: '0',
        // borderTopRightRadius: '0',
      }}
    >
      <Box
        sx={{
          background: (t) => t.palette.primary.dark,
          color: (t) => t.palette.common.white,
          padding: '1.5rem',
          borderTopLeftRadius: '5px',
          borderTopRightRadius: '5px',
        }}
      >
        {isSubmitted === 'submit' ? (
          <>
            <h4>Thank you! We've received your information.</h4>
          </>
        ) : (
          <>
            <h3>This information has already been sent. There's nothing more to do. Hooray!</h3>
          </>
        )}
      </Box>
      <Box
        sx={{
          padding: '1rem',
          textAlign: 'right',
          fontSize: '12px',
          a: {
            textDecoration: 'underline',
            color: (t) => t.palette.primary.dark,
          },
        }}
      >
        {'Powered By © '}
        <a href="https://tabebek.com" target="_blank">
          tabebek
        </a>
      </Box>
    </Paper>
  );
};

const TemplateSignatureForm = ({ editTemplate, templateID, onUpdateTemplate, view, form }) => {
  const dispatch = useDispatch();
  const { hash } = useLocation();

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      sign_name: '',
      sign_mrn: '',
      sign_relation: 'Patient',
      consentSign: null,
    },
  });

  const [templateData, setTemplateData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState('');
  const [loading, setLoading] = useState(true);

  const body = {
    hash_id: hash?.replace('#', ''),
  };

  useEffect(() => {
    if (editTemplate) {
      dispatch(ViewPatientIDTemplate(templateID))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setTemplateData(data?.data);
            setIsSubmitted('form');
            setLoading(false);
          } else {
            setLoading(false);
            setIsSubmitted('submited');
          }
        });
    } else {
      if (hash) {
        dispatch(sharePatientTemplate(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setTemplateData(data?.data);
              setIsSubmitted('form');
              setLoading(false);
            } else {
              setLoading(false);
              setIsSubmitted('submited');
            }
          });
      }
    }
  }, []);

  const renderCard = useCallback(
    (card, index) => {
      return templateData?.template_type === 'For Consent' || templateData?.template_type === 'For Attendance' ? (
        <></>
      ) : (
        <DynamicFieldNew setIsSubmitted={setIsSubmitted} attID={templateData?.id} content={card} view={view} />
        // <SectionAccordion
        //   key={card.id}
        //   index={index}
        //   sectionItem={card}
        //   sectionContent={sectionContent}
        //   setSectionContent={setSectionContent}
        //   moveCard={moveCard}
        //   language={watch("language")}
        // />
      );
    },
    [templateData]
  );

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

  const patientInfo = templateData?.patient_information;
  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;
  if (loading) {
    return '';
  }
  if (!templateData && isSubmitted === 'form') {
    return 'No Data Found';
  }
  return (
    <>
      {isSubmitted === 'form' ? (
        <>
          <Box
            sx={{
              backgroundColor: '#fff',
              padding: 2,
              borderRadius: 2,
              minWidth: editTemplate ? '99%' : 'auto',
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
                      ID Number:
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
              {templateData?.template_information?.attach_diagnosis && (
                <Grid item xs={12}>
                  <DiagnosisPatientForm
                    edit={editTemplate}
                    templateData={templateData}
                    templateID={templateID}
                    view={view}
                  />
                </Grid>
              )}
            </Grid>

            <DynamicFieldNew
              // setIsSubmitted={setIsSubmitted}
              templateData={templateData}
              // content={editTemplate ? templateData.share_status === "Draft" ? templateData?.content : templateData?.content?.sections : templateData?.content}
              content={templateData?.content}
              editTemplate={editTemplate}
              onUpdateTemplate={onUpdateTemplate}
              view={view}
              form={form}
            />
          </Box>
        </>
      ) : isSubmitted === 'submited' || isSubmitted === 'submit' ? (
        <SuccessBox isSubmitted={isSubmitted} />
      ) : (
        ''
      )}
    </>
  );
};

export default TemplateSignatureForm;
