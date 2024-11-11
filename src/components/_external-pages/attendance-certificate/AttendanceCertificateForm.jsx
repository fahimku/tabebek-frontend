import {
  Box,
  Typography,
  TextField,
  Grid,
  Radio,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Button,
  FormGroup,
  Paper,
} from '@mui/material';
import React, { useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { ApptHashedInfo, StoreApptCertificateInfo } from 'src/services/shared/SharedApi';
import moment from 'moment';
import DataTable from 'react-data-table-component';
import { fTimeString } from 'src/utils/formatTime';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DynamicForm from './TestForm';
import AttTemplateHeader from './AttTemplateHeader';
import ReactSignatureCanvas from 'react-signature-canvas';
import { Controller, useForm } from 'react-hook-form';

const SuccessBox = ({ isSubmitted }) => {
  return (
    <Paper
      sx={{
        width: '80%',
        margin: 'auto',
        marginTop: '1rem',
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

const AttendanceCertificateForm = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const navigate = useNavigate();
  const signatureRef = useRef();
  const { hash } = useLocation();
  const { control, handleSubmit } = useForm({});

  const [attendanceData, setAttendanceData] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState('form');

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    // const hashArr = hash?.slice(1)?.split('/');
    // console.log(hashArr, hash);
    if (hash) {
      dispatch(ApptHashedInfo(hash))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            console.log(data?.data);
            setAttendanceData(data?.data);
            setIsSubmitted('form');
          } else {
            navigate('/thank-you');
            setIsSubmitted('submited');
          }
        });
    }
  }, []);

  const timeFormate = () => {
    if (attendanceData?.start_time) {
      var time = moment(attendanceData?.start_time, 'HH:mm');
      var tStr = time.format('hh:mm A');
      var enStr = tStr?.split(' ')[0];
      var arStr = tStr?.split(' ')[1];
      console.log({ arStr }, tStr?.split(' '));
      var arValue = '';
      if (arStr === 'AM') {
        arValue = `${enStr} صباحاً`;
      }
      if (arStr === 'PM') {
        arValue = `${enStr} مساءاً`;
      }

      return { tStr, arValue };
    } else {
      return '';
    }
  };

  const formatIntoPng = () => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      return dataURL;
    }
  };

  const clearSignature = () => {
    signatureRef.current.clear();
    setValue('consentSign', null);
  };

  const handleSignSubmit = (data) => {
    console.log(data);
    return;
    var newArr = [];
    attendanceData?.map((i) => {
      newArr.push({
        appointment_id: i?.id,
        patient_id: i?.patient_id,
        sign_relation: data?.sign_relation,
        sign_name: data?.sign_name,
        sign_id: data?.sign_id,
        signature: data?.consentSign,
      });
    });

    dispatch(
      StoreApptCertificateInfo({
        appointments: newArr,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setIsSubmitted('submit');
          fetchRef.current = false;
        }
      });
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Appointment No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Service',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            row?.services
              ?.map((i) => `${i?.service_code || ''} - ${i?.service_description_english || ''}`)
              ?.toString() || '-'
          }
        />
      ),
      selector: (row) =>
        row?.services?.map((i) => `${i?.service_code || ''} - ${i?.service_description_english || ''}`)?.toString() ||
        '-',
    },
    {
      name: 'Appointment Date',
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

  const patientInfo = attendanceData?.patient_information;

  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;

  return (
    <>
      {!attendanceData ? (
        'Loading...'
      ) : (
        <Box
          sx={{
            backgroundColor: '#fff',
            padding: 4,
            borderRadius: 2,
            maxWidth: '1000px',
            margin: '5rem auto',
            boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
          }}
        >
          <AttTemplateHeader
            title={attendanceData?.template_information?.name || ''}
            buImg={attendanceData?.business_unit_information?.image || ''}
          />
          <Box
            sx={{
              marginTop: '1rem',
              backgroundColor: '#f3f3f3',
              '.pTitle': {
                paddingLeft: '10px',
                paddingRight: '10px',
                paddingTop: '5px',
                paddingBottom: '5px',
                backgroundColor: '#dcdcdc',
                fontSize: '13px',
              },
              '.pData': {
                display: 'flex',
                justifyContent: 'start',
                alignItems: 'center',
                paddingLeft: '10px',
                paddingRight: '10px',
                paddingTop: '5px',
                paddingBottom: '5px',
                backgroundColor: '#f3f3f3',
                fontSize: '13px',
                '.startText': {
                  width: '30%',
                },
                '.centerText': {
                  width: '30%',
                  textAlign: 'center',
                },
              },
            }}
          >
            <Box className="pTitle">
              <h5>Patient Information</h5>
            </Box>
            <Box className="pData">
              <p className="startText">Patient’s Full Name:</p>
              <p className="centerText">{pName}</p>
            </Box>
            <Box className="pData">
              <p className="startText">MRN:</p>
              <p className="centerText">{patientInfo?.patient_mrn || ''}</p>
            </Box>
            <Box className="pData">
              <p className="startText">ID Number:</p>
              <p className="centerText">{patientInfo?.iqama_id_no || ''}</p>
            </Box>
            <Box className="pData">
              <p className="startText">Nationality:</p>
              <p className="centerText">{patientInfo?.country_information?.name || ''}</p>
            </Box>
          </Box>
          <DynamicForm attID={attendanceData?.id} content={attendanceData?.template_information?.content || []} />
          <Typography variant="h6" fontWeight="bold" mt={2}>
            Note:
            <Typography variant="span" fontWeight="normal" fontSize={14} color="red">
              {` This notice is proof of a visit to the center only and is not considered a sick leave report`}
            </Typography>
          </Typography>
        </Box>
      )}
      {/* {isSubmitted === 'form' ? (
        <Box sx={consentSignStyle}>
          <Grid
            container
            sx={{
              justifyContent: 'center',
            }}
          >
            <Grid item xs={11.5} lg={7} xl={5}>
              <Paper className="A4Size">
                <Box className="logoHead">
                  <Box className="buName">
                    <h4>{attendanceData?.business_unit_info?.name}</h4>
                    <p className="buAddress">{attendanceData?.business_unit_info?.address}</p>
                  </Box>
                  <img src={attendanceData?.business_unit_information?.image} width="10%" alt="logoname" />
                </Box>
                <Box className="title flexBox">
                  <h3>Attendance Certificate</h3>
                  <h3>تسجيل حضور</h3>
                </Box>
                <Box className="patientInfo">
                  <Box className="pTitle flexBox">
                    <h5>Patient Information</h5>
                    <h5>معلومات المريض</h5>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">Patient’s Full Name:</p>
                    <p className="centerText">{pName}</p>
                    <p className="endText"> اسم المريض الرباعي :</p>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">MRN:</p>
                    <p className="centerText">{patientInfo?.patient_mrn || ''}</p>
                    <p className="endText"> رقم الملف :</p>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">ID Number:</p>
                    <p className="centerText">{patientInfo?.iqama_id_no || ''}</p>
                    <p className="endText"> رقم الهوية :</p>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">Nationality:</p>
                    <p className="centerText">{patientInfo?.country_information?.name || ''}</p>
                    <p className="endText"> جنسية :</p>
                  </Box>
                </Box>

                <Box className="patientInfo">
                  <Box className="pTitle flexBox">
                    <h5>Attached Appointments</h5>
                  </Box>
                </Box>
                <Box mt={2}>
                  {attendanceData?.appointment_information && (
                    <DataTable
                      title=""
                      columns={tableColums}
                      data={[attendanceData?.appointment_information]}
                      customStyles={customStyles}
                    />
                  )}
                </Box>

                <Box className="patientInfo" component="form" noValidate>
                  <Box className="pTitle flexBox">
                    <h5>Treatment Agreement</h5>
                    <h5>الموافقة على العلاج</h5>
                  </Box>

                  <Grid container spacing={2} paddingTop={1} paddingBottom>
                    {attendanceData?.template_information?.content?.length > 0 &&
                      attendanceData?.template_information?.content?.map((item) => {
                        return (
                          <>
                            <Grid item xs={12}>
                              <Typography variant="h4" component="h2" gutterBottom>
                                {item?.sectionTitle || ''}
                              </Typography>
                            </Grid>
                            {item?.questionsContent?.map((qItem, qIndex) => {
                              return qItem?.qType === 'Short Text' ? (
                                <Grid item xs={12}>
                                  <TextField
                                    label={qItem?.questionTitle || ''}
                                    variant="outlined"
                                    {...register(`attendanceForm.${qIndex}.name`)}
                                    fullWidth
                                    focused
                                  />
                                </Grid>
                              ) : (
                                ''
                              );
                            })}
                          </>
                        );
                      })}
                  </Grid>
                  <Grid container spacing={2} paddingTop paddingBottom>
                    <Grid item xs={12} md={6} className="leftContent">
                      <Box
                        sx={{
                          '.MuiFormControlLabel-root': {
                            marginRight: '0 !important',
                            marginLeft: '0 !important',
                            '.MuiTypography-root': {
                              fontSize: '14px',
                            },
                          },
                        }}
                      >
                        <MuiRadioBtn
                          name="sign_relation"
                          defaultSelected="Patient"
                          radioDir="row"
                          control={control}
                          rules={{
                            required: true,
                          }}
                        >
                          <FormControlLabel value="Patient" control={<Radio size="sm" />} label={t('Patient ?')} />
                          <FormControlLabel
                            value="Legal Guardian"
                            control={<Radio size="sm" />}
                            label={t('Legal Guardian ?')}
                          />
                          <FormControlLabel value="Relative" control={<Radio size="sm" />} label={t('Relative ?')} />
                        </MuiRadioBtn>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6} className="leftContent">
                      <h5 className="engContent">
                        Signature of Consenting Person
                        <IconButton onClick={() => clearSignature()}>
                          <RefreshIcon />
                        </IconButton>
                      </h5>
                    </Grid>
                    <Grid item xs={12} md={6} className="rightContent">
                      <h5 className="arabicContent"> توقيع صاحب الموافقة :</h5>
                    </Grid>

                    <Grid item xs={12} display="flex" justifyContent="center" flexWrap="wrap">
                      <Paper>
                        <Controller
                          name="consentSign"
                          control={control}
                          rules={{
                            required: true,
                          }}
                          required={true}
                          render={({ field, fieldState }) => {
                            return (
                              <FormControl
                                sx={{
                                  width: '100%',
                                  borderRadius: '5px',
                                  border: fieldState?.error ? '1px solid red' : '',
                                }}
                              >
                                <ReactSignatureCanvas
                                  canvasProps={{
                                    width: 250,
                                    height: 200,
                                    className: 'signature-canvas',
                                  }}
                                  ref={signatureRef}
                                  onEnd={() => field.onChange(formatIntoPng())}
                                />
                              </FormControl>
                            );
                          }}
                          defaultValue=""
                        />
                      </Paper>
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      display="flex"
                      justifyContent="flex-end"
                      sx={{
                        marginRight: '10px',
                        marginBottom: '1rem',
                      }}
                    >
                      <MuiSubmitBtn variant="contained" width="5.5rem" height="2.2rem" text="Submit" />
                    </Grid>
                  </Grid>
                </Box>
                <p className="noteText">
                  <span>Note:</span> This notice is proof of a visit to the center only and is not considered a sick
                  leave report
                </p>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      ) : isSubmitted === 'submited' || isSubmitted === 'submit' ? (
        <SuccessBox isSubmitted={isSubmitted} />
      ) : (
        ''
      )} */}
    </>
  );
};

