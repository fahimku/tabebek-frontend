import { Box, FormControl, FormControlLabel, Grid, Paper, Radio, Typography } from '@mui/material';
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
import { useLocation } from 'react-router-dom';
import MuiRadioBtn from 'src/components/form/MuiRadioBtn';
import { t } from 'i18next';
import { logoname } from 'src/constants/images';
import { ConsentHashedInfo, StoreConsentInfo } from 'src/services/shared/SharedApi';
import AttTemplateHeader from '../attendance-certificate/AttTemplateHeader';
import DynamicFields from './DynamicFields';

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
  const signatureRef = useRef();

  const jsonContent = JSON.parse(consentData?.content || null);
  const patientInfo = consentData?.patient_information;

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (hash) {
      dispatch(ConsentHashedInfo(hash))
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
      content: null,
      sign_relation: data?.sign_relation,
      sign_name: data?.sign_name,
      sign_mrn: data?.sign_mrn,
      signature: data?.consentSign,
      key: hash?.slice(1),
    };
    dispatch(StoreConsentInfo(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setIsSubmitted('submit');
          fetchRef.current = false;
        }
      });
  };

  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;
  const formatIntoPng = () => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      return dataURL;
    }
  };

  const saveSignature = () => {
    const signatureDataUrl = signatureRef.current.toDataURL();
    console.log('Signature Data URL:', signatureDataUrl);
  };

  return (
    <>
      {isSubmitted === 'form' ? (
        <>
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
              title={consentData?.template_information?.name || ''}
              buImg={consentData?.business_unit_information?.image || ''}
            />
            <Box
              sx={{
                marginTop: '1rem',
                backgroundColor: '#f3f3f3',
                '.pTitle': {
                  padding: '5px 10px',
                  backgroundColor: '#dcdcdc',
                  fontSize: '13px',
                },
                '.pData': {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 10px',
                  fontSize: '13px',
                  '.leftText': {
                    width: { xs: '25%', md: '20%' },
                    textAlign: 'left',
                  },
                  '.centerText': {
                    width: { xs: '50%', md: '40%' },
                    textAlign: 'center',
                  },
                  '.rightText': {
                    width: { xs: '25%', md: '20%' },
                    textAlign: 'right',
                    direction: 'rtl', // Ensures Arabic text flows correctly
                  },
                },
              }}
            >
              <Box className="pTitle">
                <Typography variant="h6" fontWeight="bold">
                  Patient Information
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Patient’s Full Name:
                </Typography>
                <Typography className="centerText" component="p">
                  {pName}
                </Typography>
                <Typography className="rightText" component="p">
                  اسم المريض الكامل
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  MRN:
                </Typography>
                <Typography className="centerText" component="p">
                  {patientInfo?.patient_mrn || ''}
                </Typography>
                <Typography className="rightText" component="p">
                  رقم السجل الطبي
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  ID Number:
                </Typography>
                <Typography className="centerText" component="p">
                  {patientInfo?.iqama_id_no || ''}
                </Typography>
                <Typography className="rightText" component="p">
                  رقم الهوية
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Nationality:
                </Typography>
                <Typography className="centerText" component="p">
                  {patientInfo?.country_information?.name || ''}
                </Typography>
                <Typography className="rightText" component="p">
                  الجنسية
                </Typography>
              </Box>
            </Box>

            {/* <DynamicForm attID={consentData?.id} content={consentData?.template_information?.content || []} /> */}
            {/* <Typography variant="h6" fontWeight="bold" mt={2}>
              Note:
              <Typography variant="span" fontWeight="normal" fontSize={14} color="red">
                {` This notice is proof of a visit to the center only and is not considered a sick leave report`}
              </Typography>
            </Typography> */}
            <DynamicFields attID={consentData?.id} content={consentData?.template_information?.content || []} />
          </Box>
        </>
      ) : isSubmitted === 'submited' || isSubmitted === 'submit' ? (
        <></>
      ) : (
        // <SuccessBox isSubmitted={isSubmitted} />
        ''
      )}
    </>
  );
};

export default ConsentSignatureForm;

const consentSignStyle = {
  background: (t) => t.palette.grey[300],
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
    backgroundColor: (t) => t.palette.grey[300],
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
