import { Box, FormControl, FormControlLabel, Grid, Paper, Radio } from '@mui/material';
import React, { useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Controller, useForm } from 'react-hook-form';
import ReactQuill from 'react-quill';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useRef } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  SaveSignatureConsent,
  SingleAptConsentForms,
} from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import { useLocation } from 'react-router-dom';
import MuiRadioBtn from 'src/components/form/MuiRadioBtn';
import { t } from 'i18next';
import { logoname } from 'src/constants/images';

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

const ConsentSignatureForm = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const signatureRef = useRef();
  const { hash } = useLocation();
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      sign_name: '',
      sign_mrn: '',
      sign_relation: 'Patient',
      consentSign: null,
    },
  });

  const [consentData, setConsentData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState('');

  const jsonContent = JSON.parse(consentData?.content || null);
  const patientInfo = consentData?.patient_information;

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (hash) {
      dispatch(SingleAptConsentForms(hash?.slice(1)))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setConsentData(data?.data);
            setIsSubmitted('form');
          } else {
            setIsSubmitted('submited');
          }
        });
    }
  }, []);

  const clearSignature = () => {
    signatureRef.current.clear();
    setValue('consentSign', null);
  };

  const handleSignSubmit = (data) => {
    const body = {
      id: hash?.slice(1),
      obj: {
        content: null,
        sign_relation: data?.sign_relation,
        sign_name: data?.sign_name,
        sign_mrn: data?.sign_mrn,
        signature: data?.consentSign,
      },
    };
    dispatch(SaveSignatureConsent(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setIsSubmitted('submit');
          fetchRef.current = false;
        }
      });
  };

  const formatIntoPng = () => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      return dataURL;
    }
  };

  // const saveSignature = () => {
  //   const signatureDataUrl = signatureRef.current.toDataURL();
  //   console.log('Signature Data URL:', signatureDataUrl);
  // };

  return (
    <>
      {isSubmitted === 'form' ? (
        <Box sx={consentSignStyle}>
          <Grid
            container
            sx={{
              justifyContent: 'center',
            }}
          >
            <Grid item xs={11.5} lg={6}>
              <Paper className="A4Size">
                <Box className="logoHead">
                  <Box className="buName">
                    <h4>{consentData?.business_unit_info?.name}</h4>
                    {/* <h4>فاتورة ضريبية</h4> */}
                    <p className="buAddress">{consentData?.business_unit_info?.address}</p>
                  </Box>
                  <img src={logoname} width="10%" alt="logoname" />
                </Box>
                <Box className="title flexBox">
                  <h3>Surgery Consent Form</h3>
                  <h3>إقرار بالموافقة على علاج جراحي</h3>
                </Box>
                <Grid container spacing={2} marginTop marginBottom={2}>
                  <Grid item xs={12} md={6} className="leftContent">
                    <ul className="engContent">
                      <li>Please complete all blanks either in English or Arabic.</li>
                      <li>
                        The validity of this consent form is for dental surgery clinics at My Clinic and all dentists
                        taking part in this treatment plan
                      </li>
                    </ul>
                  </Grid>
                  <Grid item xs={12} md={6} className="rightContent">
                    <ul className="arabicContent">
                      <li> الرجاء إكمال جميع الفراغات باللغة العربية او الإنجليزية</li>
                      <li>
                        صلاحية هذه الموافقة سارية على عيادات الجراحة في مجمع عيادتي وجميع الأطباء المشتركين في خطة
                        المعالجة
                      </li>
                    </ul>
                  </Grid>
                </Grid>
                <Box className="patientInfo">
                  <Box className="pTitle flexBox">
                    <h5>Patient Information</h5>
                    <h5>معلومات المريض</h5>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">Patient’s Full Name:</p>
                    <p className="centerText">{`${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${
                      patientInfo?.family_name || ''
                    }`}</p>
                    <p className="endText"> اسم المريض الرباعي :</p>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">MRN:</p>
                    <p className="centerText">{patientInfo?.patient_mrn}</p>
                    <p className="endText"> رقم الملف :</p>
                  </Box>
                  <Box className="pData flexBox">
                    <p className="startText">Phone Number:</p>
                    <p className="centerText">{patientInfo?.phone}</p>
                    <p className="endText"> رقم الجوال :</p>
                  </Box>
                </Box>

                <Grid container spacing={2} marginTop marginBottom={2}>
                  <Grid item xs={12} md={6} className="leftContent">
                    <ReactQuill
                      readOnly
                      modules={{
                        toolbar: null,
                      }}
                      value={jsonContent?.english_content}
                    />
                  </Grid>
                  <Grid item xs={12} md={6} className="rightContent">
                    <ReactQuill
                      readOnly
                      modules={{
                        toolbar: null,
                      }}
                      value={jsonContent?.arabic_content}
                    />
                  </Grid>
                </Grid>

                <Box className="patientInfo" component="form" noValidate onSubmit={handleSubmit(handleSignSubmit)}>
                  <Box className="pTitle flexBox">
                    <h5>Treatment Agreement</h5>
                    <h5>الموافقة على العلاج</h5>
                  </Box>

                  <Grid container spacing={2} paddingTop paddingBottom>
                    <Grid item xs={12} md={6} className="leftContent">
                      <p className="engContent">
                        A copy of this Consent shall be considered as effective and valid as an original. I have read,
                        understand and agree to the terms set forth in this Consent as indicated by my signature below:
                      </p>
                    </Grid>
                    <Grid item xs={12} md={6} className="rightContent">
                      <p className="arabicContent">
                        تعتبر نسخة ھذه الموافقة نسخة أصلیة ساریة وصحیحة. لقد قرأت وفھمت وأوافق على الشروط المنصوص علیھا
                        في ھذه الموافقة كما ھو المبین بتوقیعي أدناه:
                      </p>
                    </Grid>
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
                          // option={setCompanyOption}
                          control={control}
                          rules={{
                            required: true,
                          }}
                        >
                          <FormControlLabel value="Patient" control={<Radio size="sm" />} label={t('Patient ?')} />
                          <FormControlLabel value="TPA" control={<Radio size="sm" />} label={t('Legal Guardian ?')} />
                          <FormControlLabel value="Creditor" control={<Radio size="sm" />} label={t('Relative ?')} />
                        </MuiRadioBtn>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={6} className="rightContent">
                      <Box
                        sx={{
                          textAlign: 'right !important',
                          fontSize: '14px',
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
                          // option={setCompanyOption}
                          control={control}
                          rules={{
                            required: true,
                          }}
                        >
                          <FormControlLabel value="Patient" control={<Radio size="sm" />} label="المريض ؟" />
                          <FormControlLabel value="TPA" control={<Radio size="sm" />} label="ولي الامر القانوني ؟" />
                          <FormControlLabel value="Creditor" control={<Radio size="sm" />} label="القريب ؟" />
                        </MuiRadioBtn>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box className="pData flexBox">
                        <p className="startText">Full Name:</p>
                        <Box className="inputStyle">
                          <MuiTextField
                            name="sign_name"
                            label=""
                            required={false}
                            control={control}
                            rules={{
                              required: true,
                            }}
                          />
                        </Box>
                        <p className="endText"> الاسم بالكامل :</p>
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Box className="pData flexBox">
                        <p className="startText">ID No.:</p>
                        <Box className="inputStyle">
                          <MuiTextField
                            name="sign_mrn"
                            label=""
                            type="number"
                            required={false}
                            control={control}
                            rules={{
                              required: false,
                            }}
                          />
                        </Box>
                        <p className="endText"> رقم البطاقة :</p>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6} className="leftContent">
                      <h5 className="engContent">Signature of Consenting Person</h5>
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
                                <SignatureCanvas
                                  canvasProps={{
                                    width: 600,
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
                      <MuiSubmitBtn
                        variant="contained"
                        type="button"
                        width="5rem"
                        height="2rem"
                        text="clear"
                        startIcon={<ClearAllIcon />}
                        onClick={() => clearSignature()}
                      />
                    </Grid>
                    {/* <Grid item xs={2}>
                </Grid> */}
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
                      <MuiSubmitBtn
                        variant="contained"
                        width="5.5rem"
                        height="2.2rem"
                        text="Submit"
                        // onClick={() => handleSignSubmit()}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      ) : isSubmitted === 'submited' || isSubmitted === 'submit' ? (
        <SuccessBox isSubmitted={isSubmitted} />
      ) : (
        ''
      )}
    </>
  );
};

export default ConsentSignatureForm;

const consentSignStyle = {
  background: (t) => t.palette.gray.light,
  height: '100%',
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
    backgroundColor: (t) => t.palette.gray.light,
  },
  '.leftContent': {
    textAlign: 'justify',
    '.engContent': {
      textAlign: 'justify !important',
      fontSize: '12px !important',
      lineHeight: '1.8',
      paddingLeft: '13px',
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
};

{
  /* <Box
                  sx={{
                    paddingRight: '13px',
                    textAlign: 'right !important',
                  }}
                >
                  <MuiCheckBox
                    name="patient"
                    label="المريض؟"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                  <MuiCheckBox
                    name="legal_guardian"
                    label="ولي الامر القانوني؟"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                  <MuiCheckBox
                    name="relative"
                    label="القريب؟"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Box> */
}

{
  /* <Box
                  sx={{
                    paddingLeft: '13px',
                  }}
                >
                  <MuiCheckBox
                    name="patient"
                    label="Patient"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                  <MuiCheckBox
                    name="legal_guardian"
                    label="Legal Guardian ?"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                  <MuiCheckBox
                    name="relative"
                    label="Relative ?"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Box> */
}