export default AttendanceCertificateForm;

const consentSignStyle = {
  background: (t) => t.palette.grey.light,
  height: '100vh',
  paddingTop: '3rem',
  paddingBottom: '3rem',
  '.A4Size': {
    background: 'white',
    // width: '21cm',
    // height: '29.7cm',
    margin: 'auto',
    paddingTop: '20px',
    paddingBottom: '30px',
    paddingLeft: '25px',
    paddingRight: '25px',
  },
  '.logoHead': {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1px',
    '.buName': {
      width: '50%',
    },
    '.buAddress': {
      fontSize: '14px',
    },
  },
  '.flexBox': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  '.title': {
    padding: '10px',
    backgroundColor: (t) => t.palette.grey.light,
  },
  '.leftContent': {
    textAlign: 'justify',
    '.engContent': {
      textAlign: 'justify !important',
      fontSize: '12px !important',
      lineHeight: '1.8',
      paddingLeft: '13px',
    },
    '.reqText': {
      marginLeft: '13px',
      textDecoration: 'underline',
    },
  },
  '.rightContent': {
    textAlign: 'justify !important',
    direction: 'rtl !important',
    '.arabicContent': {
      fontSize: '12px !important',
      lineHeight: '1.8',
      paddingRight: '13px',
    },
  },
  '.patientInfo': {
    marginTop: '1rem',
    backgroundColor: '#f3f3f3',
    '.pTitle': {
      paddingLeft: '10px',
      paddingRight: '10px',
      paddingTop: '5px',
      paddingBottom: '5px',
      backgroundColor: '#dcdcdc',
      fontSize: '13px',
    },
    '.pData': {
      paddingLeft: '10px',
      paddingRight: '10px',
      paddingTop: '5px',
      paddingBottom: '5px',
      backgroundColor: '#f3f3f3',
      fontSize: '13px',
      '.startText': {
        width: '30%',
      },
      '.centerText': {
        width: '40%',
        textAlign: 'center',
      },
      '.endText': {
        width: '30%',
        direction: 'rtl !important',
      },
      '.inputStyle': {
        backgroundColor: '#fff',
        borderRadius: '5px',
        width: '40%',
        '.MuiOutlinedInput-input': {
          height: '1rem !important',
        },
      },
    },
  },
  '.ql-container.ql-snow': {
    border: 'none !important',
    lineHeight: '1.8',
    '.ql-editor': {
      textAlign: 'justify !important',
      padding: '3px !important',
    },
  },
  '.noteText': {
    fontSize: '14px',
    marginTop: '5px',
    marginLeft: '5px',
    span: {
      fontWeight: 'bold',
    },
  },
};
