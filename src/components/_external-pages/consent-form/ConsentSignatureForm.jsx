import { Box, FormControlLabel, Grid, IconButton, Paper, Radio, Typography } from '@mui/material';
import React, { useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useForm } from 'react-hook-form';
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

const ConsentSignatureForm = () => {
  const dispatch = useDispatch();
  const { hash } = useLocation();
  const signatureRef = useRef();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      sign_name: '',
      sign_mrn: '',
      sign_relation: 'Patient',
    },
  });

  const [consentData, setConsentData] = useState(null);

  useEffect(() => {
    if (hash) {
      dispatch(SingleAptConsentForms(hash?.slice(1)))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setConsentData(data?.data);
          }
        });
    }
  }, []);

  console.log(consentData);

  const mainObj = {
    id: 5,
    service_id: '115,117',
    package_id: '446',
    service_package_id: '115,117,446',
    consent_form_id: 3,
    content:
      '{"name":"Simple Consent Form","description":"Lorim Ipsum","english_content":"<p><strong style=\\"font-size: 14px; color: rgb(0, 0, 0);\\">Lorem Ipsum<\\/strong><span style=\\"font-size: 14px; color: rgb(0, 0, 0);\\">&nbsp;is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.<\\/span><\\/p>","arabic_content":"<p class=\\"ql-align-right ql-direction-rtl\\">يدركون بأن السعادة لا بد أن نستشعرها بصورة أكثر عقلانية ومنطقية فيعرضهم هذا لمواجهة الظروف الأليمة، وأكرر بأنه لا يوجد من يرغب في الحب ونيل المنال ويتلذذ بالآلام، الألم هو الألم ولكن نتيجة لظروف ما قد تكمن السعاده فيما نتحمله من كد وأسي.<\\/p><p class=\\"ql-align-right ql-direction-rtl\\"><br><\\/p><p class=\\"ql-align-right ql-direction-rtl\\">و سأعرض مثال حي لهذا، من منا لم يتحمل جهد بدني شاق إلا من أجل الحصول على ميزة أو فائدة؟ ولكن من لديه الحق أن ينتقد شخص ما أراد أن يشعر بالسعادة التي لا تشوبها عواقب أليمة أو آخر أراد أن يتجنب الألم الذي ربما تنجم عنه بعض المتعة ؟&nbsp;<\\/p><p class=\\"ql-align-right ql-direction-rtl\\">علي الجانب الآخر نشجب ونستنكر هؤلاء الرجال المفتونون بنشوة اللحظة الهائمون في رغباتهم فلا يدركون ما يعقبها من الألم والأسي المحتم، واللوم كذلك يشمل هؤلاء الذين أخفقوا في واجباتهم نتيجة لضعف إرادتهم فيتساوي مع هؤلاء الذين يتجنبون وينأون عن تحمل الكدح والألم .<\\/p><p class=\\"ql-align-right ql-direction-rtl\\">\\t&nbsp;&nbsp;<\\/p>"}',
    status: 'Completed',
    hashKey:
      'YTo0OntzOjI6ImlkIjtpOjU7czoxNToiY29uc2VudF9mb3JtX2lkIjtpOjM7czo5OiJ1bmlxdWVfaWQiO3M6ODoiMjAyMzExMzAiO3M6MTY6ImJ1c2luZXNzX3VuaXRfaWQiO2k6Nzc7fQ==',
  };
  const jsonContent = JSON.parse(consentData?.content || null);
  const patientInfo = consentData?.patient_information;

  const clearSignature = () => {
    signatureRef.current.clear();
  };
  const saveSignature = () => {
    const signatureDataUrl = signatureRef.current.toDataURL();
    // Do something with the signature data URL, such as saving it to a database.
    console.log('Signature Data URL:', signatureDataUrl);
  };

  const handleSignSubmit = (data) => {
    const body = {
      id: hash?.slice(1),
      obj: {
        content: null,
        sign_relation: data?.sign_relation,
        sign_name: data?.sign_name,
        sign_mrn: data?.sign_mrn,
        signature: signatureRef.current.toDataURL(),
      },
    };
    dispatch(SaveSignatureConsent(body)).unwrap(({ data }) => {
      if (data?.success) {
        console.log(data);
      }
    });
    // console.log(signatureRef.current.toDataURL());
  };

  return (
    <>
      <Box sx={consentSignStyle}>
        <Paper className="A4Size">
          <Box className="title flexBox">
            <h3>Surgery Consent Form</h3>
            <h3>إقرار بالموافقة على علاج جراحي</h3>
          </Box>
          <Grid container spacing={2} marginTop marginBottom={2}>
            <Grid item xs={12} md={6} className="leftContent">
              <ul className="engContent">
                <li>Please complete all blanks either in English or Arabic.</li>
                <li>
                  The validity of this consent form is for dental surgery clinics at My Clinic and all dentists taking
                  part in this treatment plan
                </li>
              </ul>
            </Grid>
            <Grid item xs={12} md={6} className="rightContent">
              <ul className="arabicContent">
                <li> الرجاء إكمال جميع الفراغات باللغة العربية او الإنجليزية</li>
                <li>
                  صلاحية هذه الموافقة سارية على عيادات الجراحة في مجمع عيادتي وجميع الأطباء المشتركين في خطة المعالجة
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
                  تعتبر نسخة ھذه الموافقة نسخة أصلیة ساریة وصحیحة. لقد قرأت وفھمت وأوافق على الشروط المنصوص علیھا في ھذه
                  الموافقة كما ھو المبین بتوقیعي أدناه:
                </p>
              </Grid>
            </Grid>
            <Grid container spacing={2} paddingTop paddingBottom>
              <Grid item xs={12} md={6} className="leftContent">
                <Box
                  sx={{
                    paddingLeft: '13px',
                    fontSize: '14px',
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
                    paddingRight: '13px',
                    textAlign: 'right !important',
                    fontSize: '14px',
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
                  <p className="endText"> اسم الرباعي :</p>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box className="pData flexBox">
                  <p className="startText">MRN:</p>
                  <Box className="inputStyle">
                    <MuiTextField
                      name="sign_mrn"
                      label=""
                      type="number"
                      required={false}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </Box>
                  <p className="endText"> رقم الملف :</p>
                </Box>
              </Grid>

              <Grid item xs={12} md={6} className="leftContent">
                <h5 className="engContent">Signature of Consenting Person</h5>
              </Grid>
              <Grid item xs={12} md={6} className="rightContent">
                <h5 className="arabicContent"> توقيع صاحب الموافقة :</h5>
              </Grid>

              <Grid item xs={12}>
                <Paper
                  sx={{
                    width: '80%',
                    margin: 'auto',
                  }}
                >
                  <SignatureCanvas
                    ref={signatureRef}
                    penColor="black"
                    canvasProps={{ width: '600', height: 200, className: 'signature-canvas' }}
                  />
                </Paper>
              </Grid>
              <Grid item xs={12}>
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
              <Grid
                item
                xs={12}
                display="flex"
                justifyContent="flex-end"
                sx={{
                  marginRight: '10px',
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
      </Box>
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
    width: '21cm',
    // height: '29.7cm',
    margin: 'auto',
    paddingTop: '20px',
    paddingBottom: '30px',
    paddingLeft: '25px',
    paddingRight: '25px',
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
